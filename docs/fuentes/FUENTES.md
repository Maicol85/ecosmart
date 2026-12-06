<!-- registro armado sobre 5137c30, 2026-10-01; los números de línea no se guardan a propósito -->

## El lote 17 (2026-11-29) — el volumen de la aurícula izquierda por discos

**Documento.** Lang RM y cols., *Recommendations for Cardiac Chamber Quantification by
Echocardiography in Adults: An Update from the American Society of Echocardiography and the
European Association of Cardiovascular Imaging*. **J Am Soc Echocardiogr 2015;28:1-39.**
Archivo de la biblioteca:
`01_VI_y_camaras/Chamber-quantification.-Guidelines-and-standards.-ASE-2015.pdf` (53 hojas).

**Regla de folio: `folio = hoja`.** Comprobada en el **pie impreso** de las hojas impares, una
por una y no deducida de dos: hoja 1 → «1», hoja 11 → «Lang et al | 11», hoja 21 → «21»,
hoja 31 → «31». Es la misma regla que el lote 16 ya estableció para este documento.

**Hoja 25 · folio 25 · sección 9.1 (tamaño y volúmenes de la AI).** Las frases, textuales:

> «LA size should be measured at the end of LV systole, when the LA chamber is at its greatest
> dimension.»

> «When using the biplane disk summation method to calculate LA volumes, the lengths of the long
> axes measured in the two- and four-chamber views should be similar.»

> «When tracing the borders of the left atrium, the confluences of the pulmonary veins and the LA
> appendage should be excluded. The atrioventricular interface should be represented by the mitral
> annulus plane, not by the tip of the mitral leaflets.»

> «Because the longitudinal axes of the left ventricle and left atrium frequently lie in different
> planes, dedicated acquisitions of the left atrium from the apical approach should be obtained for
> optimal LA volume measurements.»

**De las cuatro salen las siete notas de `_AIV_NOTAS`**, el globo ⓘ de la tabla del volumen de la
AI. ⚠️ **EL FOLIO VIVE ACÁ Y NO EN LA APP**: el globo cita **autor y año** —«Lang y cols., J Am Soc
Echocardiogr 2015»— y nada más, que es la regla fija de esta casa; y **TC-1101 (F4)** se pone rojo
si alguna vez aparece el folio o las páginas en el texto que el médico lee.

**Lo que esta tanda NO tomó de este documento, y se declara:** ningún corte y ningún valor normal.
La clasificación del volumen auricular indexado sigue saliendo de **`AI_VOL_BANDAS`**, que la app
ya tenía (34 / 41 / 48 mL/m²), por su dueño **`aiVolClasificar`**. **Cero umbrales nuevos.**

---

## El lote 16 (2026-11-29) — las siete fuentes de las filas nuevas de «Causas a considerar»

Las siete filas que esta tanda agrega al cajón de orientación salen **sólo** de la biblioteca,
y cada frase se leyó LITERALMENTE antes de escribirla. **Los folios viven acá y NO en la
pantalla**: el ⓘ de cada fila cita autor, revista y año.

### Las reglas de folio, comprobadas en el encabezado IMPRESO de CADA hoja leída

| fuente | archivo | hojas | regla | comprobada en |
|---|---|---|---|---|
| ASE/EAE 2009 (Baumgartner, estenosis) | `04_Valvulopatias/2009_Echo-Assessment-of-Valve-Stenosis_note_added.pdf` | 23 | folio = hoja | **hojas 11 → 11, 12 → 12, 16 → 16, 17 → 17, 18 → 18, 19 → 19 y 20 → 20**, encabezado impreso («Baumgartner et al · 11 · Volume 22 Number 1») |
| ASE 2025 corazón derecho (Mukherjee) | `03_VD_y_corazon_derecho/ASE-Right-Heart-Guidelines-May-2025.pdf` | 46 | folio = hoja + 140 | **hojas 3 → 143, 4 → 144, 5 → 145, 36 → 176, 37 → 177 y 38 → 178**, encabezado impreso |
| **ASE/EACVI 2015 (Lang, cuantificación de cámaras)** — regla **NUEVA** | `01_VI_y_camaras/Chamber-quantification.-Guidelines-and-standards.-ASE-2015.pdf` | 53 | **folio = hoja** | **hojas 1 → 1, 11 → 11, 12 → 12, 24 → 24 y 25 → 25**, encabezado impreso («Lang et al · 11 · Volume 28 Number 1») |

**Las tres citas completas, leídas de la carátula:**

- **Baumgartner H, Hung J, Bermejo J, y cols.** «Echocardiographic Assessment of Valve Stenosis:
  EAE/ASE Recommendations for Clinical Practice». *J Am Soc Echocardiogr* 2009;22(1):1-23.
- **Mukherjee M, Rudski LG, Addetia K, y cols.** «Guidelines for the Echocardiographic Assessment
  of the Right Heart in Adults **and Special Considerations in Pulmonary Hypertension**:
  Recommendations from the American Society of Echocardiography». *J Am Soc Echocardiogr*
  2025;**38**(3):141-186. El volumen y el número salen del encabezado impreso de la hoja 5
  («Volume 38 Number 3») y los folios de los encabezados de las hojas 3 y 46.
  ⚠️ **`ORI_FUENTES.vd` publica el título ABREVIADO y NO se tocó**: cambiarlo cambiaría el ⓘ de la
  fila del ventrículo derecho, que es una de las nueve que la orden manda no tocar.
- **Lang RM, Badano LP, Mor-Avi V, y cols.** «Recommendations for Cardiac Chamber Quantification
  by Echocardiography in Adults: An Update from the American Society of Echocardiography and the
  European Association of Cardiovascular Imaging». *J Am Soc Echocardiogr* 2015;28:1-39.

### Las siete filas, con su sección y su folio

| fila del cajón | fuente | sección | folio |
|---|---|---|---|
| Estenosis mitral | Baumgartner 2009 | §III.A «Causes and Anatomic Presentation» | **11** |
| Estenosis tricuspídea | Baumgartner 2009 | §IV.A «Causes and Anatomic Presentation» | **16 y 17** |
| Estenosis pulmonar | Baumgartner 2009 | §V.A «Causes and Anatomic Presentation» | **19** |
| Insuficiencia pulmonar | Mukherjee 2025 | «Pulmonic Regurgitation and Pulmonary Hypertension» | **178** |
| Trastornos sectoriales | Lang 2015 | §3.3 y §3.4, más el reparto por arteria de §3.1 | **11** |
| Aurícula izquierda dilatada | Lang 2015 | §8, el párrafo que precede a «9. LA Measurements» | **24** |
| Aurícula derecha dilatada | Mukherjee 2025 | «Right Atrium», Tabla 9 y la zona de IT funcional | **143, 176 y 177** |

### Las frases literales, tal como están impresas

**Estenosis mitral — folio 11.** «Mitral stenosis is the most frequent valvular complication of
rheumatic fever. Even in industrialized countries, most cases remain of rheumatic origin as other
causes are rare.» · «The main mechanism of rheumatic MS is commissural fusion. Other anatomic
lesions are chordal shortening and fusion, and leaflet thickening, and later in the disease
course, superimposed calcification, which may contribute to the restriction of leaflet motion.» ·
«This differs markedly from degenerative MS, in which the main lesion is annular calcification.
It is frequently observed in the elderly and associated with hypertension, atherosclerotic
disease, and sometimes AS. However, calcification of the mitral annulus has few or no
haemodynamic consequences when isolated and causes more often MR than MS.» · «Valve thickening
or calcification predominates at the base of the leaflets whereas it affects predominantly the
tips in rheumatic MS.» · «Congenital MS is mainly the consequence of abnormalities of the
subvalvular apparatus. Other causes are rarely encountered: inflammatory diseases (e.g. systemic
lupus), infiltrative diseases, carcinoid heart disease, and drug-induced valve diseases. Leaflet
thickening and restriction are common here, while commissures are rarely fused.»

**Estenosis tricuspídea — folios 16 y 17.** «Tricuspid stenosis (TS) is currently the least
common of the valvular stenosis lesions given the low incidence of rheumatic heart disease. In
regions where rheumatic heart disease is still prevalent, TS is rarely an isolated disorder; more
often, it is accompanied by MS. Other causes of TS include carcinoid syndrome (always combined
with TR which is commonly predominant), rare congenital malformations, valvular or pacemaker
endocarditis and pacemaker-induced adhesions, lupus valvulitis, and mechanical obstruction by
benign or malignant tumors. Most commonly, TS is accompanied by regurgitation so that the higher
flows through the valve further increase the transvalvular gradient and contribute to a greater
elevation of right atrial pressures.»

**Estenosis pulmonar — folio 19.** «Pulmonary stenosis is almost always congenital in origin. The
normal pulmonary valve is trileaflet. The congenitally stenotic valve may be trileaflet,
bicuspid, unicuspid, or dysplastic.» · «Acquired stenosis of the pulmonary valve is very
uncommon. Rheumatic pulmonary stenosis is rare even when the valve is affected by the rheumatic
process. Carcinoid disease is the commonest cause of acquired pulmonary valve disease (combined
stenosis and regurgitation with usually predominant regurgitation).» · «Various tumors may
compress the RV outflow tract leading to functional pulmonary stenosis.» · «Pulmonary valve
stenosis may also occur as part of more complex congenital lesions such as tetralogy of Fallot,
complete atrioventricular canal, double outlet RV, and univentricular heart.» · «Peripheral
pulmonary artery stenosis may co-exist with valvular pulmonary stenosis such as in Noonan's
syndrome and Williams syndrome.» · «Congenital ventricular septal defect (VSD) may also be
associated with RV outflow tract obstruction secondary to development of obstructive midcavitary
or infundibular muscle bundles (double chamber RV).» · «Severe right ventricular hypertrophy of
any cause … Iatrogenic causes include prior surgery or intervention on this area. Other causes
include hypertrophic or infiltrative processes.»

⚠️ **TODO lo subvalvular está en el folio 19, no en el 20.** La orden decía «seguí en la 20,
verificá allí lo subvalvular»; medido, el folio 20 **no contiene** «Causes and Anatomic
Presentation», ni «trileaflet», ni «Noonan», ni «double chamber».

**Insuficiencia pulmonar — folio 178.** «Although rare, primary PR may result from pathologic
leaflet abnormalities, such as congenital abnormalities, leaflet bowing and restricted mobility
in rheumatic diseases, myxomatous degeneration, or carcinoid disease. More commonly, PR occurs as
an iatrogenic complication following valvotomy for PS and repaired tetralogy of Fallot in patients
with ACHD.» · «Secondary or functional PR occurs in patients with morphologically normal PVs. With
adverse right heart remodeling, particularly in PAH, there can be disproportionate dilation of the
RVOT and PV annulus, resulting in functional PR. PR is generally well tolerated until late in the
disease course, when maladaptive chamber remodeling develops, associated clinically with signs and
symptoms of right heart failure. Chronic PR typically causes RV volume overload and dilatation of
the right heart chambers and impaired cardiac function. … the severity of PR is closely linked to
elevated RV afterload.»

**Trastornos sectoriales — folio 11.** «Although certain variability exists in the coronary artery
blood supply to myocardial segments, segments are usually attributed to the three major coronary
arteries (Figure 5).» · §3.3: «Myocardial scar may also result in regional dysfunction of variable
severity. Echocardiography can over- or underestimate the amount of ischemic or infarcted
myocardium, depending on the function of adjacent regions, regional loading conditions, and
stunning.» · §3.4: «Regional wall motion abnormalities may also occur in the absence of coronary
artery disease, in a variety of conditions, such as myocarditis, sarcoidosis, and stress-induced
(takotsubo) cardiomyopathy. Abnormal motion patterns of the interventricular septum may be found
postoperatively or in the presence of a left bundle branch block or RV epicardial pacing, as well
as RV dysfunction caused by RV pressure or volume overload. Furthermore, some conduction delays
can cause regional wall motion abnormalities in the absence of primary myocardial dysfunction.
This regional dysfunction is due to the abnormal sequence of myocardial activation.»

**Aurícula izquierda dilatada — folio 24.** «An enlarged left atrium is associated with adverse
cardiovascular outcomes.» · «In the absence of mitral valve disease, an increase in LA size most
commonly reflects increased wall tension as a result of increased LA pressure, as well as
impairment in LA function secondary to an atrial myopathy.» · «A clear relationship exists between
an enlarged left atrium and the incidence of atrial fibrillation and stroke, risk for overall
mortality after myocardial infarction, risk for death and hospitalization in patients with dilated
cardiomyopathy, and major cardiac events or death in patients with diabetes mellitus.» · «LA
enlargement is a marker of both the severity and chronicity of diastolic dysfunction and magnitude
of LA pressure elevation.»

⚠️ **«Valvulopatía mitral» entra como la SALVEDAD que la fuente escribe y no como una causa que
afirme**: el texto de la app arranca con «En ausencia de enfermedad valvular mitral…», que es la
cláusula literal. Y «se asocia» se escribe **como asociación y no como causa**, porque lo que la
fuente afirma es «a clear relationship exists … and the incidence».

**Aurícula derecha dilatada — folios 143, 176 y 177.**

⚠️ **LA PREMISA DE LA ORDEN ES FALSA EN SUS DOS MITADES, Y ESTÁ MEDIDO.** La orden dice que «la
pág. impresa 144» afirma que la dilatación «refleja elevación crónica de las presiones de llenado
y disfunción diastólica del VD». El **folio 144 es el VENTRÍCULO derecho** —su párrafo arranca
«Right Ventricle. In normal subjects, the RV assumes a flattened, pear-shaped appearance…»— y la
aurícula está en el **143**, donde lo que la fuente afirma es otra cosa.

Lo que **sí** dice, y es lo único que la fila lleva:

- Folio **143**: «RAV measurements using the MOD approach are more accurate compared to linear
  measurements, although they may be enlarged in normal subjects, such as athletes and men, even
  after indexing to body surface area (BSA). RA enlargement should be considered abnormal when
  contextual factors such as patient demographics and clinical history suggest underlying
  pathology or when associated findings, such as impaired RA function, significant tricuspid
  regurgitation (TR), or signs of elevated RA pressure (RAP), are present.»
- Folio **177**, Tabla 9: «AFTR typically results from RA enlargement without leaflet tethering.
  Progressive RA dilatation causes the annulus to become more planar and circular… TVA dilatation
  reduces leaflet coaptation and increases malcoaptation.» · «AFTR is commonly associated with
  long-standing AF, RA > LA enlargement, and moderate or greater TR.»
- Folio **176**: «AFTR typically occurs in patients with long-standing AF, who are more often
  older and female.» · «In patients with RVSP >70 mm Hg, worsening FTR is associated with RA
  enlargement, abnormal TVA diameter, and increased valve tethering area.»

**Las causas que NO entraron**, por no estar literalmente en la fuente: ninguna etiología de la
dilatación auricular derecha más allá de la fibrilación auricular de larga data y la hipertensión
pulmonar. **Y el texto de la app no dice que la fuente no las enumere**, porque la regla fija del
2026-11-04 prohíbe escribir en la app lo que una guía *no* dice; queda declarado en
`docs/PENDIENTES.md` → **L16-c**.

### Cambios de evidencia

| qué | antes | después |
|---|---|---|
| las siete filas nuevas del cajón de orientación | no existían | **cada una con su fuente leída y su folio comprobado** |
| `ORI_FUENTES.camaras` | no existía | **Lang 2015, cita completa** |
| `ORI_FUENTES.vd` y las otras seis | — | **sin cambio**, byte por byte |
| algún corte, umbral o fórmula | — | **ninguno**: cada fila le pregunta a un dueño que ya existe |

---

## El lote 15 (2026-11-29) — las nueve fuentes de «Causas a considerar», leídas con su folio

Las nueve filas del cajón de orientación por hallazgos salen **sólo** de la biblioteca de
fuentes, y cada una con su fuente verificada. **Los folios viven acá y NO en la pantalla**: el
ⓘ de cada fila cita autor, revista y año, por la regla de textos de esta casa (la única
excepción en pantalla es la línea de fuente de Referencias).

### Las siete reglas de folio, comprobadas en el pie o el encabezado IMPRESO

| fuente | archivo | hojas | regla | comprobada en |
|---|---|---|---|---|
| Japp 2016 (miocardiopatía dilatada) | `11_Miocardiopatias/DCM-Diagnosis-and-Evaluation-JACC-2016.pdf` | 15 | folio = hoja + 2995 | hojas 2 → 2997, 3 → 2998, 4 → 2999 y 15 → 3010 |
| ESC 2023 miocardiopatías (inglés) | `11_Miocardiopatias/ehad194.pdf` | 152 | folio = hoja + 3502 | hojas 4 → 3506, 5 → 3507, 47 → 3549, 49 → 3551 y 51 → 3553 |
| HFA-PEFF 2019 (Pieske) | `02_Diastolica/HFA PEFF Pieske ESC 2019.pdf` | 21 | folio = hoja + 3296 | hojas 3 → 3299, 10 → 3306, 11 → 3307 y 12 → 3308 |
| Strain 2025 (Thomas) | `17- Doppler tisular y strain/Strain-2025-Guideline-2.pdf` | 36 | folio = hoja + 984 | hojas 11 → 995 y 13 → 997 (y coincide con la regla que `CLAUDE.md` ya declara) |
| ASE 2025 corazón derecho (Mukherjee) | `03_VD_y_corazon_derecho/ASE-Right-Heart-Guidelines-May-2025.pdf` | 46 | folio = hoja + 140 | hojas 1 → 141, 9 → 149, 27 → 167, 29 → 169, 39 → 179, 43 → 183 y 45 → 185 |
| Zoghbi 2017 (regurgitación valvular) | `04_Valvulopatias/Zoghbi_2017_Regurgitacion_Valvular.pdf` | 69 | folio = hoja + 302 | hojas 17 → 319, 33 → 335 y 44 → 346 |
| ASE/EAE 2009 (Baumgartner, estenosis) | `04_Valvulopatias/2009_Echo-Assessment-of-Valve-Stenosis_note_added.pdf` | 23 | folio = hoja | hojas 3 → 3, 9 → 9, 11 → 11 y el «2» del pie de la hoja 2 |

### Las nueve filas, con su tabla o figura y su folio

| fila del cajón | fuente | tabla o figura | hoja | folio |
|---|---|---|---|---|
| VI dilatado con FEVI reducida | Japp 2016 | **Tabla 1** «Causes of DCM» (Cause / Examples / Routine Work-Up) | 3 | **2998** |
| — sus preguntas | ESC 2023 | **Tabla 6** «Examples of signs and symptoms that should raise the suspicion of specific aetiologies, grouped according to cardiomyopathy phenotype» | 20 | **3522** |
| Hipertrofia o remodelado del VI | ESC 2023 | **Tabla 18** «Echocardiographic features that suggest specific aetiologies in hypertrophic cardiomyopathy» (Finding / Specific diseases to be considered) | 49 | **3551** |
| Función diastólica alterada | HFA-PEFF 2019 | **Tabla 2** «Potential specific aetiologies underlying heart failure with preserved ejection fraction-like syndromes in Step 4 (F2)» | 6 | **3302** |
| Strain longitudinal global anormal | Strain 2025 | **Figura 6** «Use of LV strain patterns to determine etiology of LV hypertrophy and HF» y las declaraciones de consenso de esa hoja | 12 | **996** |
| Disfunción sistólica del VD | ASE 2025 | el texto del índice de excentricidad: sobrecarga de volumen (insuficiencia pulmonar o tricuspídea significativa, comunicación interauricular, drenaje venoso pulmonar anómalo) contra sobrecarga de presión | 6 | **146** |
| Insuficiencia mitral | Zoghbi 2017 | **Tabla 5** «Etiology of primary and secondary MR» | 17 | **319** |
| Insuficiencia aórtica | Zoghbi 2017 | **Tabla 9** «Etiology and mechanisms of AR» | 33 | **335** |
| Insuficiencia tricuspídea | Zoghbi 2017 | **Tabla 12** «Etiology of TR» | 44 | **346** |
| Estenosis aórtica | ASE/EAE 2009 | **Figura 1** «Aortic stenosis aetiology: morphology of calcific AS, bicuspid valve, and rheumatic AS» | 2 | **2** |

⚠️ **LA DE LA HIPERTROFIA SE CITA DE LA EDICIÓN INGLESA Y NO DE LA TRADUCCIÓN.** La española
(`Arbelo_2023_Miocardiopatias.pdf`) numera esa misma tabla como **Tabla 18** en su hoja 53, y en
la inglesa la **Recommendation Table 18** es otra cosa —recomendaciones de tratamiento de la
obstrucción— mientras la tabla de hallazgos es la **Table 18** de la hoja 49. Se citó la inglesa,
que es la regla de esta casa desde que la traducción de la SEC se comió una palabra en la ESC 2025.

⚠️ **LO QUE NO TIENE FUENTE EN LA BIBLIOTECA, Y POR ESO NO SE MUESTRA.** Censado documento por
documento: **trastornos sectoriales de la contractilidad**, **aurícula izquierda**, **aurícula
derecha**, **insuficiencia pulmonar**, **estenosis mitral**, **estenosis tricuspídea** y
**estenosis pulmonar** no tienen en la biblioteca una tabla, una figura ni un texto de CAUSAS que
se pueda citar con su folio. `Lang_2015_Cuantificacion_Cavidades.pdf` da **cero** resultados
buscando causas de dilatación auricular, y Zoghbi 2017 trae tabla de etiología de la mitral, la
aórtica y la tricúspide y **ninguna de la pulmonar**. Las siete filas quedan declaradas en
`docs/PENDIENTES.md` → **L15-f**, con el documento que haría falta para cada una.


## La tanda PANT-36 (2026-11-11) — las dos guías de congénitas del adulto, leídas en imagen

Los quince resúmenes de congénitas de Referencias salen **sólo** de estas dos, que es lo que B2
de la orden manda. **Cuando las dos dan cifras distintas se usa la americana**; en esta tanda no
hizo falta: catorce resúmenes salen de la americana y **uno solo** —el de Marfan/EHAT— de la
europea, porque la americana **se excluye a sí misma** de ese tema (ver `P36-d`).

### Las dos reglas de folio, comprobadas hoja por hoja

| guía | archivo | hojas | regla | comprobada en |
|---|---|---|---|---|
| **ACC/AHA 2025** de congénitas del adulto (Gurvitz et al, *Circulation* 2026;153:e115-e251) | `08_Cardiopatias_congenitas/gurvitz-et-al-2025-…-congenital-heart-disease-a.pdf` (**sin** el sufijo `-2`) | **137** | folio = **e** + hoja + **114** | hojas 1, 2, 10, 35, 60, 75, 100 y 137 → e115, e116, e124, e149, e174, e189, e214 y e251 |
| **ESC 2020** de congénitas del adulto, **en inglés** (Baumgartner et al, *Eur Heart J* 2021;42:563-645) | `08_Cardiopatias_congenitas/ESC congenitos en ingles 2020.pdf` | **84** | folio = hoja + **562** | hojas 1, 2, 10, 35 y 60 → 563, 564, 572, 597 y 622 |

⚠️ El `Baumgartner_2020_Cardiopatias_Congenitas.pdf` de la misma carpeta está **en español** y
tiene **79** hojas: no cumple la regla. Es la premisa que PANT-21 ya había desmentido y que se
volvió a verificar acá.
⚠️ La **hoja 84** de la inglesa no imprime folio: el rango del artículo es 563-645, o sea 83
folios, y la 84 es el cierre sin numerar.

### Por qué los números se leen EN IMAGEN, con el caso de esta tanda

El texto extraído de la ESC devuelve **«(2030%)»** donde la hoja **imprime «(20–30%)»**: el guion
del rango se pierde en la extracción. Con el texto extraído, el resumen de Marfan habría
publicado «2030 %». **Hoja 44, folio 606**, leída a 260 ppp.

### Lo que se leyó, hoja por hoja

**ACC/AHA 2025** — las *Synopsis* de cada sección de «4. Specific Conditions», más las tablas y
las recomendaciones que se citan:

| hoja | folio | qué se leyó en imagen |
|---|---|---|
| 35 | **e149** | CIA: los cinco subtipos con su porcentaje (secundum 80 %, primum 15 %, seno venoso superior 5 % o inferior <1 %, seno coronario sin techo 1 %), la lesión asociada más común, Qp:Qs ≥1,5, RVP ≤2 unidades Wood, «significant LV disease» = presión auricular izquierda ≥15 mmHg, y los dos extremos: transcatéter preferido en el secundum aislado y cierre contraindicado en Eisenmenger |
| 40 | **e154** | CIV: «el defecto congénito más frecuente después de los de la válvula aórtica», el gradiente >64 mmHg de la restrictiva pequeña, el Qp:Qs ≥1,5 y <2 de la moderada, la grande no restrictiva con Eisenmenger, el control cada 3 a 5 años y el Qp:Qs <1,5 que no se cierra |
| 43 | **e157** | Canal AV: 4 a 5 % de las cardiopatías congénitas, los tres subtipos y el seguimiento |
| 45 | **e159** | Conexión venosa pulmonar anómala parcial: cortocircuito obligado, las dos más comunes, la vena cimitarra |
| 47 | **e161** | Ductus: 0,3 a 0,8 % de los recién nacidos de término, predominio en mujeres, y la HTP definida con RVP ≥2 unidades Wood, PAP media ≥20 mmHg y presión capilar ≤15 mmHg, con la oximetría en los pies y las dos manos |
| 52 | **e166** | Estenosis subaórtica: antes de los 10 años, predominio masculino, bloqueo cardíaco 4 a 5 %, recurrencia hasta 25 %, reoperación 2 % por año |
| 53 | **e167** | Bicúspide: el cribado de coartación y aneurisma, el **>4 cm** en senos o aorta ascendente y el eco único a los familiares de primer grado |
| 54 | **e168** | Bicúspide: **4,6/1000 nacidos vivos** y **2 a 3 veces** más común en varones |
| 55 | **e169** | Estenosis aórtica supravalvular: la unión sinotubular, el reloj de arena frente a la difusa, Williams, hipercolesterolemia familiar homocigota y arteriopatía por elastina |
| 57 | **e171** | Coartación: la **Tabla 25** entera (gradiente braquio-femoral >20 mmHg, gradiente medio Doppler >20 mmHg, cola diastólica, pico a pico >20 mmHg, relación del istmo <0,5-0,7 y colaterales) y las lesiones que la acompañan |
| 60 | **e174** | Ebstein: **1 de cada 1.000 nacidos vivos** y la miocardiopatía propia del VD |
| 69 | **e183** | Fallot reparada: **al menos el 15 %** con atresia pulmonar, insuficiencia pulmonar moderada = fracción de regurgitación **≥25 %** por resonancia, estenosis pulmonar moderada = presión del VD **≥ dos tercios** de la sistémica |
| 77 | **e191** | d-TGA con switch auricular: **42,8 %** con disfunción moderada o severa del ventrículo sistémico a una mediana de **29 años** |
| 78 | **e192** | d-TGA: insuficiencia tricuspídea en **la cuarta parte**, estenosis de conductos en **hasta la mitad**, fugas en **hasta el 65 %**, arritmia auricular **28,9 %**, ventricular **5,8 %**, pérdida del sinusal **24,9 %**, muerte súbita **0,63 % anual** |
| 84 | **e198** | ccTGA: doble discordancia y **más del 80 %** con lesiones asociadas |
| 88 | **e202** | Fontan: hipertensión venosa sistémica obligada, gasto bajo, el hígado y la tromboprofilaxis |
| 94 | **e208** | Eisenmenger: el mecanismo, la cianosis crónica, el Down y lo que hay que evitar |
| 11 | **e125** | **la guía se excluye a sí misma** del Marfan y de la miocardiopatía hipertrófica |
| 8 | **e122** | la **única** mención de la ventana aortopulmonar: un ejemplo de cortocircuito en una recomendación de Eisenmenger |

**ESC 2020 inglesa** — sección **4.7 Aortopathies**:

| hoja | folio | qué se leyó en imagen |
|---|---|---|
| 43 | **605** | Marfan como prototipo de las enfermedades hereditarias de la aorta torácica, sindrómicas y no sindrómicas |
| 44 | **606** | edad media de muerte **menor de 40 años** sin tratar, el diámetro de la raíz con riesgo de rotura **≥50 mm**, los otros factores, qué medir en el eco y la detección de mutación **>90 %** frente a **20-30 %** |

### Lo que NO se pudo citar

**La ventana aortopulmonar.** Buscada con su nombre y sus variantes en las dos guías: la
americana la nombra **una vez** y de pasada (hoja 8, folio e122) y **no tiene sección**; la
europea inglesa **no la nombra**. Su resumen **se omitió entero**, que es lo que B3 manda.
Declarado en `P36-a`.

### Cambios de evidencia

| qué | antes | ahora | fuente |
|---|---|---|---|
| Referencias → Cardiopatía congénita | una entrada con **cuatro renglones** (CIA, CIV, PCA y la contraindicación de Eisenmenger) y la de anomalías coronarias | esos cuatro renglones **intactos** + **quince resúmenes** por patología, y una entrada nueva con **dos tablas** de síndromes y asociaciones | ACC/AHA 2025 y ESC 2020 inglesa, leídas en imagen |
| las dos tablas de «Asociaciones y síndromes» | no existían | **9 síndromes** y **13 asociaciones**, con el texto que el médico fijó | decisión del médico (la orden de PANT-36) |

## La tanda PANT-24 (2026-11-08) — los textos de prótesis y de la Evidencia, y el corte de 10 mm

**Esta tanda no leyó una fuente nueva.** Todo lo que publica sale de documentos que este archivo
ya tiene verificados, y lo que cambia es **de quién se dice cada cosa**. Lo que sigue es el
texto literal de lo que entró y de lo que salió, para que la próxima tanda no tenga que
reconstruirlo.

### 1 · La cita `escGuchCiv` — ESC 2020 de cardiopatías congénitas del adulto

Documento: **Baumgartner H, et al. Eur Heart J 2021;42(6):563-645**, sección de comunicación
interventricular. Entrada `IND_REFS[4]`, la única del registro con estas frases.

**Lo que SALIÓ, literal:**

> ⚠️ EL CRITERIO QUE ESTA SECCIÓN APLICA DIVERGE DE ESA TABLA Y LA DIVERGENCIA ESTÁ SIN
> RESOLVER: la guía indica el cierre con sobrecarga de volumen del VI y sin hipertensión
> pulmonar, INDEPENDIENTEMENTE DE LOS SÍNTOMAS (Clase I · Nivel C), y no por síntomas
> atribuibles al shunt; su Qp/Qs es «> 1,5» y sólo dentro de los escenarios con hipertensión
> pulmonar establecida (Clase IIa y IIb), no como criterio general de cierre; y el corte de DDVI
> indexado > 32 mm/m² no figura en el documento. Verificación clínica pendiente: hasta
> resolverla, el nivel de evidencia no se publica y esta referencia no se unifica con la de sus
> secciones hermanas.

**Lo que ENTRÓ, literal:**

> La guía indica el cierre con sobrecarga de volumen del VI y sin hipertensión pulmonar,
> INDEPENDIENTEMENTE DE LOS SÍNTOMAS (Clase I · Nivel C), y publica su Qp/Qs «> 1,5» dentro de
> los escenarios con hipertensión pulmonar establecida (Clase IIa y IIb). Los criterios que esta
> sección aplica —los síntomas atribuibles al shunt, el Qp/Qs como criterio general de cierre y
> el corte de DDVI indexado > 32 mm/m²— son un criterio propio de la aplicación. Esta referencia
> no publica nivel de evidencia.

**Los datos de la fuente que se CONSERVAN, uno por uno:** la publicación
(`2021;42(6):563-645`), la **Clase I · Nivel C**, el **Qp/Qs «> 1,5»**, las **Clase IIa y IIb** y
el corte de **DDVI indexado > 32 mm/m²**. **Ninguno se perdió**, y es lo que hace que la
reescritura no sea contenido clínico nuevo.

**Las tres formas que salieron, y por qué:** «DIVERGE … ESTÁ SIN RESOLVER» y «Verificación
clínica pendiente» exponen lo pendiente, que es la **regla del 08/11**; «no figura en el
documento» dice lo que una guía **no** dice, que es la **regla del 04/11**.

**El molde es el de PANT-22**, extraído de su propio diff. Las cuatro frases con que esa tanda
reescribió lo que antes decía «ninguna guía»:

- «Las reglas de conteo de esta sección —cuántos criterios hacen falta de cada lado, y cuáles
  cuentan— son un criterio propio de la aplicación.»
- «Para la insuficiencia mitral PRIMARIA las cifras de esta pantalla son un criterio propio de la
  aplicación.»
- «… las medidas se muestran y no se interpretan, y los cortes que la pantalla rotula son un
  criterio propio de la aplicación.»
- «Esta aplicación marca hipoperfusión con un índice cardíaco de 2,2 o menos y congestión cuando
  la presión capilar supera los 18 mmHg.» *(la forma afirmativa: lo que la app hace, sin
  comparar)*

### 2 · El corte del trombo protésico grande — ESC/EACTS 2025 de valvulopatías

Documento: **`ehaf194.pdf`**, 102 hojas, regla de folio **folio = hoja + 4634**, comprobada en
el encabezado impreso y ya verificada en PANT-21.

| parte del documento | hoja | folio | lo que imprime |
|---|---|---|---|
| **Recommendation Table 17**, manejo de la disfunción protésica | 66 | **4700** | «large (**>10 mm**) prosthetic thrombus», y la **Clase IIa · Nivel C** de la recomendación |
| su **Figura 20** | 65 | **4699** | «Large thrombus (**≥10 mm**)» |

**DECISIÓN DEL MÉDICO (08/11/2026):** la aplicación publica el operador de la **Figura 20** —«10
mm o más»— y **cita la Figura 20 para el corte**; la **Tabla 17 sigue citada para la
recomendación**, que es su clase y su nivel. **Ningún texto compara las dos partes.**

Esto **resuelve la parte del corte de 10 mm de P21-a**, que lo había declarado sin corregir.

**Las ocho cadenas, antes y después:**

| dónde | antes | después |
|---|---|---|
| `PROTA_PREG[10].lbl` y `PROTT_PREG[10].lbl` | «Trombo protésico grande, **de más de 10 mm**, complicado con embolia» | «… **de 10 mm o más**, …» |
| `PROTA_PREG[10].rec` y `PROTT_PREG[10].rec` | «Clase IIa · Nivel C — la cirugía debe considerarse ante un trombo protésico grande, **de más de 10 mm**, complicado con embolia, hoja 66, folio 4700» | «… **de 10 mm o más**, …, hoja 66, folio 4700» |
| `PROTA_PREG[10].nota` y `PROTT_PREG[10].nota` | «la Tabla 17 imprime «más de 10 mm» y su Figura 20 (hoja 65, folio 4699) imprime «10 mm o más». Esta pregunta usa el de la tabla» | «su Figura 20 (hoja 65, folio 4699) imprime el tamaño del trombo grande como «10 mm o más»» |
| `PROTM_REC_2025.tromb_emb.t` | «Cirugía A CONSIDERAR ante un trombo protésico grande (**mayor de 10 mm**) complicado con embolia.» | «… (**10 mm o más**) …» |
| la nota en línea de la prótesis mitral | «Y la cirugía es a considerar (Clase IIa · Nivel C) ante un trombo grande, **mayor de 10 mm**, complicado con embolia. El tamaño del trombo y la clase funcional no se registran en esta aplicación.» | «… ante un trombo grande, **de 10 mm o más**, complicado con embolia: el tamaño del trombo grande lo imprime así su **Figura 20 (hoja 65, folio 4699)**. El tamaño del trombo y la clase funcional no se registran en esta aplicación.» |

**La aplicación NO aplica este corte a ningún número suyo**, verificado: el tamaño del trombo no
es un campo de esta aplicación, y las dos notas de la mitral lo dicen. Se publica como texto.

### 3 · Lo que esta tanda NO tocó de las fuentes

- **El nombre de la guía americana de congénitas sigue siendo «ACC/AHA 2025»:** **223**
  apariciones en `index.html` y **cero** de «ACC/AHA 2026». La regla fija del 06/11 no se movió.
- **La ASE 2024 (Zoghbi), Tabla 5**, hoja 18, folio 19: ni un corte de la graduación protésica se
  movió. El `atet_normal_max` sigue en **0,32** y el `atet_signif_min` en **0,37**, y el AT en
  **80** y **100 ms**. Lo que la decisión (2) cambia es **cuándo el cociente existe**, no su
  escala: un AT/ET de 1 o más es un error de carga, porque el AT es una parte del tiempo de
  eyección.
- **La salvedad del basal de la TAVI** —«Para TAVI la Tabla 5 expresa el gradiente medio, el DVI
  y el área efectiva como cambio respecto de un estudio previo … (ASE 2024, hoja 18, folio 19)»—
  queda **entera** y sigue publicándose en pantalla.

### Cambios de evidencia

| qué | de | a | fuente |
|---|---|---|---|
| operador del corte del trombo protésico grande | «más de 10 mm» / «mayor de 10 mm» | **«10 mm o más»** | Figura 20 de la ESC/EACTS 2025, hoja 65, folio 4699 |
| cita del corte del trombo grande | Recommendation Table 17 (hoja 66, folio 4700) | **Figura 20 (hoja 65, folio 4699)**; la Tabla 17 queda para la recomendación | la misma |
| criterio de cierre de la CIV de `escGuchCiv` | declarado como divergencia sin resolver con la ESC 2020 | **declarado como criterio propio de la aplicación** | decisión del médico, 08/11/2026 |
| el cociente AT/ET de 1 o más | se publicaba en el papel y se clasificaba en el veredicto | **no existe**: error de carga | decisión del médico, 08/11/2026 |
| la TAVI sin datos que indiquen estenosis ni insuficiencia | «sin datos suficientes para graduar la estenosis protésica» | **«normofuncionante»** | decisión del médico, 08/11/2026 |

## La tanda PANT-21 (2026-11-07) — la Evidencia de prótesis, una sección por válvula

**Todo lo de acá se leyó EN IMAGEN a 150-300 ppp**, con el folio comprobado en el pie o la cabecera
impresos de esa misma hoja. La capa de texto se usó **sólo** para ubicar las tablas.

### Las cinco reglas de folio, comprobadas una por una

| documento | archivo | hojas | regla | comprobado en |
|---|---|---|---|---|
| ESC/EACTS 2025 de valvulopatías, **versión FINAL** | `04_Valvulopatias/2025 ESC:EACTS Guidelines for the management of valvular heart Disease. .pdf` | 102 | folio = hoja + 4634 | **hoja 65 → 4699** y **hoja 66 → 4700**, encabezado impreso |
| ACC/AHA 2020 de valvulopatías | `04_Valvulopatias/AHA 2020 Valvulopatias.pdf` | 156 | folio = hoja + 71 | **hoja 79 → e150**, **hoja 81 → e152**, **hoja 83 → e154**, pie impreso |
| ASE 2024 (Zoghbi) | `05_Protesis_valvulares/Zoghbi_2024_Protesis.pdf` | 62 | folio = hoja + 1 | **hoja 18 → 19**, cabecera impresa «Zoghbi et al 19» |
| ACC/AHA 2025 de congénitas del adulto | `08_Cardiopatias_congenitas/gurvitz-…-disease-a.pdf` (la copia SIN «-2») | 137 | folio = hoja + 114 | **hoja 75 → e189** |
| ESC 2020 de congénitas del adulto, **INGLESA** | `08_Cardiopatias_congenitas/ESC congenitos en ingles 2020.pdf` | 84 | folio = hoja + 562 | **hoja 60 → 622**, encabezado impreso |

⚠️ **NO se usó** el archivo `2025-esceacts-guidelines-for-the-management-of-valvular-heart-disease.pdf`
(versión adelantada, folio corto) ni las traducciones al español.
⚠️ **NI `Baumgartner_2020_Cardiopatias_Congenitas.pdf`**, que está en **español** y tiene 79 hojas:
→ `P21-a`.

### ESC/EACTS 2025 — Recommendation Table 17 (hoja 66, folio 4700), entera

Título impreso: «Recommendations for the management of prosthetic valve dysfunction (see also
Supplementary data online, Evidence Table 25)». **No está dividida por válvula.** Trece filas en
seis grupos, leídas a 300 ppp en dos tramos.

| # | grupo | clase · nivel | superíndices | qué dice |
|---|---|---|---|---|
| 1 | Haemolysis and paravalvular leak | **I · C** | — | la decisión entre el cierre percutáneo y el quirúrgico de una fuga paravalvular clínicamente significativa se basa en la evaluación del Heart Team, con el riesgo del paciente, la morfología de la fuga y la experiencia local |
| 2 | ídem | **I · C** | — | reoperación recomendada si la fuga se relaciona con endocarditis, o causa hemólisis que exige transfusiones repetidas, o lleva a síntomas de insuficiencia cardíaca |
| 3 | ídem | **IIa · B** | 940 | el cierre percutáneo debe considerarse en fugas aptas con regurgitación y/o hemólisis clínicamente significativas |
| 4 | Mechanical heart valve failure | **I · C** | — | reoperación recomendada en el sintomático con disfunción valvular significativa no atribuible a trombosis valvular |
| 5 | Biological heart valve failure | **I · C** | — | reintervención recomendada en el sintomático con disfunción valvular significativa no atribuible a trombosis valvular |
| 6 | ídem | **IIa · B** | 447,448,450,451,941 | el implante valve-in-valve percutáneo **transfemoral en posición aórtica** debe considerarse con disfunción significativa, riesgo quirúrgico intermedio o alto y características anatómicas y de la prótesis aptas, según el Heart Team |
| 7 | ídem | **IIa · B** | 569,570,681,942-944 | el implante valve-in-valve percutáneo **transvenoso mitral o tricuspídeo** debe considerarse con disfunción significativa y riesgo intermedio o alto, si la anatomía es apta |
| 8 | ídem | **IIa · C** | — | la reoperación debe considerarse en el **asintomático** con disfunción protésica significativa, si el riesgo quirúrgico es bajo |
| 9 | Valve thrombosis | **I · C** | 914,918,923,925,945-948 | el ETE y/o la TC de cuatro dimensiones están recomendados ante la sospecha de trombosis valvular, para confirmar el diagnóstico |
| 10 | Mechanical heart valve thrombosis | **I · B** | 923,926-929,931,949-954 | la evaluación por el Heart Team está recomendada en la insuficiencia cardíaca aguda (NYHA III o IV) por trombosis obstructiva de prótesis mecánica, para decidir el tratamiento (reemplazo valvular o fibrinólisis en infusión lenta de dosis baja) |
| 11 | ídem | **IIa · C** | 913,932,933 | la cirugía debe considerarse ante un trombo protésico grande (**más de 10 mm**) complicado con embolia |
| 12 | Biological heart valve thrombosis | **I · B** | 867,934-937,955,956 | la anticoagulación oral con antivitamina K está recomendada en la trombosis de prótesis biológica antes de plantear una reintervención |
| 13 | ídem | **IIa · B** | 918,920-922 | la anticoagulación oral debe considerarse con engrosamiento de los velos y movilidad reducida que elevan los gradientes, al menos hasta la resolución |

Pie impreso: «4D, four-dimensional; BHV, biological heart valve; CT, computed tomography; HF,
heart failure; MHV, mechanical heart valve; NYHA, New York Heart Association; OAC, oral
anticoagulation; PVL, paravalvular leak; TOE, transoesophageal echocardiography; VKA, vitamin K
antagonist. ᵃClass of recommendation. ᵇLevel of evidence.»

⚠️ **NINGUNA FILA DE PRÓTESIS PULMONAR**, verificado fila por fila: las únicas posiciones nombradas
son la **aórtica** (fila 6) y la **mitral o tricuspídea** (fila 7).
⚠️ **NINGUNA FILA DE CLASE III.**
⚠️ **El índice de la orden no nombra cuatro filas que la tabla sí trae**: la 8, la 9, la 11 y la 13.

### ESC/EACTS 2025 — Figura 20 (hoja 65, folio 4699)

Título impreso: «Management of **left-sided** obstructive and non-obstructive mechanical heart
valve thrombosis». Árbol: signos y síntomas → ETT más ETE y/o TC cardíaca o fluoroscopia
(**Clase I**) → ¿trombo grande (**≥10 mm**) complicado con embolia? → sí: **cirugía (Clase IIa)**
→ no: ¿insuficiencia cardíaca aguda NYHA III-IV por trombosis obstructiva? → sí: **Heart Team
(Clase I)** → no: ¿anticoagulación insuficiente? → sí: puentear hasta el INR objetivo e identificar
y corregir sus causas; no: **subir la intensidad del antivitamina K o agregar aspirina en dosis
baja (Clase IIa)**; después continuar e **imagen repetida**; con trombo persistente y obstrucción
clínicamente relevante o evento tromboembólico → Heart Team.
**Cirugía preferida si:** evento recurrente, **posible pannus**, shock cardiogénico, trombo grande,
evento tromboembólico, contraindicación para la fibrinólisis.
**Fibrinólisis (infusión lenta de dosis baja) preferida si:** riesgo quirúrgico alto, **prótesis
derecha**.

### ACC/AHA 2020 — las filas de prótesis

- **11.6.2 · Intervención en la trombosis de prótesis mecánica** (hoja 79, folio **e150**):
  **1 · B-NR** — con una prótesis mecánica izquierda trombosada y síntomas de obstrucción, el
  tratamiento inicial urgente con fibrinólisis en infusión lenta de dosis baja o con cirugía de
  urgencia está recomendado.
- **11.7.1 · Diagnóstico de la trombosis de prótesis biológica** (hoja 79, folio **e150**):
  **2a · C-LD** — el ETE 3D o la TC 4D pueden ser útiles para descartar trombosis de los velos.
- **11.7.2 · Tratamiento médico** (hoja 79, folio **e150**): **2a · B-NR** — antivitamina K inicial
  en el paciente estable y sin contraindicación.
- **11.8.2 · Intervención en la estenosis protésica** (hoja 81, folio **e152**):
  **1 · B-NR** reintervención quirúrgica en el sintomático con estenosis severa, salvo riesgo alto
  o prohibitivo · **2a · B-NR** valve-in-valve percutáneo en la prótesis biológica **aórtica** con
  riesgo alto o prohibitivo, en un centro valvular integral · **2a · B-NR** antivitamina K con
  estenosis atribuible a trombosis.
- **11.9.3 · Intervención en la regurgitación protésica** (hoja 83, folio **e154**):
  **1 · B-NR** cirugía con hemólisis intratable o insuficiencia cardíaca por fuga transvalvular o
  paravalvular · **2a · B-NR** cirugía en el asintomático con regurgitación severa y riesgo bajo ·
  **2a · B-NR** reparación percutánea de la fuga con hemólisis intratable o clase III-IV, riesgo
  alto o prohibitivo y anatomía apta · **2a · B-NR** valve-in-valve percutáneo con síntomas severos
  por regurgitación de prótesis biológica y riesgo alto o prohibitivo.

**Frase de apoyo (hoja 81, folio e152):** «cuando hay gradientes excesivos con movilidad normal de
los velos y sin trombo, está presente el desajuste protésico-paciente o la formación de pannus (o
los dos)».

### ASE 2024 — las causas del gradiente alto

- **Figura 13 y Tabla 5, hoja 18, folio 19** (cabecera impresa «Zoghbi et al 19»).
  **Figura 13**, «Algorithm for initial evaluation of elevated peak prosthetic aortic jet velocity
  incorporating DVI, jet contour, and measures of acceleration time (AT) and the ratio of AT to
  ejection time (ET)»: entrada, velocidad pico **> 3 m/s**; contorno del chorro, pico temprano
  (AT < 100 ms, AT/ET < 0,37) o tardío (AT > 100 ms, AT/ET > 0,37); **DVI ≥ 0,30 → «Normal AVR»**,
  **0,29-0,25 → «Possible Stenosis»**, **< 0,25 → «Stenosis»**. Dentro de «Normal AVR», por la
  **EOA indexada**: **> 0,85 cm²/m² → estado de hiperflujo**; **< 0,85 → desajuste
  protésico-paciente**. Dentro de «Possible Stenosis»: estenosis con tracto de salida pequeño,
  posición inadecuada del volumen de muestra del Doppler pulsado en el tracto de salida, o
  subestimación de la velocidad del chorro. Dentro de «Stenosis»: estenosis valvular, trombosis
  incluida, y estenosis subvalvular.
  **Tabla 5**, misma hoja: su nota dice que una estenosis significativa debe cumplir **al menos un
  parámetro dependiente del flujo** (velocidad y gradiente medio) **y uno independiente** (EOA o
  DVI).
- **Hoja 9, folio 10**: «la identificación de obstrucción valvular (movilidad reducida por
  **trombo, calcificaciones o pannus**)» y «los gradientes aumentan exponencialmente cuando la
  **EOA indexada es menor de 0,8 a 0,9 cm²/m²**».
- **Hoja 24, folio 25**: «las causas de estenosis de una prótesis mitral son **degeneración
  valvular, trombosis valvular, formación de pannus y vegetaciones grandes**».
- **Tabla 19** (hoja 35, folio 36) y **Tabla 15** (hoja 32, folio 33): publican **cortes y no
  causas**. → `P21-a`.

### Congénitas — la prótesis pulmonar

- **ACC/AHA 2025, conductos de ventrículo derecho a arteria pulmonar (hoja 75, folio e189):**
  **5 · 2a · C-LD** tomografía coronaria previa a una intervención percutánea ·
  **6 · 1 · B-NR** con estenosis severa y/o insuficiencia severa y síntomas, o empeoramiento de la
  capacidad funcional, o una arritmia sostenida, la intervención sobre el conducto debe realizarse ·
  **7 · 2a · B-NR** las mismas condiciones clínicas con grado **moderado**: la intervención es
  razonable · **8 · 2a · B-NR** en el **asintomático** con estenosis severa y/o insuficiencia
  severa y fracción de eyección del ventrículo derecho reducida, dilatación del ventrículo derecho
  o progresión de la insuficiencia tricuspídea a por lo menos moderada: la intervención es
  razonable.
- **ESC 2020 inglesa, «Recommendations for intervention in right ventricular to pulmonary artery
  conduits» (hoja 60, folio 622):**
  **I · C** en el **sintomático** con presión sistólica del ventrículo derecho **mayor de 60 mmHg**
  —que puede ser menor con flujo reducido— y/o insuficiencia pulmonar severa: intervención, con
  preferencia por la percutánea si es anatómicamente posible ·
  **IIa · C** en el **asintomático** con obstrucción severa del tracto de salida y/o insuficiencia
  pulmonar severa, con al menos uno de: caída de la capacidad de ejercicio objetiva; dilatación
  progresiva con volumen telesistólico indexado **de 80 ml/m² o más** y/o telediastólico indexado
  **de 160 ml/m² o más**, y/o progresión de la insuficiencia tricuspídea a por lo menos moderada;
  disfunción sistólica progresiva del ventrículo derecho; presión sistólica del ventrículo derecho
  **mayor de 80 mmHg**.
  Nota al pie impresa **c**: la insuficiencia pulmonar severa se define por **fracción regurgitante
  en resonancia mayor de 30-40 %**.

### Cambios de evidencia de esta tanda

| qué | antes | después |
|---|---|---|
| Evidencia de prótesis aórtica | no existía: una tarjeta «esta sección no aplica» | sección propia, 12 preguntas, Tabla 17 + Figura 20, ACC/AHA 2020 como referencia |
| Evidencia de prótesis tricúspide | no existía | sección propia, 12 preguntas |
| Evidencia de prótesis pulmonar | no existía | sección propia, 11 preguntas, ACC/AHA 2025 de congénitas + ESC 2020 como referencia |
| Evidencia de prótesis mitral | 12 filas de la Tabla 17 | **las mismas 12**: no faltaba ninguna → `P21-a` |
| causas del gradiente alto, aórtica | no existían | 5, de la Figura 13 y de la hoja 9 |
| causas del gradiente alto, mitral | sólo en una nota del detalle | la nota **y** un bloque con las 4, con el veredicto «posible» |
| causas, tricúspide y pulmonar | no existían | **siguen sin existir**, y las secciones lo dicen → `P21-a` |
| etiquetas de guía del panel | 5 | 7: `vhd25` «ESC/EACTS 2025» y `vhd20` «ACC/AHA 2020» |
| secciones de `IND_SECS` | 42 | **45** |


## La tanda PANT-20 (2026-11-06) — el catálogo en la mitral, la tricúspide y la pulmonar

**Guía única: ASE 2024**, Zoghbi W y col., *J Am Soc Echocardiogr* 2024;37:2-63. Archivo
`Zoghbi_2024_Protesis.pdf` (62 hojas). Los tres archivos de esa carpeta son el **mismo
documento**, que es lo que PANT-19 ya declaró.

### La regla de folio, comprobada hoja por hoja

**folio = hoja + 1.** Las hojas **pares** llevan el número en el **pie** («Volume 37 Number 1 ·
Zoghbi et al · N») y las **impares** en el **encabezado** («N · Zoghbi et al · Journal of the
American Society of Echocardiography · January 2024»). **Las cinco hojas de esta tanda se leyeron
EN IMAGEN a 300 ppp** y la capa de texto sólo se usó para cruzar.

| tabla | título impreso | hoja | **folio** | comprobado en |
|---|---|---|---|---|
| **Tabla 15** | *Parameters for prosthetic pulmonary valve stenosis* | 32 | **33** | pie: «Zoghbi et al **33**» |
| **Tabla 19** | *Doppler parameters suggestive of prosthetic TV stenosis* | 35 | **36** | encabezado |
| **Tabla A7** | *Normal Doppler echocardiographic values for prosthetic pulmonary valves* | 61 | **62** | encabezado: «**62** · Zoghbi et al» |
| **Tabla A8** | *Transcatheter tricuspid ViV and ViR* | 61 | **62** | la misma hoja |
| **Tabla A9** | *Normal Doppler echocardiographic values for prosthetic TVs* | 62 | **63** | pie: «Zoghbi et al **63**» |

### Las transcripciones

Celda por celda, con lo impreso literal: `docs/TRANSCRIPCION_A7_P20.md` y
`docs/TRANSCRIPCION_TRICUSPIDE_P20.md`.

| | modelos | tamaños | celdas con dato | vacías / «NA» |
|---|---|---|---|---|
| **A7** | 12 | 26 | **82** | 48 |
| **A9** | 8 | 28 | **190** | 6 («NA») |

### Las notas al pie, literales

- **A7:** «*AT*, Acceleration time of the prosthetic valve.» y «Data are expressed as mean ± SD
  **or as median (IQR)**.»
- **A8:** «*NR*, Not reported.»
- **A9:** «*CON*, Continuity equation; *iEOA*, indexed EOA; *MG*, mean gradient; *VTI*,
  velocity-time integral; *TVP*, TV prosthesis.» y «Data are mean ± SD. Data for mechanical and
  bioprosthetic TVs are from Blauwet et al.¹⁹²·²⁰²»
- **Tabla 15:** «*Measurements assume normal RV stroke volume. Accurate CW Doppler may be
  challenging because of the position of the homograft or bioprosthetic valve; important to use
  off-axis parasternal and suprasternal views. Normal values for various prosthetic PVs are shown
  in Appendix Table A7.»
- **Tabla 19:** «*VTI_PrTV*, VTI through the prosthetic TV.» y «*Assessed in the absence of AR or
  TR. Upper limits of normal DVI vary by valve size and type.»

### Las dos tablas de obstrucción, transcritas

**Tabla 15** (hoja 32, folio 33) — dos columnas, `Normal` y `Possible obstruction`:

| parámetro | Normal | Possible obstruction |
|---|---|---|
| Peak velocity | < 3,2 m/s (bioprótesis) · < 2,5 m/s (homoinjerto) | ≥ 3,2 · ≥ 2,5 |
| Mean gradient | < 20 mm Hg (bioprótesis) · < 15 mm Hg (homoinjerto) | ≥ 20 · ≥ 15 |

**Tabla 19** (hoja 35, folio 36) — dos columnas, `Bioprosthetic` y `Mechanical`:

| parámetro | Bioprosthetic | Mechanical |
|---|---|---|
| Peak E velocity, m/sec | ≥ 2,1 | ≥ 1,9 |
| Mean gradient, mm Hg | ≥ 9 | ≥ 6 |
| PHT, msec | ≥ 200 | ≥ 130 |
| EOA, cm² | < 1,5 | < 2,0 |
| DVI (VTI_PrTV/VTI_LVOT) | ≥ 3,3 | ≥ 2,1 |

**Las dos coinciden FILA POR FILA con lo que la aplicación ya aplicaba** (`VP_PROT_T15` y
`VT_PROT_T19`, desde la tanda PRO-C1). **No se movió un solo corte.**

### Lo que NO coincidió con el índice de la orden

1. **La A7 no tiene una sola forma de celda: tiene CUATRO.** Media ± DE, **mediana con rango
   intercuartílico**, valor único y **límite superior** (`<25`, `<15`, `<2,2`). Su nota al pie
   declara sólo las dos primeras. → **P20-a**.
2. **La A8 no es «modelo × tamaño»**: su eje es **referencia bibliográfica × situación**, con una
   sola referencia y un solo parámetro numérico; el área y la velocidad pico están impresas «NR».
   → **P20-b**.
3. **La A9 está TRANSPUESTA** —los modelos son columnas— y trae además la **EOA indexada de la
   propia serie**, que no es la «EOA indexada predicha» que el componente calcula.
4. **El tamaño de la A7 no es siempre un número**: hay rangos (`12-22`) y dos con paréntesis y el
   símbolo ≤ (`16 (≤20)`, `18 (≤22)`).
5. **La Tabla 7 no da cortes de EOA indexada tricúspide ni pulmonar: confirmado**, y por eso rige
   la decisión 6 del médico.
6. **La premisa del commit 7 no se reprodujo, y a favor:** la app **no** gradúa la prótesis
   tricúspide ni pulmonar con cortes de válvula nativa. Lo que faltaba es que esas dos tablas no
   tenían ficha en Referencias.

### Cambios de evidencia

| qué | antes | ahora | fuente |
|---|---|---|---|
| catálogo de prótesis pulmonar | no existía | **12 modelos, 26 tamaños, 82 celdas** | Tabla A7, hoja 61 · folio 62 |
| catálogo de prótesis tricúspide | no existía | **8 modelos, 28 tamaños, 190 celdas** | Tabla A9, hoja 62 · folio 63 |
| ViV/ViR tricúspide transcatéter | no existía | cargada, **sin consumidor** | Tabla A8, hoja 61 · folio 62 |
| el catálogo mitral (A5) | cargado desde PANT-19, **sin interfaz** | **conectado** | Tabla A5, hojas 57-60 · folios 58-61 |
| ficha de prótesis pulmonar en Referencias | **no existía** | Tabla 15 con sus dos columnas | hoja 32 · folio 33 |
| ficha de prótesis tricúspide en Referencias | **no existía** | Tabla 19 con sus cinco parámetros | hoja 35 · folio 36 |
| los cortes de obstrucción protésica | `VT_PROT_T19` y `VP_PROT_T15` | **idénticos: no se movió ninguno** | verificados fila por fila en imagen |
| la EOA indexada predicha tricúspide y pulmonar | no existía | **sólo el número, sin categoría** | la Tabla 7 no publica cortes para ellas |
| el mensaje de la EOA indexada sin área en la tabla | «falta el peso y la talla para indexar» | «la tabla no publica el área para este modelo» | ninguna: corrige una afirmación falsa |

## La tanda PANT-14 (2026-11-05)

### ⚠️ Esta tanda NO abrió un solo PDF de guía, y se declara

Ninguno de los ocho commits agrega, cambia ni retira un corte, un umbral, una clase, un nivel,
una tabla, un folio ni una frase clínica. Lo que toca son **colores de un esquema**, **reglas de
compatibilidad de un dibujo** medidas contra el propio código de la app, y la **lectura** de
campos que ya existen. Por eso la tabla «Cambios de evidencia» de abajo está **vacía a propósito**.

El único texto clínico que entra al dibujo es el rótulo **«Obstr. subaórtica»**, que sale de
`docs/3d/demo_corazon_maestro_v13_aprobado.html` —la demo que el médico aprobó— palabra por
palabra, y los **textos del ⓘ** del módulo, que ya estaban y no se tocaron.

### Cambios de evidencia

*(vacía a propósito: esta tanda no escribe ni mueve contenido clínico)*

### Las mediciones que sostienen la tanda

Todas en el navegador, con sus denominadores y sus controles. Ninguna sale de un PDF.

| qué se midió | cómo | resultado |
|---|---|---|
| **`--card` no existe** | `getPropertyValue` en la raíz, en la caja y en el SVG, más un rect de prueba con `var(--border)` | **cadena vacía** en los tres; `--border` sí resuelve (`rgb(42,48,80)`) |
| el esquema negro | relleno **calculado** de cada caja y válvula, 16 cruces × 7 estados | **53 negras por cruce**, peor contraste **1,32** |
| tras el arreglo | ídem | **0 negras**, peor contraste **5,93**, 0 errores |
| el esquema del PDF | **píxeles** del JPEG que `esqRasterizar` devuelve, dentro de cada caja | **0 de 6 negras**; control positivo: **6 de 6** |
| la rama del switch auricular | centinela sembrado en el SVG, cinco variantes | HEAD: **1 nodo, 0 textos**; nuevo: **30 nodos** con sus textos |
| qué dibuja el 3D viejo | `tga3dEscena` con cada par y cada combinación, huella contra la escena sin ninguna | la tabla del mapa |
| la equivalencia | 160 escenas, escenario campo por campo | HEAD **23** distintas sin obstrucción; nuevo **0** |
| los dos esquemas | 25 escenas, cada `rect`, `path`, `circle` y `text` | **0 de 25 iguales** |
| la geometría contra la demo | 36 escenas, sin `fill`, `stroke` ni `class` | **36 de 36 iguales** en los dos árboles |
| `ep_grado` contra la velocidad | barrido de 1,0 a 4,5 m/s | vacía y **1,0 → «sin»**; 1,8 Leve, 3,5 Moderada, 4,5 Severa |
| cada lesión contra «Explorar» | 46 escenarios × gesto y siembra muda | **92 de 92 iguales** |
| la única base | los **diez pares** más las cinco solas | 10 de 10 y 5 de 5 |
| el PDF | documento generado de verdad, cuatro estudios, HEAD y nuevo | apagado **idéntico carácter por carácter**; encendido **3 imágenes** contra 0 |

### Notas de trabajo

**Dos defectos del esquema, los dos de portar la demo v13.** El primero es `--card`, que la demo
declara y esta app no. El segundo es `var` contra `const`: la demo declara su objeto de cajas con
`var` y la rama del switch auricular **lo reasigna entero**, así que portado como `const` lanzaba
y `cmSchRender` abortaba. Los dos son del mismo tipo: **lo que una demo da por sentado de su
propio entorno no viaja con el código que se porta.**

**Y un modo de falla de la verificación, que es la lección que la orden de esta tanda pone
primero.** La prueba de PANT-13 comparó la **geometría** del esquema entre Chrome y WebKit y dio
36 de 36: no podía ver el negro, porque el negro no mueve un solo punto. Toda prueba visual de
esta tanda mide **colores** —relleno calculado o muestra de píxeles— y no sólo posiciones.

**Tres trampas del arnés, pagadas.**
1. `_cm3d` **no está en `window`**: es un `const` de nivel de script, así que se alcanza por su
   nombre pelado. Con `window._cm3d` el guardia corta y la medición sale sobre un denominador
   vacío, que se lee igual que «todo bien».
2. **`getBBox()` dentro de un subárbol en `display:none` devuelve ceros**, así que emparejar cajas
   con textos por su caja medida los encuentra todos en el origen y no empareja ninguno: la
   condición pasa sobre nada. La geometría del esquema se compara por **atributos**.
3. **La barra invertida simple no sobrevive al template literal** del cuerpo de un caso:
   `/rgba?\(...)/` llega con el paréntesis convertido en grupo, el parseo del color devuelve NaN
   en los tres canales, y con NaN tanto «es negro» como el contraste dan **falso**. Las
   condiciones pasaban sobre nada. Se parsea con `indexOf` y `split`, sin una sola expresión
   regular.

**El botón del encabezado no genera el PDF**: abre la tarjeta «Revisión de severidades», y el
documento sale al confirmarla. **Guardar pasa por la misma tarjeta.** Sin ese clic el espía mide
cero y la superposición abierta bloquea todo lo que viene después.

---

# Registro de fuentes verificadas

**Antes de abrir un PDF de una guía, mirá acá.** Si el dato ya está verificado —documento, folio y la
frase que lo respalda— **no lo releas**.

**«Verificada» = texto completo leído, con documento, año, tabla y página.** Título o resumen no
cuentan. **Lo que no se pudo abrir NO se cita**, aunque el dato sea de conocimiento corriente.

**Fuente de esto:** la constante `IND_REFS` de `index.html` (el registro vivo, que **manda** si hay
desacuerdo — `grep -n 'IND_REFS' index.html`) y `docs/historial/CLAUDE_historial_2026-10-01.md`.

> ⚠️ **En este pase NO se abrió ningún PDF.** Todo se transcribió de `IND_REFS` y del historial,
> donde quedó asentada la verificación original (2026-09-29 / 09-30). Las **rutas en disco** se
> confirmaron sólo por nombre de archivo, no abriendo el documento: dicen «ruta probable».

---


## La tanda PANT-3 (2026-11-02 y 03)

**Dos fuentes leídas EN IMAGEN en esta tanda, las dos con su regla de folio comprobada en el pie
o el encabezado impreso.** Nada de lo que sigue se escribió de memoria ni de un resumen.

### ESC 2022 — arritmias ventriculares y prevención de la muerte súbita

Zeppenfeld K y cols., *Eur Heart J* 2022;43:3997-4126.
`24_Arritmias_y_sincope/Zeppenfeld_2022_ESC_Arritmias_ventriculares.pdf`, 130 hojas.
**Regla de folio: folio = hoja + 3996**, comprobada en las hojas 10 (4006), 66 (4062), 67 (4063)
y 100 (4096).

⚠️ **LA ETIQUETA «ESC 2022» DE LA PANTALLA DE MCH ES CORRECTA, y la continuación de PANT-2 la
daba por dudosa.** Esa nota decía que lo único de miocardiopatías de la ESC en la biblioteca es
Arbelo 2023. Buscado **por contenido** en los **246 PDF** de la biblioteca —con control positivo:
la misma búsqueda encuentra «revised Ghent nosology» en seis archivos—, «HCM Risk-SCD» aparece en
**once**, y la guía de 2022 que publica las bandas y sus clases está en la carpeta de arritmias y
síncope, no en la de miocardiopatías.

**Hoja 66, folio 4062 — Recommendation Table 30**, transcrita de la imagen:

| recomendación | clase · nivel |
|---|---|
| ICD en pacientes de 16 años o más con riesgo estimado de muerte súbita a 5 años **≥6 %** | **IIa · B** |
| ICD en pacientes de 16 años o más con riesgo **intermedio (≥4 a <6 %)** **y** (a) realce tardío significativo en RMC (habitualmente ≥15 % de la masa del VI); o (b) FEVI < 50 %; o (c) respuesta tensional anormal en el ejercicio; o (d) aneurisma apical del VI; o (e) mutación sarcomérica patogénica | **IIa · B** |
| ICD «puede considerarse» con riesgo **≥4 a <6 %** | **IIb · B** |
| ICD «puede considerarse» con riesgo **bajo (<4 %)** **y** (a) realce tardío significativo; o (b) FEVI < 50 %; o (c) aneurisma apical del VI | **IIb · B** |

Y en la **columna izquierda de la misma hoja**, dos cosas que la pantalla usa:
- el modelo es un puntaje de riesgo a 5 años basado en **siete factores**: edad, espesor de pared
  del VI, tamaño de la aurícula izquierda, gradiente del tracto de salida, taquicardia ventricular
  no sostenida, síncope inexplicado e historia familiar de muerte súbita;
- la calculadora **no está pensada** para atletas de élite, ni para personas con enfermedades
  metabólicas o infiltrativas, ni después de miectomía o alcoholización septal.

**Hoja 67, folio 4063** — las notas al pie de la misma tabla: la nota **c** remite al HCM
Risk-SCD y la **d** define la respuesta tensional anormal como no subir la presión sistólica al
menos 20 mmHg del reposo al pico, o una caída de más de 20 mmHg desde el pico.

### AHA/ACC 2024 — miocardiopatía hipertrófica

Ommen SR y cols., *Circulation* 2024;149:e1239-e1311.
`11_Miocardiopatias/ommen-et-al-2024-...-hypertrophic-cardiomyopathy-a-report.pdf`, 73 hojas.
**Regla de folio: folio = hoja + 1238**, comprobada en el pie impreso de las hojas **9**
(«June 4, 2024  e1247») y **29** («June 4, 2024  e1267»).

**Hoja 9, folio e1247 — definición clínica**, transcrita de la imagen: el diagnóstico en el
adulto se establece por imagen, habitualmente ecocardiografía 2D o resonancia, con un **espesor
máximo de pared al final de la diástole de ≥15 mm** en cualquier punto del ventrículo izquierdo,
en ausencia de otra causa de hipertrofia. Una **hipertrofia más limitada (13-14 mm)** puede ser
diagnóstica en familiares de un paciente con la enfermedad o junto con un test genético positivo
que identifique una variante patogénica, a menudo en un gen sarcomérico.

**Hoja 29, folio e1267 — sección 7.2, «Patient Selection for ICD Placement»**:

- **Recomendación 3 (COR 2a · B-NR)** — en adultos con **≥1 factor mayor** de riesgo de muerte
  súbita es razonable ofrecer un desfibrilador. Los **cinco** factores mayores:
  (a) muerte súbita atribuida definitiva o probablemente a la enfermedad en ≥1 familiar de primer
  grado o pariente cercano **de ≤50 años**; (b) hipertrofia masiva **≥30 mm** en cualquier
  segmento del VI; (c) ≥1 episodio reciente de síncope sospechado de ser arrítmico por la
  historia clínica; (d) **aneurisma apical del VI con escara transmural o realce tardío**;
  (e) disfunción sistólica del VI (**FE < 50 %**).
- **Recomendación 6 (COR 2b · B-NR)** — en adultos seleccionados **SIN factores mayores** tras la
  evaluación clínica, o cuando la decisión sigue siendo incierta, el desfibrilador **puede
  considerarse** en pacientes con **realce tardío extenso** por resonancia con contraste **o**
  **taquicardia ventricular no sostenida** en el monitoreo ambulatorio.
- La **respuesta tensional anormal al ejercicio NO aparece** en ninguna de las dos.
- Y en la columna izquierda de la misma hoja: el modelo de riesgo **no tiene en cuenta** la
  disfunción sistólica (FE < 50 %), el aneurisma apical, la isquemia inducida por ejercicio ni el
  realce tardío.

**Qué confirma esto, y qué deja parado.** Confirma lo que PANT-2 había leído y lo que la app
aplica: cinco factores mayores que coinciden uno por uno con `mchAHA`, y el realce tardío y la
TVNS como **árbitros** de la recomendación 6 y **no** como factores mayores. Deja **parados** dos
desajustes con la ESC 2022, que se reportan y no se tocan: la vía Clase IIa de la banda intermedia
con sus cinco modificadores, y los tres modificadores de la banda baja frente a los dos que la app
aplica. Están en `docs/PENDIENTES.md` → **P3-e**.

### Cambios de evidencia

| qué | antes | después | dónde |
|---|---|---|---|
| El realce tardío en MCH | «sí cuenta para la AHA y no para la ESC» | no es uno de los cinco factores mayores; interviene cuando no hay ninguno, y en la ESC modifica la banda baja | ⓘ `mch-msub` |
| La respuesta tensional anormal | «salió de la lista en esa edición» | no está entre los cinco factores mayores de la AHA/ACC (la historia de la edición **salió**) | ⓘ `mch-msub` |
| Umbral diagnóstico de espesor | «≥15 mm, o ≥13 mm con historia familiar» | ≥15 mm; 13-14 mm en familiares o con test genético positivo | ⓘ `mch-hvi` |
| Exclusiones del modelo europeo | sin fuente en pantalla | ESC 2022, hoja 66, folio 4062 | ⓘ `mch-ex` |
| Bandas del riesgo a 5 años | «<4 % bajo · 4 a 6 % intermedio (IIb) · ≥6 % alto (IIa)» en la pantalla | las mismas bandas en el ⓘ, con su hoja y su folio; las clases quedan fuera del texto de pantalla | ⓘ `mch-score` |
| Las siete variables del modelo | «cualquiera de las siete» sin nombrarlas | nombradas una por una | ⓘ `mch-score` |
| Tabla «Dónde no coinciden» de la tarjeta de criterios | rotulada «AHA/ACC 2020» | **«AHA/ACC 2024»**, cotejadas sus siete filas contra la hoja 29 | `critMCH` |

**Lo que NO se citó, y por qué.** El globo del corazón maestro (`cc-3d`) y el del esquema de
circulación no llevan **ninguna** cita: explican un dibujo, no respaldan una recomendación.

### Notas de trabajo

⚠️ **Buscar una guía por el nombre de su carpeta da falsos negativos.** La ESC 2022 del HCM
Risk-SCD está archivada en `24_Arritmias_y_sincope` y no en `11_Miocardiopatias`. El censo por
contenido sobre los 246 PDF tarda menos de dos minutos y es el que vale.

⚠️ **El censo de frases de pantalla no se puede hacer enmascarando comentarios con una expresión
regular.** Medido: enmascaraba el 74 % de `index.html` y se comía el control positivo. Está
escrito como regla en `CLAUDE.md`.

---

### La segunda mitad de PANT-3 (commits 6 a 10, 2026-11-03)

#### Miocardiopatía arritmogénica — te Riele y cols., *J Cardiovasc Magn Reson* 2014;**16**:50

**Tabla 1, «Revised 2010 Task Force Criteria for ARVC», HOJA 3 de 15.** Leída en imagen a
230 ppp. ⚠️ **Este artículo se pagina por NÚMERO DE ARTÍCULO y no por folio de revista**: su pie
impreso dice «te Riele et al. Journal of Cardiovascular Magnetic Resonance 2014, 16:50 — Page 3
of 15», así que **se cita por hoja con su pie**, como la tanda POP-C hizo con el manuscrito de
Devereux. Es una **revisión que reproduce** la tabla revisada de 2010: se cita el documento que
se leyó.

⚠️ **El original de 2010 (Marcus y cols.) NO está en la biblioteca**, censado **por contenido**
sobre los 246 PDF de las 29 carpetas, con **control positivo** (la misma búsqueda encuentra
«revised Ghent nosology» en un archivo).

Transcripción del criterio ecocardiográfico, literal:

> **Major — 2D Echo Criteria.** Regional RV akinesia, dyskinesia, or aneurysm **AND** 1 of the
> following measured at end diastole: PLAX RVOT ≥32 mm (PLAX/BSA ≥19 mm/m²), or PSAX RVOT ≥36 mm
> (PSAX/BSA ≥21 mm/m²), or Fractional area change ≤33%.
>
> **Minor — 2D Echo Criteria.** Regional RV akinesia or dyskinesia or dyssynchronous RV
> contraction **AND** 1 of the following measured at end diastole: PLAX RVOT ≥29 to <32 mm
> (PLAX/BSA ≥16 to <19 mm/m²), or PSAX RVOT ≥32 to <36 mm (PSAX/BSA ≥18 to <21 mm/m²), or
> Fractional area change >33% ≤40%.

**Coincide con lo que la app aplica**, umbral por umbral. Lo que la app NO aplica son los cortes
**indexados por superficie corporal**, y eso lo dice el ⓘ. Las otras cuatro diferencias de
redacción están en `docs/PENDIENTES.md` → **P3-l**.

⚠️ **Y el cuerpo de la misma hoja 3 contradice una frase de la app:** «ARVC evaluation should not
be solely based on any one test, in particular CMR», con la sensibilidad baja de la resonancia.
→ **P3-m**.

#### Tetralogía de Fallot reparada — ESC 2020 de cardiopatías congénitas del adulto, edición inglesa

**HOJA 51 = folio 613.** Regla **folio = hoja + 562**, comprobada en el **pie impreso** de esa
misma hoja («ESC Guidelines 613»). Leída en imagen a 200 y 230 ppp.

> **CMR is the method of choice for assessment of RV volume and function; PR; size, shape, and
> expansion of the PAs; infundibulum; the ascending aorta; the position of great vessels or
> conduits in relation to the sternum (resternotomy); and evaluation for residual shunt (Qp:Qs).**
>
> Longitudinal data are more important than single measurements to assist timing for
> reintervention. Normalization of RV size after reintervention becomes unlikely as soon as the
> end systolic index exceeds 80 mL/m² and the end diastolic volume index exceeds 160 mL/m², **but
> this cut-off for reintervention may not correlate with clinical benefit.**

⚠️ **Los dos números no son «los umbrales que definen la reintervención»**, que es como la
pantalla los presentaba: la guía los publica diciendo que **la normalización del tamaño del VD
tras la reintervención se vuelve improbable** al superarlos. El ⓘ lo dice con esas palabras.
**Ningún corte se movió.**

#### Obstrucción subaórtica — los DOS cortes, cada uno con su guía

Las **cuatro** hojas se volvieron a leer en imagen, que es lo que la orden pide, y las cuatro
coinciden con lo que ella anticipa.

| corte | qué gradiente | qué es | fuente | clase y nivel |
|---|---|---|---|---|
| **40 mmHg** | **medio** | criterio de **intervención** | ESC 2020, **hoja 41 = folio 603** | **I · C** |
| 50 → 40 | medio | la guía lo **bajó expresamente** | ESC 2020, **hoja 10 = folio 572** | — (tabla de revisadas) |
| **50 mmHg** | **pico** | corte **sugerido** de obstrucción severa | ACC/AHA 2025 (Gurvitz), **hoja 43 = folio e157** | **sin clase ni nivel** |
| 50 mmHg | pico | asociado a mayor probabilidad de insuficiencia aórtica | ACC/AHA 2025, **hoja 53 = folio e167** | — |

Regla de folio de la ACC/AHA 2025: **folio = hoja + 114**, comprobada en el pie impreso de las
hojas 43 y 53.

> **ESC 2020, hoja 41 — «Recommendations for intervention in subaortic stenosis».** In
> symptomatic patients (spontaneous or on exercise test) with a mean Doppler gradient ≥40 mmHg^c
> or severe AR, surgery is recommended. **Class I, Level C.**
>
> **ESC 2020, hoja 10.** Lower mean Doppler gradient threshold for LVOTO intervention from 50 to
> 40 mmHg.
>
> **ACC/AHA 2025, hoja 43** (capítulo del **defecto septal auriculoventricular**).
> Echocardiographic gradients of peak ≥50 mm Hg (subaortic stenosis) or mean ≥40 mm Hg (valvular
> aortic stenosis) have been suggested as cutoffs for severe LVOT obstruction.
>
> **ACC/AHA 2025, hoja 53.** No data identify an echocardiographic gradient threshold at which a
> patient develops symptoms, nor one at which symptoms would be relieved by surgical resection.
> … in adults, a peak gradient ≥50 mm Hg is associated with a higher probability of aortic
> regurgitation.

#### Estenosis supravalvular aórtica

⚠️ **La ESC 2020 NO publica un recuadro de recomendaciones propio para esta lesión**, censado
sobre las **84 hojas** del documento con **control positivo** —el de la subaórtica sí aparece, en
la hoja 41—. Lo que la aplicación aplica es el umbral **general** de obstrucción del tracto de
salida izquierdo que la guía bajó de 50 a 40 mmHg de gradiente **medio** (hoja 10, folio 572). El
ⓘ lo dice así y no le inventa a la guía una recomendación específica.

#### Tabla de cambios de evidencia — segunda mitad de PANT-3

| qué decía | dónde | qué dice ahora |
|---|---|---|
| la prosa de MCA (prevalencia, fenotipos, Task Force, resonancia) | pantalla | en los globos `mca-sec` y `mca-score`; la frase de la resonancia **sin cita** (→ P3-m) |
| «El Task Force exige …» con los umbrales | pantalla | en `mca-eco`, **una sola vez**, con hoja y pie impreso |
| los umbrales de MCA **dichos dos veces seguidos** | pantalla | **una sola vez**, en el globo |
| «Acá no hay campos de volumen, y es a propósito» | pantalla de Fallot | **retirada**: la sección tiene dos campos de volumen y la pantalla se contradecía |
| «la ESC 2020 dice que la RMC es el método de elección…» | pantalla de Fallot | en `tdf-vol`, con hoja 51 y folio 613 |
| «la ESC 2020 define severa … a cualquier nivel con medio ≥40 mmHg» | pantalla de la subaórtica | en `esub-grad`, con clase, nivel y folio |
| «ESC 2020, medio ≥40 mmHg a flujo normal» | pantalla de la supravalvular | en `easv-grad`, con la salvedad de que no hay recuadro propio |
| el 50 de la subaórtica, **sin rótulo** | código | rotulado **PICO** en el ⓘ, con sus dos folios y sin clase |
| «Taquicardia ventricular documentada» | rótulo del módulo | **«Parada cardíaca o TV documentada»** |
| — | tipo de TV | **valor nuevo** «Parada cardíaca recuperada», descrito en el papel sin guía ni conducta |
| «PAP media», «PAP diastólica», «PAPs», «PAPm», «PASP» | **25 rótulos de pantalla** | **PSAP**, **PmAP** y **PDAP** |

**Ningún corte, umbral, clase ni nivel se movió en toda la segunda mitad**, y el papel sólo
cambia por la descripción del valor nuevo del módulo de arritmia.

## La tanda Y3d — la orientación transgástrica, los criterios TEER y la VÁLVULA AÓRTICA BICÚSPIDE (2026-10-19)

### ⚠️ Lo que esta tanda VERIFICÓ, y las TRES fuentes que la biblioteca NO tiene

**Ninguna de las tres fuentes que la orden daba por existentes está en la biblioteca.** Censada
entera, carpeta por carpeta:

| fuente que la orden nombraba | está | consecuencia |
|---|---|---|
| **EVEREST II** (Eur Heart J 2010;31(11):1382-1389 · PMC2878966, Tabla 1) | **NO** | las filas de los criterios TEER **no llevan línea de fuente** |
| **Protocolo EXPAND** (NCT03502811) | **NO** | idem |
| Cualquier publicación con el **porcentaje de coartación** asociada a VAB | **NO** | el «hasta el 85 %» se **retiró sin reemplazarlo por otro número** |

**Los tres cortes TEER que esta tanda cablea son los que la app ya aplicaba**: el valor **no se
movió**, lo que cambió es **a qué campo** y **con qué operador** se aplica cada uno. Por eso no
hubo que verificar ningún número nuevo, y por eso tampoco se cita ninguno.

### ⚠️ El «hasta el 85 %» de la coartación estaba INVERTIDO, y por eso no se reemplazó

El recordatorio decía que hasta el 85 % de los portadores de válvula aórtica bicúspide tiene
coartación. **La afirmación está dada vuelta**: lo que la literatura publica es la prevalencia de
**VAB entre los coartados** —alta— y no la de coartación entre los portadores de VAB, que es
baja. Como **ninguna fuente de la biblioteca publica ese porcentaje en ninguno de los dos
sentidos**, el recordatorio quedó con la indicación clínica —«excluir coartación de aorta
asociada»— **y sin número**: un número que no se vio no se escribe.

### `aseEte2013` — la orientación de la vista TRANSGÁSTRICA BASAL · **VERIFICADA, Y NO COINCIDE**

**ASE/SCA 2013** — Hahn RT y col., *Guidelines for Performing a Comprehensive Transesophageal
Echocardiographic Examination*, **JASE 2013;26(9):921-964**.
Ruta: `14- ETE/PIIS0894731713005622.pdf`.
**Regla de folio = hoja del PDF + 920**, comprobada en el **número impreso** de las hojas 11
(931), 19 (939) y 21 (941).

**Folio 939, hoja 19, «TG Basal SAX View (Video 16)»**, literal:

> «This view demonstrates the typical SAX view or "fish mouth" appearance of the MV in the TG
> imaging plane with the **anterior leaflet on the left of the display and the posterior leaflet on
> the right**. The **medial commissure is in the near field, with the lateral commissure in the
> far field**.»

⚠️ **CENSADAS LAS OCHO GUÍAS DE ETE DE LA BIBLIOTECA, ES LA ÚNICA QUE DESCRIBE ESA ORIENTACIÓN.**
Las otras siete la nombran en una lista de vistas o para otra cosa (`ASE ETE .pdf`,
`Guidelines for the Use of Transesophageal Echocardiography.pdf`,
`Performing-a-Comprehensive-Multiplane-TEE-Exam.pdf`, `Spanish-TEE-Screening-2022_ES-LA.pdf`,
`TEE-Ped-CHD-2019_Spanish.pdf`, `TEE-Surgical-Decision-Making_June2020.pdf`,
`s13665-024-00351-2.pdf`).

⚠️ **NO COINCIDE CON EL DIBUJO DE LA DEMO, Y EL DIBUJO NO SE CAMBIÓ.** La guía describe valva
anterior a la **izquierda**, posterior a la **derecha**, comisura medial **arriba** y lateral
**abajo**: un giro de unos **90°**. La demo aprobada rota **180°**, lo que deja la anterior
**abajo**, la posterior **arriba**, AL a la derecha y PM a la izquierda.

> **ORIENTACIÓN DE LA VISTA TRANSGÁSTRICA: CRITERIO DE MAICOL.** La demo es la que él aprobó y la
> orden prohíbe expresamente cambiar el dibujo. Lo que esta tanda hace es **mostrar las letras de
> festón en las tres vistas**, que es una decisión de presentación; la orientación queda declarada
> acá y en `docs/PENDIENTES.md`.

### `consensoVabMx2024` — la orientación de los TRES SENOS en el eje corto · **VERIFICADA**

**Consenso internacional para la nomenclatura y clasificación de la válvula aórtica bicúspide
congénita y su aortopatía** — Michelena HI y col., **traducción al español del resumen**,
*Arch Cardiol Mex. 2024;94(2)*. Ruta:
`10_Material_de_apoyo/Consenso_MX_Valvula_Bicuspide_resumen.pdf`.
**Regla de folio = hoja del PDF + 218**, comprobada en el número impreso al tope de las hojas 1
(219), 7 (225), 10 (228) y 14 (232).

⚠️ **ES LA TRADUCCIÓN DEL RESUMEN Y EL ORIGINAL INGLÉS NO ESTÁ EN LA BIBLIOTECA.** Lo que se leyó
son los **nombres de los tres fenotipos**, el pie de la Figura 7 y la **orientación de las cúspides
en la imagen renderizada**, no un corte ni un operador. Se declara.

**Folio 228, hoja 10 — pie de la Figura 7**, literal:

> «Imágenes de ecocardiografía transtorácica diastólica y sistólica de eje corto paraesternal de
> los tres fenotipos de la válvula aórtica bicúspide (VAB) fusionada. … **A:** VAB de tres senos
> aórticos distinguibles con fusión de cúspide **derecha-izquierda**, con rafé (flecha) en
> diástole … **C:** … fusión **derecha-no coronaria** … **E:** … fusión **izquierda-no
> coronaria** … **R:** cúspide coronaria derecha; **L:** cúspide coronaria izquierda; **N:**
> cúspide no coronaria.»

De esa figura, **leída renderizando la hoja**, sale la orientación que el dibujo de la app usa:
**R arriba, L abajo-derecha, N abajo-izquierda**, con el rafe en la posición que le corresponde a
cada fusión. El folio **225** (hoja 7) es el que distingue la fusión **congénita** de la
**adquirida** por la altura de la pseudocomisura, y es lo que sostiene el rótulo de los tipos que
el dibujo **no** dibuja.

⚠️ **«SENOS ASIMÉTRICOS» NO ESTÁ DEFINIDO EN ESE DOCUMENTO** —ni en ningún otro de la
biblioteca—: lo que el consenso clasifica es el **número de senos distinguibles** y el **patrón de
fusión**, no su simetría. El dibujo lo representa como lo único que la app afirma —un seno más
amplio que los otros dos— y **no afirma cuál**, porque la app no lo pregunta.
`docs/PENDIENTES.md` → **Y3d-5**.

⚠️ **LA APP NO TIENE UN «VERDE DE CALCIFICACIÓN»**, censado: `ETE_COLORES` pinta la calcificación
en **GRIS** (`#6b7280`). El rafe calcificado del dibujo usa `--green` de la paleta global, que
**no es ese color** y no se le atribuye.

### Cambios de evidencia — tanda Y3d

| qué | antes | ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| Criterio TEER del **flail gap** | tenía campo y rótulo «Excl: ≥10mm», **ninguna fila** y nadie lo leía: 12 mm decía «APTO» | fila «Flail gap <10 mm», votando | **sin fuente en la biblioteca** — el corte es el que la app ya rotulaba | Y3d2 | 19/10/2026 |
| Criterio TEER de la **longitud de coaptación** | el corte «≤10 mm» del *gap* aplicado al campo de la **longitud** | «Longitud de coaptación **≥2 mm**» | idem | Y3d2 | 19/10/2026 |
| Criterio TEER del **ancho del flail** | la fila contradecía su propio rótulo | «Ancho del flail **<15 mm**» — **el único borde que se mueve** | idem | Y3d2 | 19/10/2026 |
| **Coartación** en la sección VAB | «hasta el 85 % de los portadores» | «excluir coartación de aorta asociada», **sin porcentaje** | **ninguna** — la afirmación estaba invertida y el número no se verificó | Y3d10 | 19/10/2026 |

**NINGÚN corte de `vabConclusion` se movió** y **ninguna fuente nueva sostiene un umbral**: la
Tabla 68 de la ESC 2024 sigue siendo la dueña de los cinco, verificada en la tanda anterior.

---


## La tanda Y3c — la tabla de ángulos de ETE, las tres vistas y las medidas TEER (2026-10-18)

### `eteCortesSEIC` — la tabla de festones por ángulo · **TRANSCRITA, SIN FOLIO**

**La transcribió Maicol** de la **Figura 1** del comentario de **Keituqwa Yáñez I.** (SEIC,
ecocardio.com) sobre **Abazid y col., JASE 2023**. ⚠️ **Ese comentario NO está en la biblioteca de
fuentes de este repo** —censados los 112 PDF por nombre y por texto: no hay ningún Abazid ni ningún
comentario de la SEIC—, así que la tabla se declara **sin folio** y **como transcripción**, no como
dato verificado al estándar de la casa.

Epígrafe transcrito: *0° = 4 cámaras: A3 y P1; 45° = transición, casi comisural: P1 y P3, con A2 en
el medio; 60° = bicomisural: P3(A2)P1; 90° = 2 cámaras: A1 y P3; 120° = eje largo: A2 y P2.*

La tabla que la app guarda sale del **mismo barrido geométrico que la demo aprobada** corre sobre
los valores que Maicol aprobó el 17/10/2026, y **los cinco coinciden con el epígrafe por sus dos
extremos** —lo verifica un assert de arranque, no un comentario—:

| ángulo | festones, de lateral a medial | extremos | epígrafe |
|---|---|---|---|
| 0°   | P1 · P2 · A2 · A3      | P1 / A3 | A3 y P1 ✓ |
| 45°  | P1 · P2 · A2 · A3 · P3 | P1 / P3 | P1 y P3, con A2 en el medio ✓ |
| 60°  | P1 · A2 · P3           | P1 / P3 | P3(A2)P1 ✓ |
| 90°  | A1 · A2 · P2 · P3      | A1 / P3 | A1 y P3 ✓ |
| 120° | P2 · A2                | P2 / A2 | A2 y P2 ✓ |

### ✅ LO QUE SÍ ESTÁ VERIFICADO EN EL ORIGINAL — `aseEteHahn2022`

**Hahn RT, Saric M, Faletra FF y col.** *Recommended Standards for the Performance of
Transesophageal Echocardiographic Screening for Structural Heart Intervention.* American Society of
Echocardiography. PDF en `14- ETE/ASE ETE .pdf`, 76 páginas. **Regla de folio: folio = página del
PDF**, comprobada en el pie impreso («28 · Hahn et al · Journal of the American Society of
Echocardiography»).

1. **La fila de 60° de la tabla.** **Tabla 4, folio 28**, «Imaging level: ME mitral commissural
   view 50–70»: *«Mitral commissural view images the anterior leaflet in the center (A2) and the
   posterior leaflet on either side (**P3 left/medial and P1 right/lateral**).»* → **P1 · A2 · P3**,
   con A2 en el medio. Coincide dígito por dígito con la fila que la app aplica.
2. **Las dos comisuras y la vista del cirujano.** **Folio 17**: *«The **LAA offers a clear landmark
   for the anterolateral commissure and the A1/P1 scallops**, whereas the coronary sinus is adjacent
   to the posteromedial commissure and the A3/P3 scallops.»* Y la **Tabla 4, folio 28**, describe la
   vista 3D en face **con la aórtica a las 12**. Eso es lo que sostiene que en el dibujo —aorta
   arriba, orejuela a la izquierda— **AL va a la izquierda y PM a la derecha**: confirma la
   corrección del Y3-1, que hasta hoy se apoyaba sólo en la ASE/SCA/STS 2020 (Nicoara, folio 695).
3. **Dónde se miden las medidas de TEER.** **Tabla 4, folio 30**, «Imaging level: ME mitral view
   120–140»: *«Degenerative MV leaflet measurements include **flail gap**, anterior leaflet length,
   and the C-sept distance»* y *«Measurements of tethered leaflets include **coaptation length and
   depth**.»* Respalda el PLANO de tres de los cuatro dibujos; **no** publica sus definiciones
   numéricas.

### ❌ LO QUE **NO** SE PUDO VERIFICAR, Y QUEDA DECLARADO

1. **La orientación de la vista ETT (eje corto paraesternal a nivel mitral) y de la
   TRANSGÁSTRICA basal.** Censada la biblioteca entera —las cuatro guías de ETE, la de
   cuantificación de cavidades (Lang 2015 y sus dos copias), la de regurgitación (Zoghbi 2017), las
   de prótesis y las de corazón derecho— buscando «parasternal short axis» a nivel mitral, «TG
   basal» y las dos comisuras por su nombre: **ninguna publica de qué lado quedan las comisuras en
   esas dos vistas**. Por eso la app las muestra igual pero **SIN letras de festón**, que es lo que
   la orden manda en ese caso.
2. **Las definiciones de EVEREST II (Eur Heart J 2010, Tabla 1) y del protocolo MitraClip EXPAND
   de Abbott.** **No están en la biblioteca**: censados los 112 PDF, «EVEREST» aparece **una sola
   vez** y es una cita bibliográfica dentro de Cruz-González 2022. Así que **flail gap**, **flail
   width**, **profundidad de coaptación** y **longitud de coaptación** quedan **sin línea de
   fuente** para su definición; los cuatro dibujos muestran lo que se mide sin atribuírselo a
   ninguna guía.
3. **Lo que sí está VISTO y define OTRA cosa:** **Cruz-González I y col.**, *Valvulopatía mitral y
   tricuspídea*, posicionamiento conjunto de la SEC (Rev Esp Cardiol), **Tabla 8, página 11 del
   PDF**, «Características anatómicas para seleccionar la idoneidad de cada dispositivo»: para
   reparación borde a borde da «Gap septolateral < 7 mm» (ideal), «7-8,5 mm» (posible), «> 8,5 mm»
   (desfavorable), «Flail o prolapso < 10 mm» (posible) y «longitud < 7 mm» (desfavorable). **Son
   otros cortes y otro criterio** que los que la app aplica, y **no se tocó ninguno**.

### Los cortes de TEER que la app aplica hoy — REPORTADOS, NO TOCADOS

| criterio | campo | lo que aplica `teerEstado` | la ayuda en pantalla |
|---|---|---|---|
| Velo anterior | `teer_lva` | `>= 20` mm | — |
| Velo posterior | `teer_lvp` | `>= 7` mm (advertencia, no veta) | — |
| «Gap de coaptación» | `teer_gap` | `<= 10` mm | **«Longitud coaptación · Req: >2mm»** |
| Área mitral | `teer_area_mitral` | `>= 4,0` cm² | — |
| Profundidad de coaptación | `teer_prof_flail` | `<= 10` mm | «Excl: >10mm» ✓ |
| Anchura de flail | `teer_ancho_flail` | `<= 15` mm | **«Excl: ≥15mm»** |
| Flail gap | `teer_flail_gap` | **nadie lo lee** | «Excl: ≥10mm» |

⚠️ **TRES DIVERGENCIAS, LAS TRES PREEXISTENTES Y NINGUNA TOCADA EN ESTA TANDA:**
- **`teer_flail_gap` no lo lee ningún veredicto** —censado el archivo entero—, así que el campo que
  **sí** es el flail gap no vota. El que vota contra `<= 10` es `teer_gap`, que la interfaz rotula
  «Longitud coaptación» con la ayuda «Req: >2mm», o sea **donde más es mejor**. El propio código ya
  lo declara como defecto preexistente de `calcTEER`.
- **La anchura de flail diverge en el valor exacto**: el código cumple con `<= 15` (o sea 15,0 está
  dentro) y la ayuda dice «Excl: ≥15mm» (o sea 15,0 excluye).
- **El criterio de profundidad coincide** (`<= 10` contra «Excl: >10mm»).

Los cortes son **contenido clínico** y moverlos es decisión de Maicol: `docs/PENDIENTES.md` →
**Y3c-6**.

## Reglas de folio — la trampa más cara del repo

El folio que se cita es **la página impresa de la revista**, no la del visor de PDF. Cada documento
tiene su propio offset y **dos de ellos están expresados en bases distintas**, que es exactamente
cómo se equivoca un folio sin que nada chille:

| Documento | Regla de folio | Comprobación |
|---|---|---|
| **ESC/EACTS 2025** (`ehaf194.pdf`, inglés) | folio = página **1-based** del PDF **+ 4634** | PDF 38 → 4672 · 39 → 4673 · 40 → 4674 · 41 → 4675 |
| **ACC/AHA 2020** (Otto) | folio = índice **0-based** del PDF **+ 72** | idx 55 → e127 (con e126 y e128 a los costados) |
| **ACC/AHA 2020**, misma cosa dicha al revés | folio = página **1-based + 71** | así lo escribe `IND_REFS` en `ahaProtM2020` |
| **ASE 2024 prótesis** (Zoghbi) | folio = página del PDF **+ 1** | — |
| **ASE 2023 Pandian** (reumática) | folio = página del PDF **+ 2** | PDF 6 → 8 · PDF 7 → 9 · PDF 10 → 12 |
| **ESC/EACTS 2025 traducción SEC** (español) | página impresa = página de PDF **− 1** | no sirve para citar: no tiene folios 4.6xx |

⚠️ **Las dos filas de la ACC/AHA son la MISMA regla** (`idx0 + 72` ≡ `pág1 + 71`). No son dos
offsets en conflicto; si en algún momento parecen contradecirse, es que se mezclaron las bases.

⚠️ **El `+ 2` de Pandian estuvo escrito como `+ 3`** en una versión anterior del registro y era
falso. Los folios citados abajo igual están bien, porque se leyeron **del pie impreso** y no de la
aritmética. Moraleja: el folio se verifica mirando el pie de la página, no sumando.

⚠️ **Citar siempre la ESC/EACTS 2025 inglesa (`ehaf194.pdf`).** La traducción de la SEC **omite
palabras**: se comió «appendage» en la nota ^b de la Tabla 8 y eso dio vuelta un hallazgo entero —el
reporte era falso y el panel tenía razón. **Una traducción no cierra un hallazgo de wording.**
Además, su **Material suplementario Tabla S3** —donde vive la definición de la «puntuación
ecocardiográfica > 8» y la de Cormier— **no está incluido** en el archivo en disco.

⚠️ **Los folios «p. 44» y «p. 52»** que aparecen en notas viejas del historial para las Tablas 6 y 8
de la ESC/EACTS 2025 son de **la traducción española**. Los folios de revista son **4674-4675** y
**4682**. No son el mismo número con otro offset: son otra edición.


### eteQuirurgica2020 — ASE/SCA/STS 2020, la orientación de la vista del cirujano

**Documento:** Nicoara A, Skubas N, Ad N, et al. *Guidelines for the Use of Transesophageal
Echocardiography to Assist with Surgical Decision-Making in the Operating Room: A Surgery-Based
Approach*. J Am Soc Echocardiogr 2020;33(6). Archivo:
`14- ETE/TEE-Surgical-Decision-Making_June2020.pdf`.

⚠️ **LA REGLA DE FOLIO DE ESTE DOCUMENTO ES «página del PDF + 691», NO «+ 1».** Comprobado en el
pie impreso de TRES páginas: PDF 1 → **692**, PDF 4 → **695**, PDF 5 → **696**. Con el «+1» la cita
habría apuntado al folio 5, que en esa revista es otro artículo.

⚠️ **EL TEXTO NO SALE CON `pdftotext`** —devuelve 0 bytes— y se leyó con `pymupdf`. Lo mismo pasa
con los otros tres PDF de la carpeta `14- ETE`.

**VERIFICADO, folio 695 (PDF página 4):** la válvula mitral se orienta con la válvula aórtica
arriba, en la posición de las 12, mirada desde la aurícula izquierda o desde el ventrículo
izquierdo; e incluir la aórtica, el tabique interauricular o la orejuela en el volumen 3D ayuda a
orientarse, porque **el tabique interauricular queda junto a la comisura MEDIAL y la orejuela
junto a la LATERAL**. Parafraseado; no se copia el literal.

**Qué sostiene:** la corrección de los rótulos AL y PM de la vista quirúrgica de la mitral
(tanda Y3-1, 2026-10-16). En ese dibujo la orejuela está a la izquierda y A1/P1 también, así que
ahí va **AL**; PM queda a la derecha, del lado de A3/P3. Hasta esa tanda decían lo contrario, en
las DOS copias —el SVG de pantalla y el canvas que viaja al PDF—.

**Lo que este documento NO dice, y por eso no se citó para otra cosa:** no publica ningún corte de
severidad, ningún score ni ninguna regla de integración que esta app aplique.

---

### Dos trampas al buscar dentro de un PDF
- **El guión de fin de línea da falsos negativos** — «contrain- dication» (ACC/AHA 2020, p. e114).
  Des-hifenar antes de comparar; este error casi hizo reportar como inventada una cita verdadera.
- **Hay tablas que son IMÁGENES** (Baumgartner 2009, Wilkins 1988): el texto extraído trae título y
  notas al pie y **ni un valor**. Renderizar la página — si no, parece que la tabla no existe.

---

## Los documentos, por clave de `IND_REFS`

### `esc2025vc` — ESC/EACTS 2025, valvulopatías
Praz F, et al. *Eur Heart J* 2025;46(44):4635-4736. doi:10.1093/eurheartj/ehaf194.
**Ruta en disco, verificada el 2026-10-11:**
`~/Desktop/EcoSmart_Biblioteca_Fuentes/04_Valvulopatias/2025 ESC:EACTS Guidelines for the management of valvular heart Disease. .pdf`
— 102 páginas, original inglés, **el que se cita**. ⚠️ **El nombre `ehaf194.pdf` que decía este
registro NO existe en disco**: `ehaf194` es el identificador del artículo (el DOI acaba en
`eurheartj/ehaf194`) y se seguía usando como si fuera el archivo. El nombre real lleva dos puntos
y un espacio antes de `.pdf`; en `bash` hay que entrecomillarlo. La traducción SEC está en el mismo
directorio como `Praz_2025_Valvulopatias.pdf` y **no se usa para citar**.
**Offset re-verificado contra el pie impreso** (no por aritmética): PDF 41 → 4675, PDF 48 → 4682.
**Folio = PDF 1-based + 4634.** Esta entrada la comparten seis secciones del panel, así que no lleva
páginas de lesión en el `full`: cada sección cita su propia tabla en su texto.

| Qué | Folio | Dato verificado |
|---|---|---|
| Tabla 4, recomendaciones revisadas, fila del TEER | 4647 | la fila que cambió de clase para el TEER |
| **Figura 4**, evaluación por imagen de la IAo (PDF 25) | **4659** | recuadro **«Criteria for severe AR»** — semicuantitativos: *«Vena contracta >6 mm»*, *«PHT <200 ms»*, *«Large central jet (≥65% of LVOT diameter)»*, *«Holodiastolic flow reversal in descending aorta (EDV ≥20 cm/s)»*; cuantitativos: *«EROA ≥30 mm2»*, *«RVol ≥60 mL/beat»*, *«RF >50% (echo)»*, *«RF >40% (CMR)»* |
| §11.2.2, parámetros adicionales de la IAo | 4663 | el único VTI de la sección aórtica es el cociente TSVI/válvula (índice adimensional) — es de la **estenosis**, no del flujo reverso |
| **Figura 10**, criterios ecocardiográficos de IM | **4672** | rama «Quantitative»: *«EROA ≥40 mm2 (or ≥30 mm2 if elliptical regurgitant orifice area)»* |
| **§9.2.2 «Evaluation»** | **4675** | en IM secundaria pueden aplicar cortes más bajos *«because of the potential elliptical regurgitant orifice and/or the low-flow state»*; menciona EROA ≥30 mm² y/o VolR ≥45 mL por impacto en desenlaces |
| Tabla 6 de Recomendaciones, IM primaria | 4674-4675 | recomendaciones de intervención en IM primaria |
| Figura 12, tipos de IM secundaria | 4676 | define el tipo con cuatro criterios unidos por **Y**, más criterios clínicos que la app no recoge |
| Tabla 7 | 4678 | — |
| Recommendation Table 7 | 4679 | — |
| Figura 14 | 4681 | — |
| **§10.2.1, enunciado de severidad de la EM** (PDF 46) | **4680** | *«An MVA of ≤1.5 cm2 in conjunction with clinical factors (symptoms, high risk of thromboembolism, or haemodynamic decompensation) is indicative of clinically severe MS»* — **la palabra de la guía es «clinically severe»**. En la misma columna, §10.2.3 escribe *«MVA <1.5 cm2»* con `<` y nombra la *«low-gradient severe MS»* (gradiente medio < 10 mmHg) |
| **§10.2.1**, el ETE en el candidato (PDF 46) | **4680** | *«Transoesophageal echocardiography should be systematically performed in PMC candidates to exclude LA thrombus»* |
| **Figura 14** y su **nota ^c** (PDF 47) | **4681** | título *«Management of clinically severe rheumatic mitral stenosis (mitral valve area ≤1.5 cm2)»*; la nota ^c lista las anatómicas [*«echocardiographic score >8, Cormier score 3 (calcification of MV of any extent as assessed by fluoroscopy), severe TR»*] y las clínicas (*«old age, history of commissurotomy, NYHA class IV, permanent AF, severe PH»*), y define *«Favourable = absence of unfavourable characteristics»* |
| **Recommendation Table 8** (PDF 48) | **4682** | las **seis** filas de intervención en la EM reumática y degenerativa, con su clase y su nivel — ver la tabla de abajo. Su nota ^c repite las características desfavorables como *«the presence of several of the following»* y remite a la Table S3 suplementaria |
| **§10.3.2**, la degenerativa (PDF 48) | **4682** | *«Degenerative MS is not amenable to PMC because commissural fusion is absent»*; y en el folio 4681-4682, que en el anciano con MAC *«surgery is technically challenging and high risk»*, con descalcificación extensa y parche *«in selected patients at experienced centres»* y mortalidad reportada *«<5%»* |
| Tabla 8 de contraindicaciones de la comisurotomía, con sus notas ^a y ^b | **4682** | las **siete** contraindicaciones; la nota ^b es la que la traducción mutiló |
| §14.4.2.1, PPM | 4698 | *«established definitions are lacking»* para el PPM mitral y tricuspídeo |
| **Recommendation Table 17**, disfunción de prótesis | **4700** | **no publica cortes ecocardiográficos** de severidad protésica: dice «significant valve dysfunction» y deja la cuantificación a la ASE |

⚠️ **SIGUE SIN HABER UNA TABLA DE SEVERIDAD DE ESTENOSIS MITRAL EN ESTE DOCUMENTO** (re-leído el
2026-10-11 para el panel de Evidencia). Lo que hay es un **enunciado** en prosa —folio 4680— y no
una tabla con bandas: *«An MVA of ≤1.5 cm2 in conjunction with clinical factors (symptoms, high
risk of thromboembolism, or haemodynamic decompensation) is indicative of clinically severe MS»*.
Del gradiente medio sólo dice que *«reflect its consequences and have prognostic value»* y, más
abajo en la misma columna, nombra la *«low-gradient severe MS (MVA <1.5 cm2, mean gradient
<10 mmHg)»* como un grupo difícil de tratar — **ninguna de las dos cosas es un corte**. Por eso el
cuadro «Categoría EM» de Válvulas cita **sólo ASE 2023** y el panel cita a la ESC para el ÁREA y a
la ASE 2023 para las dos bandas del gradiente.

⚠️ **Y EL DOCUMENTO SE CONTRADICE CONSIGO MISMO EN EL OPERADOR DEL ÁREA.** El enunciado del folio
4680 y el título de la Figura 14 (folio 4681) dicen **`≤ 1,5 cm²`**; el §10.2.3, en la MISMA
columna del folio 4680, escribe *«clinically severe rheumatic MS (MVA <1.5 cm2)»* con `<` estricto.
La app usa `<=`, que coincide con dos de los tres lugares y con la Tabla 1 de la ASE 2023. **Queda
declarado y NO corregido**: mover un operador es cambiar un corte.

⚠️ **Y OTRA VEZ EN «VARIAS», A UNA PÁGINA DE DISTANCIA.** La nota ^c de la **Recommendation
Table 8** (folio 4682) define las características desfavorables como *«the presence of **several**
of the following»*, sin número; la nota ^c de la **Figura 14** (folio 4681) dice *«**Favourable** =
absence of unfavourable characteristics for PMC»*, o sea CERO. Son dos definiciones distintas del
mismo concepto en el mismo documento. El panel no elige entre ellas: con «Una» publica las filas
que aplican en cada lectura.

⚠️ **EL «echocardiographic score >8» REMITE A MATERIAL QUE NO ESTÁ.** La nota ^c del folio 4682
escribe el corte y manda a *«Supplementary data online, Table S3»* para la definición de la escala,
y ese material **no está en el archivo de la biblioteca**. Consecuencia para el panel: el corte se
publica **«según la guía»** y **NO se atribuye a Wilkins ni a ninguna escala concreta**. Lo que sí
se verificó del artículo de Wilkins 1988 está en su propia entrada.

⚠️ **El «may apply» de §9.2.2 NO es un corte nuevo.** En la Figura 10 el corte sigue siendo
≥ 40 mm²; el ≥ 30 mm² **cuelga de que el orificio sea elíptico** (y/o bajo flujo). Dar el ≥ 30 mm²
pelado publicaría un corte incondicional que la guía no da.

⚠️ **El valve-in-valve mitral es la fila TRANSVENOSA.** La Table 17 tiene **dos** filas de ViV con
la misma clase y nivel (IIa · B) y sólo una es mitral: «transfemoral in the aortic position» **no**,
«transcatheter transvenous mitral or tricuspid» **sí**.

⚠️ **Dos filas concurrentes y ninguna domina.** Un sintomático con riesgo quirúrgico intermedio o
alto cumple reoperación **I · C** y ViV mitral **IIa · B**: la primera tiene mejor clase, la segunda
mejor nivel. La guía no dice cuál prevalece — **se publican las dos**.

#### Recommendation Table 8, folio 4682 — las seis filas con su clase y su nivel

Transcripción literal del original inglés, verificada el 2026-10-11. Las cinco primeras son de la
estenosis **reumática**; la sexta es la única de la **degenerativa**.

| # | Literal en inglés | Clase | Nivel |
|---|---|---|---|
| 1 | *«PMC is recommended in symptomatic patients in the absence of unfavourable characteristics for PMC.»* | **I** | **B** |
| 2 | *«PMC is recommended in any symptomatic patients with a contraindication or at high risk for surgery.»* | **I** | **C** |
| 3 | *«MV surgery is recommended in symptomatic patients who are not suitable for PMC.»* | **I** | **C** |
| 4 | *«PMC should be considered as initial treatment in symptomatic patients with suboptimal anatomy but no unfavourable clinical characteristics for PMC.»* | **IIa** | **C** |
| 5 | *«PMC should be considered in asymptomatic patients without unfavourable clinical and anatomical characteristics for PMC, and: • High thromboembolic risk (history of systemic embolism, dense spontaneous contrast in the LA, new-onset or paroxysmal AF), and/or • High risk of haemodynamic decompensation (SPAP >50 mmHg at rest, need for major NCS, pregnant or desire for pregnancy).»* | **IIa** | **C** |
| 6 | *«TMVI may be considered in symptomatic patients with extensive MAC and severe MV dysfunction at experienced Heart Valve Centres with expertise in complex MV surgery and transcatheter interventions.»* | **IIb** | **C** |

⚠️ **LA FILA 3 NO DEFINE «not suitable for PMC»** — es un juicio del Heart Team. El panel la deriva
de «características clínicas desfavorables» y **lo declara en la propia fila**: sin eso, una
derivación de la aplicación se leería como texto de la guía. No se deriva de la anatomía, porque la
fila 4 rutea la anatomía subóptima con clínica favorable a comisurotomía y no a cirugía.

#### Tabla 8, folio 4682 — las siete contraindicaciones, literales

*«MVA >1.5 cm2»* ^a · *«LA thrombus»* ^b · *«More than mild MR»* · *«Severe or bi-commissural
calcification»* · *«Absence of commissural fusion»* · *«Severe concomitant AV disease, or severe
combined tricuspid stenosis and regurgitation requiring surgery»* · *«Concomitant CAD requiring
bypass surgery»*.

Nota ^a: *«PMC may be considered in patients with MVA of >1.5 cm2 with symptoms that cannot be
explained by another cause and if the anatomy is favourable»*. Nota ^b: *«When the thrombus is
located in the LA appendage, PMC may be considered in patients with contraindications to surgery or
those without urgent need for intervention, in whom OAC can be safely given for 1–3 months,
provided repeat TOE confirms resolution of thrombus»*.

**Fe de erratas leída y CONFIRMADA** (`ehag625`, EHJ, 2026-08-06): **un solo cambio**, «NYHA class
II–V» → «II–IV» en la §9.2.4.2 (IM secundaria ventricular). **No toca la estenosis mitral ni
ninguna cifra que use el panel.** El PDF de la biblioteca **ya incluye la corrección**: medido el
2026-10-11, el folio 4677 dice «NYHA class II–IV» y la cadena «II–V» no aparece en el documento.
Una segunda errata en *Eur J Cardiothorac Surg* 2026;68(7):ezag193 (párrafo duplicado sobre
anticoagulación en el embarazo). **Ninguna toca un umbral.**

### `aseVr2017` — ASE 2017, regurgitación valvular nativa
Zoghbi WA, Adams D, Bonow RO, et al. *J Am Soc Echocardiogr* 2017;30(4):303-371.
doi:10.1016/j.echo.2017.01.007.
**Ruta CONFIRMADA (2026-10-07):** `~/Desktop/EcoSmart_Biblioteca_Fuentes/04_Valvulopatias/Zoghbi_2017_Regurgitacion_Valvular.pdf`
(69 páginas; decía «ruta probable» hasta que se abrió). **Folio = página del PDF + 302.**

- **Tabla 8** «Grading the severity of chronic MR by echocardiography», **p. 332** — IM severa:
  vena contracta **≥ 0,7 cm** (> 0,8 cm en biplano), AEOR por PISA 2D **≥ 0,40 cm²**, volumen
  regurgitante **≥ 60 ml**, fracción regurgitante **≥ 50 %**.
- ⚠️ **Los cortes están en cm² y cm, no en mm² y mm.** Transcribirlos sin convertir mueve el umbral
  dos órdenes de magnitud.

**Folio = página del PDF + 302** (PDF 9 → 311 · PDF 30 → 332 · PDF 38 → 340), leído del pie impreso.

| Qué | Folio | Dato verificado |
|---|---|---|
| **Definición general de fracción regurgitante** | **311** | *«RF is then derived as the RVol divided by the SV through the regurgitant valve. Thus, RVol = SV_RegValv − SV_CompValv; RF = RVol/SV_RegValv»* |
| **Tabla 14**, métodos de cuantificación de la IAo | **339** | *«SV method: RVol = SV_LVOT − SV_MV»* — en la IAo la válvula regurgitante es la aórtica y su SV se mide en el **TSVI** |
| Tabla de severidad de la **IAo**, cuatro columnas | 340 | VCW `<0.3` / `0.3-0.6` / `>0.6` cm · jet/TSVI `<25` / `25-45` / `46-64` / `≥65` % · RVol `<30` / `30-44` / `45-59` / `≥60` ml · RF `<30` / `30-39` / `40-49` / `≥50` % · EROA `<0.10` / `0.10-0.19` / `0.20-0.29` / `≥0.30` cm² |
| Figura 25, algoritmo de integración de la IAo | 344 | los cuatro grados, con «Specific Criteria for Severe AR» y «for Mild AR» |
| Método directo por CMR | 341 | *«RF (reverse volume/forward volume * 100%)»* — el denominador es el flujo anterógrado **total** |

⚠️ **De acá sale el hallazgo de la fracción regurgitante de la IAo** (`docs/PENDIENTES.md`): el
denominador de la app es `volR + vsv` y el de la fuente es `vsv` solo, porque en la IAo el volumen
sistólico del TSVI **ya contiene** el regurgitante. **Reportado, no corregido.**

⚠️ **Esta tabla tiene CUATRO columnas**, no tres: existe la banda intermedia que el `select`
`ia_sev_final` llama «Moderada-severa» y que `calcIA_ESC` nunca emite.

#### Tabla 8 — IM, «Grading the severity of chronic MR», folio 332 — RE-LEÍDA el 2026-10-13

Leída en texto completo para contestar UNA pregunta: **¿los cortes de EROA, Vol-R y FR son los
mismos para PISA y para continuidad?** La respuesta es **a medias**, y la mitad que no lo es
importa.

| Fila de la tabla, LITERAL | ¿Califica el método? | Leve | Moderada | Severa |
|---|---|---|---|---|
| `EROA, 2D PISA (cm2)` | **SÍ — dice «2D PISA»** | `<0.20` | `0.20-0.29` · `0.30-0.39` | `$0.40` (≥0,40) |
| `RVol (mL)` | **no** | `<30` | `30-44` · `45-59` | `$ 60` (≥60) |
| `RF (%)` | **no** | `< 30` | `30-39` · `40-49` | `$50` (≥50) |

- ⚠️ **El Vol-R y la FR no están calificados por método**, así que sus cortes valen para los dos
  caminos sin ninguna salvedad.
- ⚠️ **El de la EROA SÍ está calificado**: la fila dice textualmente «EROA, 2D PISA (cm²)». La guía
  **no publica una banda propia** para una EROA obtenida por el método volumétrico.
- **Folio 312** define la fórmula general, que es exactamente la que usa la continuidad de la app:
  *«EROA can be calculated using the VTI of the regurgitant jet (VTI_RegJet) recorded by CWD as
  EROA = RVol/VTI_RegJet»*, dentro del apartado **b. Quantitative volumetric method**. O sea: la
  guía da la FÓRMULA para las dos y la BANDA sólo para una.
- **Consecuencia, declarada en `docs/PENDIENTES.md`:** aplicar la banda de la EROA de PISA a la
  EROA por continuidad es **criterio EcoSmart**, no una lectura de este documento. Es el lado
  conservador —no mueve ningún número y usa la misma `IM_CORTES` que ya existía— y es lo que la
  decisión de Maicol del 2026-10-13 pide («usando para continuidad el EROA, el Vol-R y la FR por
  continuidad en lugar de los de PISA»).
- ⚠️ **La tabla tiene CUATRO columnas de cuantitativos**, no tres: la moderada se subdivide
  (`0.20-0.29` / `0.30-0.39`), y la nota ‡‡ lo dice —*«Quantitative parameters can help subclassify
  the moderate regurgitation group»*—. `calcIM_ESC` tiene **tres** bandas y funde las dos del medio.
  Pre-existente, no se tocó.
- La nota ††: *«Discrepancies among EROA, RF, and RVol may arise in the setting of low or high flow
  states»* — es la guía diciendo que los tres pueden discordar, que es lo que la fila
  `im-discordancia` publica.
- ⚠️ **La tabla NO publica una regla de recuento de votos.** El pie dice *«Bolded qualitative and
  semiquantitative signs are considered specific for their MR grade»* y la nota * pide un
  *«integrated approach that weighs the strength of each echocardiographic measurement»*. La
  aritmética de `_imIntegrar` (`severa >= 1` basta, `moderada >= 2`) y la regla del **peor de los
  dos métodos** son **criterio de la app**. Queda declarado, igual que ya está declarado para la
  Tabla 14 de la IT.

#### Tabla 14 — IT, «Grading the severity of chronic TR by echocardiography», folio 350

Leída en texto completo el **2026-10-07** (PDF pág. 48; pie impreso «350 Zoghbi et al» como
control). **La tabla está en cm y cm²** — transcribirla sin convertir mueve el umbral dos órdenes
de magnitud, igual que advierte la Tabla 8.

| Parámetro (fila de la tabla) | Leve | Moderada | Severa |
|---|---|---|---|
| **VCW (cm)** | `<0.3` | `0.3-0.69` | `$0.7` (≥0,7) |
| **EROA (cm²)** | `<0.20` | `0.20-0.39` | `$0.40` (≥0,40) |
| **RVol (2D PISA) (mL)** | `<30` | `30-44` | `$45` (≥45) |
| **CWD jet** (cualitativo) | Faint/partial/parabolic | Dense, parabolic or triangular | Dense, often triangular |
| PISA radius (cm) | `#0.5` (≤0,5) | `0.6-0.9` | `>0.9` |
| Color flow jet area (cm²) | no definido | no definido | `>10` |

En las unidades de la app: **VC `<3` / `3-6,9` / `≥7` mm · EROA `<20` / `20-39` / `≥40` mm² ·
Vol-R `<30` / `30-44` / `≥45` ml.**

- La nota `k` de la tabla dice *«There are little data to support further separation of these
  values»* sobre las bandas intermedias de EROA y RVol.
- *«a TR VCW >0.7 cm identifies severe TR and is a marker of worse prognosis»* (folio 350, texto).
- **Los signos en negrita de la tabla son «specific for their TR grade»** — la tabla NO publica una
  regla de recuento de votos. La aritmética de `calcIT_ESC` (`severa >= 1` basta, `moderada >= 2`)
  es **criterio de la app**, no de esta guía. Queda declarado.

⚠️ **De acá sale la divergencia de la vena contracta tricuspídea en 7,0 exacto**: la guía da
`≥0,7 cm` severa y `calcIT_ESC` aplicaba `<= 7` moderada. La EROA y el volumen regurgitante
**coinciden exactamente** con esta tabla.

### Las CINCO TARJETAS de los globos ⓘ de la mitral — fórmula y folio (verificadas 2026-10-14)

Las cinco se verificaron **en el PDF original**, que es la condición de parada de la tanda D1: si una
fórmula de la app difiriera de la guía, esa parte se dejaba sin hacer. **Ninguna difiere.**

| Tarjeta | Fórmula que la app aplica | Fuente verificada |
|---|---|---|
| **EROA por PISA** | `EROA = 2π·r²·V_aliasing ÷ Vmax del chorro` | ASE 2017 (Zoghbi), **folio 312**, literal: *«EROA = (6.28 × r² × Va)/PeakV_RegJet, where PeakV_RegJet is the peak velocity of the regurgitant jet by CWD»*. 6,28 = 2π |
| **Vol-R por PISA** | `Vol-R = EROA × VTI del chorro` | ASE 2017, **folio 312**: *«RVol = EROA × VTI_RegJet»* |
| **FR por PISA** | `FR = Vol-R ÷ (Vol-R + Vol eyectado TSVI)` | ASE 2017, **folio 311**: *«RVol = SV_RegValv − SV_CompValv; RF = RVol/SV_RegValv»*. En la IM la válvula regurgitante es la mitral, y su SV **es** `Vol-R + SV del TSVI`: el denominador de la app ES el de la guía |
| **EROA por continuidad** | `EROA = Vol-R ÷ VTI del chorro` | ASE 2017, **folio 312**, apartado *b. Quantitative volumetric method*: *«EROA = RVol/VTI_RegJet»* |
| **Vol-R por continuidad** | `Vol-R = Vol mitral/latido − Vol eyectado TSVI` | ASE 2017, **folio 311** (la misma definición general) |
| **FR por continuidad** | `FR = Vol-R ÷ Vol mitral/latido` | ASE 2017, **folio 311** |
| **Vol eyectado del TSVI** | `π·(Ø/20)² × VTI`, con el Ø en **mm** | EAE/ASE 2009 (Baumgartner), **folio 13**, §B.1.4 — es el **numerador** de la ecuación de continuidad de abajo |
| **AVm por THP** | `AVm = 220 ÷ THP` | EAE/ASE 2009, **folio 12**, §B.1.3: *«MVA is derived using the empirical formula: MVA ≈ 220/T½»*. También en la Tabla 8, p. 17 |
| **AVm por continuidad** | `AVm = Vol eyectado TSVI ÷ VTI mitral (CW)` | EAE/ASE 2009, **folio 13**, §B.1.4 |

⚠️ **LA ECUACIÓN DE CONTINUIDAD MITRAL SE LEYÓ RENDERIZANDO, y hay que decirlo.** El texto extraído
de ese PDF devuelve `'MVA \x02 \x05\x01' / 'D2' / '4\x02\x01' / 'VTIAortic' / 'VTImitral\x02'`, o
sea los glifos partidos y sin el símbolo. Renderizada a 700 dpi dice, literal:

> **MVA = π (D²/4) (VTI_Aortic / VTI_mitral)** — *«where D is the diameter of the LVOT (in cm) and
> VTI is in cm»*

**La app usa `π·(d/20)²·vti` con el diámetro en MILÍMETROS, que es exactamente `(π/4)·(d/10)²`:
COINCIDE con la guía, π/4 y conversión de mm a cm incluidas.** Es lo que la orden pedía verificar
antes de escribir la tarjeta del volumen eyectado, y es por lo que esa parte **no** se detuvo.

⚠️ **TRES SALVEDADES QUE LAS TARJETAS PUBLICAN, las tres literales de la fuente.**

- **PISA:** ASE 2017, folio 312 — *«since the PISA calculation provides an instantaneous peak flow
  rate, the EROA calculated by this approach may not be [representative]»*; la tarjeta lo dice en
  palabras propias: con un chorro que no ocupa toda la sístole la EROA sale sobreestimada.
- **THP:** EAE/ASE 2009, **p. 13** — *«the use of T1/2 in degenerative calcific MS may be unreliable
  and should be avoided»*. ⚠️ **Es más fuerte que «puede no ser confiable»: dice que DEBE EVITARSE**,
  y así va en la tarjeta, sin suavizar.
- **Continuidad mitral:** EAE/ASE 2009, **folio 14, §B.1.4** — *«The continuity equation cannot be
  used in cases of atrial fibrillation or associated significant MR or AR»*.
  **Folio comprobado en el pie impreso** de la página («14 · Baumgartner et al»), que es la regla
  de folio de este documento: folio = página del PDF, sin offset.
  ⚠️ **LA APP RETIRA EL VOTO CON IM O IAo SIGNIFICATIVA Y *NO* CON FIBRILACIÓN AURICULAR**
  (`emContMotivoNoVota` mira `im_grado` e `ia_grado` y nada más). **Sigue siendo así y es una
  decisión**: el 15/10/2026 (W1-7) entró **sólo un AVISO** de pantalla —`EM_CONT_FA_TXT`, en
  `#em-cont-fa-aviso`, ámbar, que sale cuando el ritmo efectivo es fibrilación auricular **y** hay
  un AVm por continuidad calculado— y el voto, el grado y las cuatro superficies firmadas quedaron
  **sin tocar**, medido. Cambiar cuándo vota un método es contenido clínico. El aviso publica la
  salvedad **de la guía**, que es lo que el médico necesita saber para leer el número; no afirma que
  la app la aplique. `docs/PENDIENTES.md` → **D1-4 y W1-7, los dos CERRADOS** en lo que la orden
  autorizaba, con el voto declarado como pendiente clínico.
  ⚠️ **LA ESC/EACTS 2025 NO LO CONTRADICE, y está censado el PDF completo.** Sus **tres** menciones
  de la ecuación de continuidad hablan de **flujo transmitral aumentado por IM** —Tabla 9, pág. 55:
  *«Continuity equation unreliable (increased transmitral flow)»*— y de flujos desiguales en
  valvulopatía múltiple (pág. 54); **ninguna nombra la fibrilación auricular** para el área mitral.
  O sea que la guía más nueva no deroga la salvedad: simplemente no la repite.

⚠️ **LA BANDA DE LA EROA POR CONTINUIDAD SIGUE SIENDO CRITERIO ECOSMART**, y la tarjeta lo dice: la
fila de la Tabla 8 está calificada «EROA, 2D PISA (cm²)» y la guía **no publica una banda propia**
para la EROA obtenida por el método volumétrico. Ya estaba declarado desde el 2026-10-13; lo nuevo es
que ahora se lee desde la app.

**Ninguna tarjeta copia una guía literalmente**: las nueve fórmulas son notación y los textos son
palabras propias.


### Las ONCE TARJETAS de los globos ⓘ de la tanda D2 — fórmula y folio (verificadas 2026-10-14)

Cuatro nuevas y siete reescritas. **Ninguna fórmula de la app difiere de su guía**, que es la
condición de parada de esta tanda. El mapa de la zona es `docs/mapa/valvulas-ia-it-pantalla.md`.

#### Las CUATRO nuevas

| Tarjeta | Fórmula que la app aplica | Fuente verificada |
|---|---|---|
| **IAo — EROA por PISA** | `EROA = 2π·r²·V_aliasing ÷ Vmax del chorro` | ASE 2017 (Zoghbi), **folio 312** — la misma fórmula general de PISA ya registrada arriba |
| **IAo — Vol-R** | `Vol-R = EROA × VTI del chorro` | ASE 2017, **folio 312**: *«RVol = EROA × VTI_RegJet»* |
| **IAo — FR** | `FR = Vol-R ÷ Vol eyectado del TSVI` | ASE 2017, **folio 311** (*«RF = RVol/SV_RegValv»*) + **Tabla 14, folio 339**, que da el método de la IAo: *«SV method: RVol = SV_LVOT − SV_MV»*. En la aórtica la válvula regurgitante **es** la aórtica y su SV se mide en el TSVI, así que el denominador es `vsv` SOLO y no `volR + vsv` como en la mitral |
| **IT — EROA y Vol-R** | las mismas dos de arriba, con la Vmax y el VTI de la IT | ASE 2017, **folio 312**; los cortes, **Tabla 14, folio 350** |
| **EAo — AVA por continuidad** | `AVA = π·(Ø/2)² × VTI_TSVI ÷ VTI_Ao`, con el Ø en cm | EAE/ASE 2009 (Baumgartner), **folio 6** y **folio 7** — ver abajo |
| **ET — AVT por continuidad** | `AVT = π·(Ø_TSVD/20)² × VTI_TSVD ÷ VTI_entrada` | EAE/ASE 2009, **Tabla 10 y su texto, folio 19** — ya registrada en «Estenosis TRICUSPÍDEA» más abajo |

⚠️ **LA FRACCIÓN REGURGITANTE DE LA IT NO EXISTE, NI EN LA APP NI EN SU TABLA.** `calcIT_ESC`
produce `eroa` y `volR` y nada más, e `itRefPintar` publica tres filas: vena contracta, EROA y
Vol-R. Y la **Tabla 14 del folio 350 no tiene fila de RF**: sus parámetros son VCW, EROA, RVol,
densidad del chorro por CW, radio PISA y área del jet color (ver su transcripción completa más
arriba). Por eso la columna 3 de esa lesión tiene DOS casillas y la tarjeta publica DOS fórmulas.
`docs/PENDIENTES.md` → **D2-1**.

#### La ecuación de continuidad AÓRTICA — leída RENDERIZANDO (2026-10-14)

El texto extraído de ese PDF pierde los operadores (`AVA  VTIAV  CSALVOT  VTILVOT`), así que la
página se renderizó. **Folio = página del PDF, sin offset**, comprobado en el pie impreso de la
página 7: «Baumgartner et al · 7 · Volume 22 Number 1».

> **Folio 6** — *«SV_AV = SV_LVOT»*, y de ahí **`AVA × VTI_AV = CSA_LVOT × VTI_LVOT`**, con el
> pie *«Solving for AVA yields the continuity equation»* y el cociente
> **`AVA = (CSA_LVOT × VTI_LVOT) / VTI_AV`**.
>
> **Folio 7** — **`CSA_LVOT = π (D/2)²`**, *«where D is diameter»*, y las tres mediciones que la
> ecuación exige: velocidad del chorro por CW, diámetro del TSVI y velocidad del TSVI por pulsado.

**La app coincide:** `_avaContinuidad(dMm, vtiTsvi, vtiAo)` hace `π·(d/20)² · t / a`, y `d/20` es
`(d/10)/2`, o sea el radio en cm del diámetro en mm. **No se movió ninguna operación.**

#### Las SIETE reescritas — ningún corte se movió

Sus textos largos vivían en el `title` de cada fila y se verificaron **contra la constante que la
app aplica**, no contra el recuerdo:

| Tarjeta | Cortes del texto | Constante de la app | Fuente |
|---|---|---|---|
| `im-vc` | 3 y 7 mm | `IM_CORTES.vc` | ASE 2017, Tabla 8, folio 332 |
| `im-jet-ai` | 20 y 40 % nativa · 20 y 50 % prótesis | `IM_CORTES.jet_nat` / `jet_prot` | ASE 2017 folio 332 · ASE 2024 Tabla 13 pág. 30 |
| `im-onda-e` | 120 cm/s | `UMBRAL_ONDA_E_APOYO_IM` | ASE 2017, Tabla 8, folio 332 |
| `im-vti-ratio` | 1,4 nativa · 2,5 prótesis | los dos umbrales de `calcIM_ESC` | ASE 2023 folio 12 · ESC/EACTS 2025 Figura 10 folio 4672 · ASE 2024 Tabla 12 pág. 28 |
| `prot-eoa` | 1,0 cm² | `VM_PROT_EOA_OBSTR_MAX` | ASE 2024, Tabla 11, pág. 27 |
| `prot-dvi` | 2,2 y 2,5 | `VM_PROT_DVI_NORMAL_MAX` / `_SIGNIF_MIN` | ASE 2024, Tabla 11, pág. 27 |
| `prot-ppm` | 1,2 / 0,90 y 1,0 / 0,75 cm²/m² | `VM_PROT_PPM_CORTES` | ASE 2024, Tabla 7, pág. 20 |

Las cuatro entradas de prótesis están transcritas en `docs/fuentes/FUENTES-protesis.md`.

⚠️ **LO QUE LA TARJETA NO REPITE NO SE PERDIÓ:** bajó a la pestaña «Referencia clínica» de la app,
en los bloques «Salvedades de los parámetros de apoyo» y «Prótesis mitral — ASE 2024». El detalle
del EOA, el DVI y el PPM mitrales **no estaba en ninguna otra superficie** antes de esta tanda.


### `ahaVc2020` — ACC/AHA 2020, valvulopatías (válvula nativa)
Otto CM, Nishimura RA, Bonow RO, et al. *Circulation* 2021;143:e72-e227.
doi:10.1161/CIR.0000000000000923.
**Ruta:** `~/Desktop/AHA 2020 Valvulopatias.pdf` (⚠️ podría ser un **extracto parcial**, no la guía
completa — **no verificado**, no se abrió en este pase).
**Folio = idx 0-based + 72 ≡ pág 1-based + 71.**

| Qué | Folio | Dato verificado |
|---|---|---|
| Tabla 17, «Stages of Chronic Primary MR» | e121 | estadios de la IM primaria crónica |
| Recomendaciones de intervención en IM primaria | e124 | — |
| **§7.3.1** | **e127** | *«the recommended definition of severe secondary MR is now the same as for primary MR (ERO ≥0.4 cm2 and regurgitant volume ≥60 mL)»* |
| IM secundaria | e129 | — |
| Tabla 16, «Stages of MS» | e113 | estadios de la estenosis mitral; **excluyó el gradiente medio** como criterio de severidad |
| Recomendaciones de EM reumática | e116 | — |
| «contrain-dication to PMBC» | e114 | la que da falso negativo por el guión de fin de línea |

⚠️ **No tiene criterio indexado ni esquema de «tres de cuatro» en la mitral**, lo que deja al
≥ 20 mm/m² de la app **sin corroboración de una segunda guía**.

### Prótesis valvular → `docs/fuentes/FUENTES-protesis.md`

Las claves `ahaProtM2020`, `aseProtM2024` y `aseProtAo` viven en ese archivo: son claves separadas de
sus hermanas nativas a propósito, y los cortes protésicos **no son los de válvula nativa**.


### `eaeAseEst2009` — EAE/ASE 2009, estenosis valvular (Baumgartner)
Baumgartner H, Hung J, Bermejo J, et al. *J Am Soc Echocardiogr* 2009;22(1):1-23.
**Ruta en disco, ENCONTRADA el 2026-10-11:**
`~/Desktop/EcoSmart_Biblioteca_Fuentes/04_Valvulopatias/2009_Echo-Assessment-of-Valve-Stenosis_note_added.pdf`
— 23 páginas. **Folio = página del PDF, sin offset**, verificado contra el pie impreso: la p. 12
dice «12 Baumgartner et al» y la p. 17 dice «Baumgartner et al 17». Este registro decía «NO está en
la biblioteca — ruta no registrada» y era falso: estaba, con otro nombre.

- **p. 13** — *«Hence, the use of T1/2 in degenerative calcific MS may be unreliable and should be
  avoided»*. ⚠️ **Es más fuerte que «puede no ser confiable»: dice que DEBE EVITARSE**, y así va en
  el bloque 3 del panel (orden de Maicol: sin suavizar).
- **p. 12** — *«In the particular case of degenerative MS, planimetry is difficult and mostly not
  reliable because of the orifice geometry and calcification present»*. O sea que en la
  degenerativa calcificada las DOS fuentes de área habituales están limitadas, cada una por su
  motivo. El THP se acorta por la disfunción diastólica del anciano (misma p. 13); la planimetría,
  por la geometría del orificio.
- **Tabla 9** «Recommendations for classification of mitral stenosis severity», **p. 17** — área
  valvular **> 1,5 cm² leve · 1,0-1,5 cm² moderada · < 1,0 cm² SEVERA**; gradiente medio
  < 5 / 5-10 / > 10 mmHg y presión pulmonar < 30 / 30-50 / > 50 mmHg, los dos como **signos de
  apoyo**: *«cannot be considered as surrogate markers of the severity of MS»* (**p. 16**).
- **Tabla 8, p. 17** — el área por tiempo de hemipresión es **220/T½**; la constante se discute en
  la **p. 13**.
- **No define «estenosis mitral muy severa»**: cero apariciones en el documento.
- ⚠️ **Es la única fuente primaria verificada que gradúa la EM en leve / moderada / severa**, y
  **discrepa** con las otras dos en el corte central: severa es **< 1,0 cm²** acá y **≤ 1,5 cm²** en
  Pandian y la ACC/AHA. La sección lo dice **con las dos citas**, que es la regla.
- Fe de erratas JASE 2023;36(4):445 — su Tabla 8 debía decir «directly proportional to MVA».
  **No mueve cifras.**
- ⚠️ **Sus tablas son imágenes dentro del PDF.** Renderizar la página; el texto extraído no trae
  los valores.

### Estenosis AÓRTICA — los cortes por variable y por grado (verificados 2026-10-13)

**Prioridad aplicada** (la que fijó la orden): ESC/EACTS 2025 → ESC/EACTS 2021 → guía ASE/EACVI de
estenosis valvular → ACC/AHA. ⚠️ **La ESC/EACTS 2021 NO está en la biblioteca** (cero entradas
verificadas, ver la sección de más abajo), así que la segunda fuente real es la **EAE/ASE 2009**.

#### ESC/EACTS 2025 — folio 4663, §8.2.1 y §8.2.2 (PDF 29)

**Folio verificado en el pie impreso**, no por aritmética: la página termina en «4663».
Publica **sólo el grado SEVERO**, literal:

> *«High-gradient AS [mean gradient ≥40 mmHg, V max ≥4.0 m/s, AVA ≤1 cm² (or ≤0.6 cm²/m²)] is
> considered severe irrespective of LV function and flow conditions.»*

Y para el índice adimensional, en §8.2.2:

> *«The ratio of the LVOT to the AV Doppler jet velocity time integral (VTI, dimensionless index or
> velocity ratio) does not require calculation of LVOT area and may assist evaluation when other
> parameters are equivocal (<0.25 suggests that severe AS is highly likely).»*

⚠️ **NO publica banda de leve ni de moderada para ninguna variable.** Habla de «Non-severe AS» y de
«moderate stenosis» sin darles cortes. Por eso los dos grados inferiores salen de la 2009.
⚠️ **La planimetría por TC o RM tiene un corte PROPIO y distinto: 1,2 cm²** (nota ^f de la Figura 6,
folio 4664). No es el de la planimetría ecocardiográfica y **no se aplicó**.

#### EAE/ASE 2009 (Baumgartner) — **Tabla 3, p. 10**, «Recommendations for classification of AS severity»

**Folio = página del PDF, sin offset**, verificado en el pie impreso («10 Baumgartner et al»).
⚠️ **La tabla es una IMAGEN dentro del PDF**: el texto extraído trae el título y las notas al pie y
**ni un valor**. Se leyó **renderizando la página a 230 dpi**.

| Parámetro | Aortic sclerosis | Mild | Moderate | Severe |
|---|---|---|---|---|
| Aortic jet velocity (m/s) | ≤2.5 | 2.6–2.9 | 3.0–4.0 | >4.0 |
| Mean gradient (mmHg) | — | <20 (<30ᵃ) | 20–40ᵇ (30–50ᵃ) | >40ᵇ (>50ᵃ) |
| AVA (cm²) | — | >1.5 | 1.0–1.5 | <1.0 |
| Indexed AVA (cm²/m²) | — | >0.85 | 0.60–0.85 | <0.6 |
| Velocity ratio | — | >0.50 | 0.25–0.50 | <0.25 |

`ᵃ`ESC Guidelines · `ᵇ`AHA/ACC Guidelines.

⚠️ **EL GRADIENTE MEDIO TRAE DOS JUEGOS Y HAY QUE ELEGIR.** La columna sin superíndice es la de
**AHA/ACC** y la del paréntesis con `ᵃ` es la de la **ESC de 2009**. Se usa la de **AHA/ACC**, porque
su corte severo —40— es el que la **ESC/EACTS 2025 publica hoy**; tomar la columna ESC de 2009
pondría el corte severo en 50 y contradiría a la guía vigente, que es la primera de la prioridad.

⚠️ **«Velocity ratio» ES el DVI** de la app («DVI (ratio TSVI/Ao)»): el cociente de los dos VTI. La
misma p. 10 lo llama *«the dimensionless velocity ratio»* en el texto de la columna derecha.

#### Lo que la app aplica, variable por variable y grado por grado

| Variable | Sin / se abstiene | Leve | Moderada | Severa | Fuente del corte |
|---|---|---|---|---|---|
| **Vmax** | `<2,6` → `'sin'` | `2,6` a `<3,0` | `3,0` a `<4,0` | **`≥4,0`** | 2009 p.10 · severa ESC 2025 f.4663 |
| **G. medio** | `<20` → **se abstiene** | — | `20` a `<40` | **`≥40`** | 2009 p.10 (AHA/ACC) · severa ESC 2025 f.4663 |
| **AVA continuidad** | `≥1,5` → `'sin'` | — | `>1,0` y `<1,5` | **`≤1,0`** | ESC 2025 f.4663 · 2009 p.10 |
| **AVA planimetría** | `≥1,5` → **se abstiene** | — | `>1,0` y `<1,5` | **`≤1,0`** | ídem (los mismos predicados) |
| **AVA indexada** | `>0,85` → **se abstiene** | — | `>0,6` y `≤0,85` | **`≤0,6`** | 2009 p.10 · severa ESC 2025 f.4663 |
| **DVI** | `>0,50` → **se abstiene** | — | `0,25` a `0,50` | **`<0,25`** | ESC 2025 f.4663 · 2009 p.10 |

⚠️ **RE-VERIFICADO EL 2026-10-15 (tanda F, bloque F2), ANTES DE PUBLICAR EL GRADO DEL AVA
INDEXADA EN LA PANTALLA DE VÁLVULAS.** Lo que esa tanda hace es MOSTRAR el grado con el que el
criterio ya votaba desde el 2026-10-13: no mueve ningún corte ni ningún operador. Los dos números
que publica la fila salen de `EA_AVAI_SEV_MAX = 0.6` (`≤`, severa) y `EA_AVAI_MOD_MAX = 0.85`
(`≤`, moderada), que son exactamente los de la fila de arriba. **No hizo falta reabrir ningún
PDF**: el corte severo ya estaba verificado en la ESC/EACTS 2025, folio **4663**, con el folio
comprobado en el pie impreso, y el de moderada en la Tabla 3 de la EAE/ASE 2009, p. 10. Lo que sí
se midió por sus **tres tramos y su borde exacto** —0,55 · **0,60** · 0,61 · 0,93— es que la
pantalla publica el mismo grado que el voto.

⚠️ **NINGUNA VARIABLE SALVO LA Vmax VOTA «LEVE», Y NO ES UN OLVIDO.** La banda «Mild» de las otras
cinco **no tiene cota inferior que la separe de lo NORMAL**: un gradiente de 3 mmHg, un DVI de 0,9,
un área de 3,5 cm² y un AVA indexada de 1,8 son los de un corazón sano y caen todos en esa columna.
La propia p. 10 dice, en el texto de al lado: *«A normal AVA in adults is ∼3.0–4.0 cm²»*. Votar
'leve' ahí pondría «EAo leve.» en el informe firmado de todo paciente al que se le mida el área.
**La Vmax es la única con techo de normalidad publicado** —la columna «Aortic sclerosis», `≤2,5`—
y por eso es la única que puede votar esa banda. Las otras cinco devuelven `null`, que es «este
criterio no se pronuncia». Declarado en `docs/PENDIENTES.md`.

⚠️ **LA GUÍA NO APLICA LOS MISMOS CORTES A LAS TRES FORMAS DE MEDIR EL AVA**, y la orden pedía
verificarlo. La Tabla 3 escribe «AVA (cm²)» sin calificar el método, pero el **§B.2.3 de la p. 8**
dice que la planimetría mide el área **anatómica** y cierra con: *«as stated previously, effective,
rather than anatomic, orifice area is the primary predictor of outcome»*; y la presenta como *«an
acceptable alternative when Doppler estimation of flow velocities is unreliable»* — o sea una
alternativa, no un votante paralelo. **Se aplican los de la Tabla 3 porque son los únicos publicados
para planimetría ecocardiográfica**, y como el área anatómica es sistemáticamente mayor que la
efectiva, con esos cortes la planimetría tiende a SUBESTIMAR la severidad, que es la dirección
conservadora para una variable que sólo puede agravar.

⚠️ **EL `'sin'` DEL AVA POR CONTINUIDAD NO SE COPIÓ A LA PLANIMETRÍA.** El AVA por continuidad es el
único de los seis criterios que **afirma ausencia** de estenosis (`≥1,5` → `'sin'`); es su
comportamiento vigente y el médico lo confirma en su reporte. Un área **anatómica** de 2,0 cm² no
puede afirmar lo mismo, por lo que acaba de decirse.

#### Estenosis TRICUSPÍDEA — **Tabla 10, p. 19** de la misma guía

**Folio verificado en el pie impreso** («Baumgartner et al 19»). Tabla también **leída de la imagen**.

> **Specific findings** — Mean pressure gradient **≥5 mmHg** · Inflow time-velocity integral
> **>60 cm** · T½ **≥190 ms** · Valve area by continuity equation ᵃ **≤1 cm²**
> **Supportive findings** — Enlarged right atrium ≥moderate · Dilated inferior vena cava

Nota `ᵃ`: *«Stroke volume derived from left **or** right ventricular outflow. In the presence of more
than mild TR, the derived valve area will be underestimated. Nevertheless, a value ≤1 cm² implies a
significant haemodynamic burden imposed by the combined lesion.»*

Y el texto de la misma página: *«the continuity equation should provide a robust method for
determining the effective valve area as **SV divided by the tricuspid inflow VTI as recorded with
CWD**»*.

**La fórmula de la app es exactamente ésa** y **no se tocó**: `π · (Ø_TSVD/20)² · VTI_TSVD /
VTI_entrada`, con el diámetro en **mm** (el `/20` pasa a cm y saca el radio en un paso) y los dos VTI
en **cm**. Verificada por recálculo a mano de tres casos, que coincide dígito por dígito con la app.

✅ **EL CRITERIO «Inflow time-velocity integral >60 cm» VOTA DESDE EL 2026-10-13** (decisión de
Maicol: «si está en la guía, vota»). Hasta ese día el campo existía (`et_vti_diast`) y se usaba
sólo como denominador del área; era el punto **A-5** de `docs/PENDIENTES.md`, que queda cerrado.

**La EAE/ASE 2009 escribe `>` ESTRICTO**, y eso se leyó de la IMAGEN de la tabla —es un bitmap
dentro del PDF y el texto extraído se come los glifos `≥`/`≤`, que es la trampa que este archivo ya
documenta para Baumgartner 2009 y Wilkins 1988—, con el folio comprobado en el **pie impreso** de la
página («Baumgartner et al 19»). Los cuatro renglones, tal como están impresos:

| hallazgo específico | corte impreso |
|---|---|
| Mean pressure gradient | **≥5 mmHg** |
| Inflow time-velocity integral | **>60 cm** |
| T½ | **≥190 ms** |
| Valve area by continuity equation ᵃ | **≤1 cm²** |

O sea que la guía escribe los cuatro con cuidado y **el del VTI es el único estricto**.

### ⚠️ EL OPERADOR DEL VTI DE ENTRADA SE DIO VUELTA EL 2026-10-14, Y GANA LA GUÍA MÁS NUEVA

**Decisión de Maicol («VTI de entrada mayor o igual a 60»).** La app aplica **`>= 60 cm`** desde esa
fecha, así que **60,0 exactos SÍ afirman**, y antes no.

La fuente es la **ASE 2023** — Pandian et al, *Echocardiographic Evaluation of Rheumatic Heart
Disease*, JASE enero 2023 — **folio 16**, verificado en el **encabezado impreso** de la página
(«16 · Pandian et al · Journal of the American Society of Echocardiography · January 2023») y leído
**renderizando la página a 600 dpi**:
> «TS is considered to be severe if the mean gradient is **≥5 mmHg, inflow VTI ≥60 cm, PHT ≥190 ms,
> and TVA ≤1 cm²**. TS is considered to be mild with a TVA **>1.5 cm²**…»

Los cuatro con el igual, y la **misma oración distingue los glifos**: dos renglones más abajo escribe
`>1.5 cm²` con un `>` pelado. O sea que el `≥` de los cuatro primeros es deliberado.

⚠️ **EL TEXTO EXTRAÍDO DE ESE PDF NO SIRVE PARA LEER EL OPERADOR, Y NO ES PORQUE SEA UNA IMAGEN.**
La fuente codifica `≥` como **`$`** y `≤` como **`#`**, así que `pdftotext` devuelve «the mean
gradient is $5 mmHg, inflow VTI $60 cm, PHT $190 ms, and TVA #1 cm2». Quien lo lea así concluye que
la guía no escribe operador. Hay que **renderizar**, igual que con Baumgartner 2009 y Wilkins 1988,
pero por otra causa: allá la tabla es un bitmap, acá es la codificación de la fuente.

**Los otros tres cortes siguen saliendo de la EAE/ASE 2009** —coinciden en los cuatro valores y en
tres de los cuatro operadores— así que `ET_CRIT_FUENTE` **suma** «ASE 2023» y no reemplaza nada.

⚠️ **Y NO HAY UNA GUÍA MÁS NUEVA QUE LO CONTRADIGA.** Censadas las dos de 2025 de la biblioteca
—ESC/EACTS 2025 y Praz 2025—: **ninguna nombra el VTI de entrada tricuspídeo** como criterio; las
únicas apariciones de «VTI» en ellas son las listas de abreviaturas. Verificado por barrido de los
dos PDF completos.

⚠️ **LA ESC/EACTS 2025 NO LO CONTRADICE: NO LO NOMBRA.** Su §12.2 (**folio 4688**) publica un solo
número para la estenosis tricuspídea entera:
> «A mean diastolic transvalvular gradient of **>5 mmHg** at a normal heart rate indicates severe TS.»

No menciona el VTI de entrada, y tampoco el T½ ni el área que la app ya votaba desde antes, así que
su silencio no distingue a este criterio de los otros tres. Por eso esta parte **no se detuvo**.
⚠️ Y de paso: esa guía escribe el gradiente con **`>5`** donde la app aplica **`>=5`**, lo que
`index.html` ya declara en su propio comentario. **No se tocó** — es otra fuente y otro trabajo.

#### Fuente SECUNDARIA — el Word de criterios de Cowork

`~/Desktop/EcoSmart_Biblioteca_Fuentes/EcoSmart_Criterios_Academicos_1-18.md`, §7.3.6. **Coincide con
el original en los cuatro cortes de severidad** (gradiente medio ≥40, Vmáx ≥4,0, AVA ≤1,0, AVA
indexada ≤0,6) y en el de la planimetría por TC/RMC (1,2 cm²). **No publica cortes de leve ni de
moderada** para la EAo, así que esos dos grados salen sólo del original de 2009. No hubo que
reportar ninguna divergencia.

### `esc2025vc` · MATERIAL SUPLEMENTARIO — `ehaf194_supplementary_data.pdf` (verificado 2026-10-12)

**Ruta en disco:**
`~/Desktop/EcoSmart_Biblioteca_Fuentes/04_Valvulopatias/ehaf194_supplementary_data.pdf`
— 7 páginas. Es el *Supplementary data online* al que la guía remite; **no tiene folio de revista**,
así que se cita por **página del PDF**, que acá coincide con la impresa (el pie de la p. 5 dice
«ESC Guidelines 5»).

⚠️ **ESTE ARCHIVO SÍ ESTÁ EN LA BIBLIOTECA, Y EL PANEL AFIRMA DOS VECES QUE NO.** La nota de detalle
de la estenosis mitral dice «La definición de esa escala vive en su material suplementario
(Table S3), **que no está en el documento consultado**», y un comentario de `index.html` lo repite.
Las dos frases quedaron del 2026-10-11, cuando era cierto. **Decisión de Maicol (2026-10-12): no se
tocan en esta tanda** — son contenido clínico del panel y van a una tanda de textos. Anotado en
`docs/PENDIENTES.md`.

#### Tabla S3, p. 5 — los dos scores de la comisurotomía percutánea

Título: *«Echocardiographic scores used for assessing the feasibility of percutaneous mitral
commissurotomy: Wilkins score and Cormier score»*. Pie único de la tabla, debajo de las dos mitades
y con la lista de abreviaturas de las dos: **«© ESC/EACTS 2025. Reproduced from⁶»**.

| Mitad | Encabezado literal | Superíndice | Qué da |
|---|---|---|---|
| Wilkins | *«Assessment of **MVA** according to the Wilkins score⁴»* | **4** | 4 componentes (`Mobility`, `Thickening`, `Calcification`, `Subvalvular thickening`) × grados **1 a 4**, con su descriptor |
| Cormier | *«Assessment of **MV anatomy** according to the Cormier score⁵»* | **5** | los grupos **1, 2 y 3** |

**La frase del total, literal:** *«The total score is the sum of the four items and ranges between
4 and 16.»*

⚠️ **EL ENCABEZADO DE LA MITAD DE WILKINS DICE «MVA», QUE EN ESTE MISMO DOCUMENTO ES LA SIGLA DEL
ÁREA** (`MVA, mitral valve area`, en el pie de la tabla y en la Tabla S2). La mitad de Cormier, dos
renglones más abajo, dice `MV anatomy`. Es **probable error del documento**: el score puntúa
ANATOMÍA, no área. **Por eso la tarjeta del panel titula «Score de Wilkins (Tabla S3)» y NO traduce
ese encabezado** — traducirlo publicaría «valoración del área mitral según el score de Wilkins», que
es falso. Decisión de Maicol (2026-10-12). Anotado en `docs/PENDIENTES.md`.

⚠️ **LA TABLA S3 NO DA EL CORTE «> 8».** Ese corte lo ponen las dos notas ^c de la guía (abajo). La
Tabla S3 sólo **define** las dos escalas.

⚠️ **LOS GRADOS SON 1 A 4 Y EL TOTAL 4 A 16, Y ESO NO ES LO QUE DICE EL ARTÍCULO ORIGINAL.**
`wilkins1988` (abajo) tiene verificado **0 a 4 por ítem y 0 a 16 el total** (Tabla 2, p. 300). Los
dos son ciertos **de su propio documento**: la Tabla S3 reproduce la escala con otro origen. El panel
muestra hoy los **dos** rangos —4 a 16 en la tarjeta del término, 0 a 16 en la nota de guías previas—
y eso queda **declarado y sin corregir** por decisión de Maicol (2026-10-12).

#### Lista de referencias, p. 7 — las tres que importan acá

- **4** — Bonow RO, O'Gara PT, Adams DH, Badhwar V, Bavaria JE, Elmariah S, et al. *2019 AATS/ACC/SCAI/STS
  expert consensus systems of care document: operator and institutional recommendations and
  requirements for transcatheter mitral valve intervention…* **J Am Coll Cardiol 2020;76:96-117.**
  doi:10.1016/j.jacc.2019.12.002 → la que la Tabla S3 asigna al **score de Wilkins**.
- **5** — Bouleti C, Iung B, Himbert D, Brochet E, Messika-Zeitoun D, Detaint D, et al.
  *Reinterventions after percutaneous mitral commissurotomy during long-term follow-up, up to 20
  years: the role of repeat percutaneous mitral commissurotomy.* **Eur Heart J 2013;34:1923-30.**
  doi:10.1093/eurheartj/eht097 → la que asigna a **Cormier**.
- **6** — Vahanian A, Beyersdorf F, Praz F, Milojevic M, Baldus S, Bauersachs J, et al. *2021
  ESC/EACTS Guidelines for the management of valvular heart disease.* **Eur Heart J
  2022;43:561-632.** doi:10.1093/eurheartj/ehab395 → la guía **de la que la Tabla S3 declara estar
  reproducida**. Ver la salvedad de la sección «ESC/EACTS 2021» de este archivo: **nombrarla acá no
  la registra como fuente verificada**.

#### Las dos notas ^c — los literales que sostienen el «> 8» y el «grupo 3»

- **Figura 14, nota ^c, folio 4681** (PDF 47): *«Favourable = absence of unfavourable characteristics
  for PMC defined by unfavourable anatomical characteristics [echocardiographic score >8, Cormier
  score 3 (calcification of MV of any extent as assessed by fluoroscopy), severe TR] or unfavourable
  clinical characteristics (old age, history of commissurotomy, NYHA class IV, permanent AF, severe
  PH) (for the definition of scores see Supplementary data online, Table S3).»*
- **Recommendation Table 8, nota ^c, folio 4682** (PDF 48): *«Unfavourable characteristics for PMC can
  be defined by the presence of **several** of the following characteristics: clinical characteristics
  (old age, history of commissurotomy, NYHA class IV, permanent AF, severe PH); anatomical
  characteristics [echocardiographic score >8, Cormier score **group** 3 (calcification of MV of any
  extent as assessed by fluoroscopy), severe TR] (for the definition of scores see Supplementary data
  online, Table S3).»*

⚠️ **LAS DOS NOTAS SE CONTRADICEN Y SÓLO UNA DICE «VARIAS».** La de la Tabla 8 dice *«several of the
following»* **sin dar número**; la de la Figura 14 dice *«absence of unfavourable characteristics»*,
o sea **ninguna**. Por eso las tarjetas de los dos términos atribuyen el «varias» **sólo a la nota
^c de la Recommendation Table 8**, y no a «las notas c»: afirmar que las dos lo dicen sería falso.
La sección de estenosis mitral ya declara esta contradicción en su detalle, con las dos citas.
Diferencia menor entre las dos: la Figura 14 escribe `Cormier score 3` y la Tabla 8
`Cormier score group 3`.

#### Los DOS TÉRMINOS del glosario del panel — fuente, página y referencia

| Término (`IND_TERMINOS`) | Fuente | Página | Referencia que la tabla le asigna |
|---|---|---|---|
| `cormier` — Clasificación de Cormier | ESC/EACTS 2025, material suplementario, **Tabla S3**; más las notas ^c de la Figura 14 (folio 4681) y de la Tabla 8 (folio 4682) | **p. 5** | **cita 5** del suplemento — Bouleti C, et al. *Eur Heart J* 2013;34:1923-30 |
| `score_eco` — Score ecocardiográfico | igual | **p. 5** | **cita 4** — Bonow RO, et al. *J Am Coll Cardiol* 2020;76:96-117. Y la tabla declara estar **reproducida de la guía ESC/EACTS 2021** (cita 6) |

**Los 16 descriptores y las frases de las dos tarjetas están en español con palabras propias**, sin
copia literal ni traducción palabra por palabra: la guía es de la ESC, su contenido no se reproduce
sin permiso y EcoSmart es comercial. Se verificaron uno por uno contra el original inglés de arriba
y los **aprobó Maicol el 2026-10-11**, con cuatro ajustes suyos («valvas» en lugar de «velos»,
«brillo ecográfico aumentado», la redacción del grupo 3, y la salvedad de «UNA de varias
características desfavorables, y la guía no dice cuántas bastan»). Lo que impide que cambien sin
volver a pasar por acá son las anclas literales de **TC-451**.

### `wilkins1988` — Wilkins 1988, score de la válvula mitral
Wilkins GT, Weyman AE, Abascal VM, Block PC, Palacios IF. *Br Heart J* 1988;60(4):299-308.
doi:10.1136/hrt.60.4.299.
**⚠️ NO está en `~/Desktop/EcoSmart_Biblioteca_Fuentes/` al 2026-10-01** — ruta no registrada.
Es un **escaneo de 1988**: las tablas son imágenes, hay que renderizar.

- **Tabla 2, p. 300** — los cuatro componentes (movilidad, engrosamiento valvular, engrosamiento
  subvalvular, calcificación) se gradúan **de 0 a 4** y el total va **de 0 a 16**.
- **p. 307** — *«All patients with a total echocardiographic score > 11 had a suboptimal result
  while all those with a score < 9 had an optimal result. The score failed to predict outcome in
  those with scores of 9 to 11»*.
- ⚠️ **EL CORTE DE 8 NO ESTÁ EN ESTE ARTÍCULO.** Wilkins no menciona ningún 8: separa en `< 9`
  óptimo y `> 11` subóptimo, con la banda **9-11 declarada no predictiva**. El «> 8» que usa la app
  es de la **ESC/EACTS 2025**, que lo publica **sin atribuírselo a Wilkins**.
- ⚠️ **Los selectores de la app dicen «(1-4)» y la escala del original es 0-4.**
- ⚠️ **Y LA TABLA S3 DE LA ESC/EACTS 2025 GRADÚA 1 A 4 CON TOTAL 4 A 16** (ver la entrada del
  material suplementario, más arriba). O sea que los selectores coinciden con la Tabla S3 y no con
  el original. **Los dos rangos son ciertos de su propio documento** y el panel muestra hoy los dos:
  4 a 16 en la tarjeta del término `score_eco`, 0 a 16 en la nota de guías previas de la sección.
  **Declarado y sin corregir** por decisión de Maicol (2026-10-12); anotado en
  `docs/PENDIENTES.md`. Antes de «unificarlos», leer esto: unificar es elegir a qué documento
  desmentir.

### `asePandian2023` — ASE 2023, cardiopatía reumática
Pandian NG, Kim JK, Arias-Godinez JA, et al. *J Am Soc Echocardiogr* 2023;36(1):3-28.
doi:10.1016/j.echo.2022.10.009.
**Ruta:** `.../04_Valvulopatias/Reumatic Disease.pdf` (nombre del archivo tal cual, con la
errata «Reumatic»). **Folio = PDF + 2.**

- **Tabla 1** «Classification of Mitral Stenosis Severity», **p. 8** — área valvular
  **> 2,5 / 2,5-1,6 / ≤ 1,5 cm²** · THP < 100 / 100-149 / **≥ 150 ms** · gradiente medio
  < 5 / 5-9 / **≥ 10 mmHg**, con su nota «a una frecuencia cardíaca de 60-80 lpm» · presión pulmonar
  sistólica < 30 / 30-49 / **≥ 50 mmHg**.
- **Puntos clave, p. 10** — *«Severe rheumatic MS is indicated by MVA ≤ 1.5 cm², PHT ≥ 150 msec, and
  transmitral mean gradient ≥ 10 mmHg»*. Define la EM **reumática** como gradiente medio > 4 mmHg
  más cambios morfológicos típicos.
- ✅ **DE ACÁ SALEN LOS TRES CORTES DE LA REGLA DE ESTENOSIS MITRAL DE ECOSMART** (2026-10-11).
  La Tabla 1 del folio 8 es la **única fuente** que la app cita para esta regla, y cada constante
  tiene su número y su borde:

  | Constante | Valor | Borde | De dónde sale |
  |---|---|---|---|
  | `AVM_SEVERA_MAX` | 1,5 cm² | `<=` | Tabla 1, columna «severe»: `≤ 1,5 cm²` |
  | `EM_GMEDIO_ELEVADO_MIN` | 5 mmHg | `>=` | Tabla 1, banda media del gradiente: `5-9 mmHg` |
  | `EM_GMEDIO_SIGNIF_MIN` | 10 mmHg | `>=` | Tabla 1, banda alta del gradiente: `≥ 10 mmHg` |

- ✅ **Y DE ACÁ SALE EL OPERADOR DEL VTI DE ENTRADA TRICUSPÍDEO** desde el 2026-10-14 (**folio 16**,
  verificado en el encabezado impreso, leído renderizando a 600 dpi): *«TS is considered to be severe
  if the mean gradient is ≥5 mmHg, inflow VTI ≥60 cm, PHT ≥190 ms, and TVA ≤1 cm²»*. Ver la sección
  «Estenosis TRICUSPÍDEA» más arriba, donde está la comparación con la EAE/ASE 2009.
  ⚠️ **El texto extraído de este PDF codifica `≥` como `$` y `≤` como `#`**, así que `pdftotext` no
  sirve para leer sus operadores. Hay DOS copias del artículo en la biblioteca —`Reumatic
  Disease.pdf` (28 págs.) y `ASE Enf Reumatica.pdf` (26 págs.)— con el **mismo texto** en esa página;
  la regla de folio `PDF + 2` vale para las dos.

### ⚠️ «Estenosis mitral severa de BAJO GRADIENTE» — ESC/EACTS 2025, **folio 4680** (verificado 2026-10-14)

Leído renderizando la página, con el folio comprobado en el **encabezado impreso**:
> «Treatment of patients with **low-gradient severe MS (MVA <1.5 cm², mean gradient <10 mmHg)** is
> challenging, because these patients are often older and have unfavourable anatomy.»

**Dónde se usa:** reemplaza a la atribución «la propia ESC 2021» que tenía la tarjeta «Referencia
clínica» de la estenosis mitral — **este archivo no tiene ninguna entrada de ESC/EACTS 2021**, así
que esa cita no estaba verificada al estándar de la casa. El concepto es el mismo y acá sí tiene
documento, folio y frase.

⚠️ **ESA GUÍA ESCRIBE `<1.5` ESTRICTO Y LA APP APLICA `≤1,5`.** El corte de la app sale de la ASE
2023 (arriba) y de la ACC/AHA 2020, y **no se tocó**. La frase sólo sostiene que la estenosis severa
de bajo gradiente existe y se gradúa por el área, que es lo que el texto de la ayuda afirma.

  La nota de la tabla —**«a una frecuencia cardíaca de 60-80 lpm»**— es una condición de la
  medición que la app **no verifica**: no recoge la FC del Doppler transmitral. Queda dicho.
  ⚠️ **El operador del área ya estaba discutido en esta misma entrada** (el cuerpo de la p. 7
  dice `<` y la Tabla 1 publica `≤`): **manda la Tabla 1**, y por eso el borde de
  `AVM_SEVERA_MAX` es `<=`. No se movió en esta tanda.
  ⚠️ **El «> 4 mmHg» de la p. 10 NO es un corte de severidad y dejó de gobernar nada.** Es la
  definición de EM **reumática** de la WHF que esa página cita, y hasta el 2026-10-11 era el
  único corte vivo del gradiente en la app (`EM_GMEDIO_SIGNIF = 4`, borde `>`). Se reemplazó por
  las dos bandas de la Tabla 1, que es la normativa. La **banda `< 5`** no clasifica.
  ⚠️ **La nomenclatura «significativa / no significativa»** que publica el informe sale de este
  documento; los rótulos «Leve / Moderada / Severa» de la Tabla 1 **no se usan para la EM**
  porque la app dejó de graduarla en escalera (28/09). El valor guardado interno sigue siendo
  `em_grado='severa'`, que es otra cosa que la palabra impresa.
- **p. 8** — la ecuación de continuidad para el área mitral *«is not well validated and is
  infrequently used»* y *«should not be used when significant aortic or mitral regurgitation is
  present»*.
- **p. 11** — IM reumática severa: vena contracta ≥ 0,7 cm · área de vena contracta ≥ 0,40 cm² ·
  volumen regurgitante ≥ 60 ml · fracción regurgitante ≥ 50 % · orificio regurgitante ≥ 0,40 cm².
- **Puntos clave, p. 12** — cociente VTI mitral/aórtico *«> 1.4 suggests severe MR and < 1 indicates
  mild MR»* en ausencia de IAo moderada o severa, listado entre los **semicuantitativos**.
- ⚠️ **Se contradice consigo misma en el operador del área**: el cuerpo de la **p. 7** dice *«less
  than 1.5 cm2»* (`<` estricto) y la **Tabla 1 de la p. 8** publica `≤ 1,5`. **MANDA LA TABLA 1**,
  que es la normativa y la que coincide con las otras dos guías. Queda dicho para que nadie
  «corrija» el operador con ese párrafo en la mano.
- ⚠️ **Es de cardiopatía REUMÁTICA, y eso acota dónde se la puede citar.** Sus cortes de estenosis
  son para la **EM reumática** (la sección del panel ya tiene compuerta por etiología) y sus
  cuantitativos de regurgitación para la **IM reumática**. Prestársela a una estenosis degenerativa
  o a una insuficiencia de otro mecanismo le atribuiría un alcance que no tiene.
- Fe de erratas JASE 2023;36(4):445 — corrige prosa sobre el THP en la p. 8. **No mueve ninguna
  cifra citada.**
- ⚠️ **El mismo documento dice lo CONTRARIO para la aórtica** (folio 20): con IAo y EAo coexistentes
  la continuidad sí se usa. No se mezcla con la regla mitral del folio 8.

### Los NOMBRES de los rangos de área de la estenosis mitral, guía por guía (verificados 2026-10-14)

Censo pedido para decidir cómo rotular las categorías del Laboratorio. **Las cuatro guías de la
biblioteca se abrieron de nuevo y el folio está comprobado en el pie impreso**, no por aritmética.

| Guía | Folio | Cómo rotula los rangos de ÁREA | Gradiente medio |
|---|---|---|---|
| **ASE 2023** (Pandian), Tabla 1 «Classification of Mitral Stenosis Severity» | **8** (pág. 6 del PDF; folio = pág + 2) | **«Progressive»**, que agrupa **«(Mild)»** `>2,5` y **«(Moderate)»** `2,5–1,6`, y **«Severe»** `≤1,5` | `<5` / **`5–9`** / **`≥10`**, «at a heart rate of 60-80 beats per minute» |
| **EAE/ASE 2009** (Baumgartner), Tabla 9 «Recommendations for classification of mitral stenosis severity» | **17** (sin offset; pie «Baumgartner et al 17») | **«Mild»** `>1,5` · **«Moderate»** `1,0–1,5` · **«Severe»** `<1,0` | `<5` / `5–10` / `>10`, como **«Supportive findings»** |
| **ESC/EACTS 2025**, §10.2.1 y título de la Figura 14 | **4680** / **4681** | un solo corte: `MVA ≤1,5 cm²` = **«clinically severe MS»**. **No publica bandas por área.** | no las usa como grado |
| **ACC/AHA 2020** (Otto), Tabla 16 «Stages of MS» | **e113** (pie impreso «e113»; folio = idx 0-based + 72) | estadio **B «Progressive MS»** `>1,5` · estadios **C/D «severe MS»** `≤1,5` | el texto dice que `≤1,5` «typically corresponds to a transmitral mean gradient of >5 mm Hg to 10 mm Hg at a normal heart rate» |

**Las tres premisas con que se pidió el trabajo, medidas:**

1. ⚠️ **«La ESC llama *clínicamente significativa* a ≤1,5» es FALSO.** La guía escribe
   **«clinically severe MS»** (folio 4680, literal arriba). Barrido del PDF completo: *«clinically
   significant»* aparece **12 veces y NINGUNA sobre la estenosis mitral** —son fuga paravalvular,
   IM funcional y trombosis de prótesis—.
2. ✅ **«La EAE/ASE 2009 llamaba *moderada* a 1,0–1,5 y *severa* a <1,0» es CIERTO**, verificado
   **renderizando** la Tabla 9: sus valores son una imagen y el texto extraído no los trae.
3. ⚠️ **«La ACC/AHA llama *muy severa* a ≤1,0» es FALSO: esa categoría NO EXISTE para la EM.**
   Censo del documento completo: *«very severe»* aparece **11 veces y ninguna sobre la mitral**
   —son estenosis aórtica o títulos de la bibliografía—; *«moderate MS»* sólo en referencias
   bibliográficas. Sus nombres son «Progressive» y «severe».

**Por qué las categorías del Laboratorio llevan el RANGO y no un nombre de guía.** El mismo
**1,2 cm²** es **«moderada»** para la EAE/ASE 2009 y **«severa»** para la ASE 2023, la ACC/AHA 2020
y la ESC/EACTS 2025. Y el **1,6–2,5 cm²** que la ASE 2023 llama «Progressive (Moderate)» es, para
la EAE/ASE 2009, **«Mild»**. Un rótulo con nombre de grado habría que atribuirlo a una guía, y
cualquiera de las cuatro desmiente a otra. Por eso los rótulos son «Significativa, AVm ≤1,0 cm²» y
«Significativa, AVm >1,0 a ≤1,5 cm²», que es lo que la app midió. **Ningún corte se movió.**

⚠️ **UNA DIFERENCIA ENTRE LAS DOS FUENTES DEL GRADIENTE, DECLARADA Y NO TOCADA.** La app aplica
`≥5` y `≥10`, que son los de la **ASE 2023** —`5–9` y `≥10`, los mismos operadores—. La **EAE/ASE
2009** escribe `5–10` y `>10`, así que para ella un **10 exacto** es la banda intermedia y para la
ASE 2023 es significativa. La app sigue a la ASE 2023, que es más nueva y es la que la regla
vigente cita. `docs/PENDIENTES.md` → L5.

### `esc2020guch` — ESC 2020, cardiopatías congénitas del adulto
Baumgartner H, De Backer J, Babu-Narayan SV, et al. *Eur Heart J* 2021;42(6):563-645.
doi:10.1093/eurheartj/ehaa554.
**Ruta probable:** `.../08_Cardiopatias_congenitas/Baumgartner_2020_Cardiopatias_Congenitas.pdf`.
**Edición vigente:** no existe una guía ESC de congénitas del adulto posterior; la próxima está
agendada para **2028**. Hay un resumen en `.../10_Material_de_apoyo/Resumen_ESC_2020_Congenitas.pdf`
(un resumen **no sirve** para verificar).

### `escGuchCiv` — ESC 2020, sección de comunicación interventricular
**Clave aparte, y el motivo NO es la edición** (es la misma ESC 2020). Lo que impide unificar es más
grave: **el criterio que esa sección de la app publica no es el de la tabla de la guía.** Tres
divergencias verificadas contra la recomendación de CIV (**§4.2.4**):

| La app dice | La guía dice |
|---|---|
| cierre por «síntomas atribuibles al shunt» | sobrecarga de volumen del VI y sin HAP, **independientemente de los síntomas** (Clase I · Nivel C) — esa fórmula **no figura** |
| Qp/Qs como criterio general | aparece como **> 1,5** (con `>`, no `≥`) y **sólo** dentro de los escenarios con HP establecida: RVP 3-5 UW → IIa, ≥ 5 UW → IIb |
| DDVI indexado **> 32 mm/m²** | **no está en la guía** — cero coincidencias en el documento completo |

⚠️ **Y el «ESC 2023 GUCH» que el código repite en cinco lugares es un error**: en 2023 la ESC no
publicó ninguna guía de congénitas del adulto. Los cinco lugares: el encabezado de la cascada de
conducta, el comentario de `CIV_QPQS_CIERRE` y los tres `crit` de `CIV_CONDUCTAS`.
**Reportado, NO corregido** — tocar los `crit` es contenido clínico (imprime la tarjeta de
Congénitas, el PDF y el PPT) y es decisión de Maicol. Hasta resolverlo, **el nivel de evidencia no
se publica** y la referencia no se unifica con sus hermanas.

### `aseDiast2025` — ASE 2025, función diastólica del VI y diagnóstico de HFpEF (verificada 2026-10-12)

**Documento.** Nagueh SF, Sanborn DY, Oh JK y cols. *Recommendations for the Evaluation of Left
Ventricular Diastolic Function by Echocardiography and for Heart Failure With Preserved Ejection
Fraction Diagnosis: An Update From the American Society of Echocardiography.*
**J Am Soc Echocardiogr 2025;38:537-69.** Ruta en disco:
`~/Desktop/EcoSmart_Biblioteca_Fuentes/02_Diastolica/Left-Ventricular-Diastolic-Function.pdf`
(33 páginas; `Nagueh_2025_Diastolica.pdf`, en la misma carpeta, es **el mismo archivo**, byte por
byte el mismo tamaño).

**Regla de folio: folio = página 1-based del PDF + 536.** Comprobado contra el pie impreso: PDF 1 →
537 (primera del artículo, que va de 537 a 569), PDF 16 → 552, PDF 17 → 553, PDF 18 → 554, PDF 19 →
555, PDF 21 → 557, PDF 27 → 563.

**Las figuras salen como TEXTO VECTORIAL**, así que las Figuras 2, 3, 4, 5, 6 y 8 se leyeron en su
contenido y no por lo que el cuerpo dice de ellas. (Las Figuras 17, 18 y 19 de la **BSE 2024** son
imágenes: de ahí sólo se leyó la prosa que las describe, y está anotado donde se las cita.)

#### Lo verificado, por folio

| Folio | Qué | Literal del corte |
|---|---|---|
| **553** · Figura 2 | **Diagnóstico de disfunción diastólica**, dos pasos. Paso 1: e' septal **≤6** o lateral **≤7** o promedio **≤6,5** cm/s. Paso 2, cuatro marcadores: E/e' promedio **>14**, LARS **≤18 %**, **E/A ≤0,8 o ≥2**, LAVi **>34** ml/m². Regla: e' reducida + **≥1** marcador, o e' conservada + **≥2** | el LAVi lleva nota: se excluye primero la AI grande del atleta, la de la anemia, la de la FA o el flutter y la de la valvulopatía mitral; y agrega que un índice de masa del VI > 95 g/m² en mujeres o > 115 en hombres también es compatible con disfunción diastólica |
| **553** · Tabla 6 | **e' por edad** para relajación alterada, los nueve con **`<`**: septal 20-39 <7 · 40-65 <6 · >65 <6; lateral <10 · <8 · <7; promedio <9 · <7 · <6,5 | es **opcional**: la Figura 3 remite a ella «en lugar de» sus propios valores |
| **553** · Key Point 2 | los mismos tres cortes de e' escritos con **`<`**: septal <6, lateral <7, promedio <6,5 | **contradice a las Figuras 2 y 3, que escriben `≤`** |
| **553** · prosa | E/A ≥2, E/e' promedio **>14** y LARS **<18 %** son compatibles con PAI elevada | el `<18 %` del LARS **contradice** el `≤18 %` de las dos figuras y el del folio 554 |
| **554** · Figura 3 | **ALGORITMO DE LA PAI EN RITMO SINUSAL.** Tres variables principales: (1) e' reducida septal ≤6 / lateral ≤7 / promedio ≤6,5; (2) **E/e' septal ≥15 o lateral ≥13 o promedio ≥14**; (3) **IT ≥2,8 m/s o PSAP ≥35 mmHg**. Ramas: las tres → PAI elevada → **E/A <2 grado 2 · E/A ≥2 grado 3**; todas normales → función diastólica normal y PAI normal; **e' reducida sola** → E/A ≤0,8 grado 1, E/A >0,8 al segundo paso; **IT sola, E/e' sola, o dos cualesquiera** → segundo paso | **los cortes de la figura son `≥`** donde la Figura 2, la prosa del 553 y la Tabla 7 del 557 usan `>` |
| **554** · Figura 3, segundo paso | **S/D venoso pulmonar ≤0,67 o LARS ≤18 % o LAVi >34 ml/m²**; **como alternativa, TRIV ≤70 ms**; si no hay ninguno disponible o fiable, métodos suplementarios. ≥1 presente → PAI elevada (y se gradúa por E/A); ninguno → PAI normal, y eco de esfuerzo diastólico si hay síntomas | la figura escribe «Alternatively» sobre el TRIV: **es alternativa, no par** |
| **554** · pie de la Figura 3 | **NO se aplica** con FA, asistencia ventricular, HP no cardíaca, trasplante, constricción pericárdica, **IM primaria grave**, **estenosis mitral de cualquier grado** ni **calcificación del anillo moderada o grave**; y por nota al pie, tampoco con **plástica, recambio ni TEER mitral** | el recuadro interno de la figura abrevia «MAC, MR, MS» |
| **554** · prosa | el S/D ≤0,67 equivale a una fracción de llenado sistólico ≤40 %; el LARS ≤18 % es muy específico y poco sensible; el TRIV ≤70 ms es compatible con PAI elevada; y el LAVi entra **en la segunda etapa** —a diferencia de las guías de 2016— porque correlaciona flojo con la PAI y tiene otras causas de agrandamiento | |
| **555** · Parámetros suplementarios | IP telediastólica ≥2 m/s o PAP diastólica ≥16 mmHg; **onda L ≥50 cm/s**; IM diastólica y terminación precoz del llenado; Ar pulmonar de amplitud >35 cm/s con Ar-A >30 ms; caída de E/A ≥50 % con Valsalva | |
| **555** · Parámetros suplementarios, literal del inciso b | «the presence of an L-wave velocity **$50 cm/s** is an indicator of both impaired LV relaxation and elevated LAP» (el `$` es el glifo de `≥` en la fuente del PDF). La nota ‡ de la Figura 3 lo escribe igual: `mitral inflow L-wave velocity $ 50 cm/s` | **operador `>=`, verificado en los DOS lugares**; es `ASE_ONDAL_SUPL` |
| **554** · Figura 3, caja del segundo paso | `If none available or reliable use Supplemental methods‡` — y la prosa del mismo folio: «Supplemental Parameters: these can be relied on in the absence of the three parameters in the section above» | **ésa es la ÚNICA puerta** a los suplementarios: segundo paso sin NINGUNO de sus parámetros |
| **555** · §12, Informe | todo informe debe traer el **grado** y el estado de la **presión de llenado**; y **si el que informa no puede determinar el grado, igual tiene que decir si la PAI es normal o elevada** | es el respaldo del estado (a) de la app |
| **557** · Tabla 7 | **Indicadores en poblaciones especiales.** FA: TDE <160 ms con FEVI deprimida, aceleración de la E ≥1.900 cm/s², TRIV ≤65 ms, TDE de la D venosa ≤220 ms, E/Vp ≥1,4, **E/e' septal ≥11**, IT >2,8. Taquicardia sinusal: TRIV ≤70 ms, fracción sistólica ≤40 %, E/e' promedio >14. MCH: E/e' >14, Ar-A ≥30 ms, IT >2,8, LAVi >34 **sin regla de conteo**. Miocardiopatía restrictiva: E/e' >14, TDE <140 ms, E/A >2,5, TRIV <50 ms. HP: E/A ≥2 poscapilar, ≤0,8 precapilar. **Estenosis mitral: TRIV <60 ms, A mitral >1,5 m/s, TRIV/T E-e' <4,2.** IM: TRIV <60 ms, Ar-A ≥30 ms, TRIV/T E-e' <5,6, E/e' >14 **sólo con FE deprimida**. CAM moderada/grave: E/A <0,8 normal, >1,8 elevada, 0,8-1,8 por TRIV. Asistencia ventricular y trasplante, con sus propios cortes | la regla de conteo de la MCH **NO LA DA LA GUÍA**: lo que hay es la lista de parámetros |
| **558** · Figura 4 | **CAM moderada o grave**: E/A <0,8 → PAI normal; >1,8 → elevada; 0,8-1,8 → TRIV ≥80 ms normal, <80 ms elevada | |
| **559** · Figura 5 | **Trasplante en ritmo sinusal**: E/e' promedio <7 normal, >14 elevada; entre 7 y 14, E/SR IVR ≤200 cm normal y >200 elevada; sin SR IVR, IT ≤2,8 normal y >2,8 elevada | |
| **560** · Figura 6 | **HP no cardíaca**: E/A ≤0,8 con E ≤50 cm/s → PAI normal; E/A ≥2 con e' reducido → elevada; en el medio, **E/e' LATERAL** <8 normal, >13 elevada y **8-13 indeterminado**, con el LARS (≤18 % elevada, >18 % normal) como desempate | **acá sí hay casilla «indeterminado»** |
| **563** · Figura 8 | **FA**: paso 1 con E ≥100 cm/s, **E/e' septal >11**, IT >2,8 o PSAP >35, TDE ≤160 ms. ≥3 → elevada; ninguno o 1 → normal; 2 → paso 2 con LARS <18 %, S/D <1, IMC >30: 2 o 3 → elevada, ninguno → normal, **1 solo o no disponibles → indeterminado** | **acá también hay «indeterminado»**; y el LARS del paso 2 es **<18 %**, no el <16 % de la BSE |

#### La FIBRILACIÓN AURICULAR — Figura 8, folio 563 (verificada 2026-10-12)

Leída en el ORIGINAL (PDF página 27 de `Left-Ventricular-Diastolic-Function.pdf`, folio 563), con
la figura como texto vectorial. **El tercer parámetro del segundo paso ES el IMC** —el reporte
anterior lo marcaba como posible error de lectura y no lo era—: la figura escribe
`BMI > 30 kg/m2` y el cuerpo del artículo lo explica en el mismo folio, al listar la obesidad
entre las comorbilidades que elevan la probabilidad pretest de HFpEF.

| Paso | Parámetros, con el operador impreso | Regla |
|---|---|---|
| **1** | Onda E **≥ 100 cm/s** · E/e' **SEPTAL > 11** · IT **> 2,8 m/s** o PSAP **> 35 mmHg** · TDE **≤ 160 ms** | «3 or more of above» → PAI **elevada** · «None or 1 of above» → **normal** · «2 of above» → paso 2 |
| **2** | LARS **< 18 %** · S/D venoso pulmonar **< 1** · IMC **> 30 kg/m²** | «2/3 or 3/3» → **elevada** · «None» → **normal** · «1 only or not available or not reliable» → **indeterminado** |

**La figura NO da límite de frecuencia cardíaca ni exclusiones propias.** Lo único que el texto
del folio 563 pide es promediar varios ciclos y elegir latidos representativos de la frecuencia
media; menciona además que el registro simultáneo de E y e' con sonda de doble Doppler es más
exacto que promediar ciclos distintos, y que la menor variabilidad latido a latido del llenado
mitral acompaña a la presión elevada. Ninguna de esas tres cosas es un corte.

⚠️ **LOS OPERADORES DE LA FIGURA 8 NO SON LOS DE LA FIGURA 3.** La Figura 3 (ritmo sinusal,
folio 554) escribe la IT y el E/e' con **≥**; la Figura 8 los escribe con **>**. No es una
contradicción interna de la guía —son dos algoritmos distintos para dos poblaciones distintas—,
pero sí el motivo por el que la app NO comparte constantes entre las dos ramas: una IT de 2,80
es POSITIVA en ritmo sinusal y NEGATIVA en FA, y las dos cosas son correctas.

⚠️ **EL E/e' DE LA FA ES EL SEPTAL, Y UNO SOLO.** En ritmo sinusal la Figura 3 ofrece tres cortes
por sitio como alternativas (septal ≥15, lateral ≥13, promedio ≥14); en FA la Figura 8 da **un**
corte y lo califica de septal. La **Tabla 7 del folio 557** —indicadores en poblaciones
especiales— repite «E/e' septal ≥ 11» para la FA, con `≥` donde la figura escribe `>`: gana la
figura del algoritmo que la app ejecuta, que es la Figura 8.

⚠️ **EL S/D VENOSO PULMONAR SÍ ES EVALUABLE EN FA, Y DESDE EL 2026-10-12 TAMBIÉN EN RITMO
SINUSAL.** El corte de la Figura 3 es **≤ 0,67** y el de la Figura 8 es **< 1**: es el mismo campo
con dos cortes distintos. El `<select>` tiene desde entonces tres opciones —«≤0,67», «>0,67 y <1» y
«≥1»— precisamente porque con las dos de antes («<1» / «>1») el ≤ 0,67 era inexpresable: un S/D de
0,9 es «<1» y no lo cumple. El tramo del medio es lo que separa los dos cortes.
⚠️ **Y DESDE EL 2026-10-13 NO HAY OPCIONES DE LEGADO.** Las dos del selector viejo vivían ocultas
para que un estudio guardado conservara su valor; se eliminaron por decisión del médico —no hay
ningún estudio guardado con el S/D cargado— y porque **Safari las mostraba**: esconder una
`<option>` con `hidden` termina siendo un `display:none`, y un desplegable nativo no está obligado
a respetar el layout de sus propias opciones. Los cortes y sus operadores **no se tocaron**.

### `bseDiast2024` — BSE 2024, RITMO SINUSAL · Tabla 2 y Figuras 17 y 18 (verificadas 2026-10-12)

**Documento.** Robinson S y cols., *Echo Research & Practice* 2024;11:16. Ruta en disco:
`~/Desktop/EcoSmart_Biblioteca_Fuentes/02_Diastolica/Robinson_2024_Diastolica_BSE.pdf`
(55 páginas; **se pagina por «Page N of 55», no por folio de revista**: el folio es la página
1-based del PDF, sin offset).

**Fuente secundaria consultada y CRUZADA:** `COMPARATIVA_funcion_diastolica_2016_2024_2025.md`
del Escritorio. Cada corte se verificó en el original; la comparativa coincide en todos los que
esta tanda usa (su fila 5 ya escribe el strain con `≥` y con «o», igual que las figuras).

---

#### Tabla 2 (pág. 13) — e′ septal y lateral por EDAD y SEXO

Es una tabla de **TEXTO** en el PDF, no una imagen. Pie literal: «Any value below that stated
within the table is suggestive of impaired LV relaxation».

| Edad | 18-40 M | 18-40 F | 41-65 (ambos) | > 65 (ambos) |
|---|---|---|---|---|
| **e′ septal** | < 7,0 | < 8,0 | < 5,0 | < 4,0 |
| **e′ lateral** | < 9,0 | < 11,0 | < 6,0 | < 5,0 |

- **El operador es `<` en los ocho valores**: un e′ septal de 5,0 exacto a los 50 años es NORMAL.
- **La combinación es un OR**: alcanza con que UNO de los dos anillos caiga bajo su corte. No hay
  corte de promedio — la tabla no lo da.
- **El sexo sólo mueve el corte en 18-40 años.** En 41-65 y en > 65 la tabla tiene una sola
  columna («All»), así que ahí la falta de sexo no impide valorar el e′.
- **La tabla arranca en los 18 años** y no tiene fila pediátrica: por debajo de esa edad no hay
  corte y la app no extrapola el del adulto joven.
- ⚠️ **ESTOS CORTES NO SON LOS DE LA ASE 2025.** La Tabla 6 del folio 553 de la ASE corta en 40 y
  65 años y no mira el sexo (≤6 / ≤7 / ≤6,5, y < 6 septal para > 65). El «5,0» coincide por
  casualidad. Medido con el mismo e′ (septal 6,5 / lateral 8,5): ALTERADO a los 30 años y NORMAL
  a los 50.

**Prosa de la pág. 13, verificada y relevante:** «an e′ below the age-specific cut-off is
therefore considered an indicator of impaired LV relaxation. However, due to the wide range of
normal e′ […] a value greater than the age-specific cut-off does not confirm normal LV
relaxation.» Es lo que respalda que el e′ **no** se consulte del lado de la presión elevada.

---

#### E/e′ — pág. 14 (texto, no figura)

«an average of septal and lateral E/e′ > 14 is highly specific for a PCWP of > 15 mmHg»; y,
aparte, «Where only a single site measure is possible or valid, a lateral ratio > 13 or septal
ratio > 15 may be used».

⚠️ **NO SON TRES ALTERNATIVAS EN OR**, a diferencia de la Figura 3 de la ASE 2025: los cortes por
sitio **reemplazan** al promedio cuando falta un anillo. Con los dos anillos manda el promedio y
nada más.

---

#### Figura 17 (pág. 36) — FEVI normal · **LEÍDA DE LA IMAGEN**

⚠️ **ES UNA IMAGEN DENTRO DEL PDF**: el texto extraído sólo trae el pie. Se leyó renderizando la
página 36 a 200 dpi y mirando las cajas, y cada corte se cruzó contra la prosa de las págs. 35-36.

Banda de variables principales, **literal de la figura**:
`Avg E/e' >14  —  LA volume >34 mL/m²  —  TR velocity >2.8 m/s`

| Rama | Condición | Resultado |
|---|---|---|
| izquierda | **2 o 3 criterios negativos** | → paso del e′ por edad |
| derecha | **2 o 3 criterios positivos** | → **Impaired diastolic function with elevated filling pressures** |
| centro | **sólo 2 disponibles, 1 positivo y 1 negativo** | → strain de la AI |

**Strain de la AI (rama del centro), cajas de la figura en orden:**
1. `Assess LA strain: pump strain ≥14% OR reservoir strain ≥30%` → **Sí** → paso del e′.
2. `LARs <18%` → **Sí** → presión elevada.
3. `Assess supplementary parameters: Ar-A duration >30 ms · L-wave >20 cm/s` → **≥1 positive** →
   presión elevada; **No** → paso del e′.

**Paso del e′:** `Assess relaxation by age-specific e'` → `Normal e'` → **Normal diastolic
function**; `e' <LLN` → **Impaired diastolic function with normal filling pressures** (y de ahí
una caja que sugiere eco de esfuerzo si está clínicamente indicado).

⚠️ **LA FIGURA Y LA PROSA NO DICEN LO MISMO EN EL STRAIN, Y LOS DOS TEXTOS ESTÁN IMPRESOS.** La
caja dice `pump strain ≥14% OR reservoir strain ≥30%`; la prosa de la pág. 35 dice «high-normal
values of LARs (> 30%) and LAPs (> 14%)» — con `>` y con «and». **Gana la figura**, que es el
algoritmo que la app ejecuta.

⚠️ **Y LA BANDA GRIS DE LA PROSA TIENE UN HUECO QUE LA FIGURA CIERRA.** La prosa manda a los
suplementarios «when LARs falls within a range of 19–29%», o sea que deja sin rama el tramo
18,0-19,0. La figura no tiene bandas: pregunta `LARs <18%` y si la respuesta es no va a los
suplementarios.

⚠️ **LA FIGURA 17 NO DIBUJA NINGUNA CAJA DE «INDETERMINADA».** Ese estado sale de la **prosa del
folio 36**: «in those with one positive and one negative key variable and where LA strain
analysis is not possible, the assessment of LVFP is indeterminate».

**El orden es PRESIÓN primero y e′ al final** (folio 35): «the assessment of LVDF in those with
normal systolic function must start with the assessment of LVFP».

**Exclusiones (pie de la Figura 17):** «severe MR/MS or MAC or MV replacement or repair».

---

#### Figura 18 (pág. 38) — FEVI reducida o cardiopatía conocida · **LEÍDA DE LA IMAGEN**

Entrada, literal de la caja: `LVEF <50% OR GLS <16% OR known myocardial disease` →
`Diastolic function is impaired, assess filling pressure`.

Las **mismas tres variables principales** y la misma regla de 2 o 3. El e′ **no se consulta**:
pág. 37, «As impaired relaxation has been established, age-specific e′ are not considered».

**Strain de la AI de ESTA figura (cortes distintos de los de la 17):**
1. `LARs <18% OR LAPs <8%` → **Sí** → presión elevada.
2. `LARs ≥24% OR LAPs ≥14%` → **Sí** → presión normal.
3. `Assess supplementary parameters: Ar-A duration >30 ms · L-wave >20 cm/s · PV S/D ratio <1 ·
   DT_E <150 ms` → **≥1 positive** → elevada; **No** → normal.

⚠️ **EL 24 Y EL 8 NO EXISTEN EN LA FIGURA 17**, y el 18 coincide por casualidad: las dos ramas no
comparten constantes. ⚠️ **Y EL TDE DE ESTA FIGURA ES `< 150`**, no el `≤ 160` de la Figura 19 de
la FA de esta misma guía.

⚠️ **EL S/D VENOSO PULMONAR SÍ VOTA ACÁ.** El corte es `< 1`, que es exactamente lo que dice la
opción del `<select>` de la app — al revés que en la Figura 3 de la ASE 2025, cuyo `≤ 0,67` ese
control no puede expresar.

**Dos cajas finales y ninguna indeterminada dibujada**; la indeterminada sale de la prosa de la
pág. 37: «LV relaxation is therefore impaired but with indeterminate LVFP».

**Exclusiones (pie de la Figura 18):** «LBBB, RV apical pacing or resynchronisation pacing (CRT);
LV assist devices».

---

#### Zona gris de FEVI y GLS — pág. 35 (texto)

«Systolic function is considered impaired when either LVEF is < 50% or absolute GLS < 16%,
whereas LVEF ≥ 55% and GLS ≥ 18% are consistent with normal systolic function. There exists,
therefore, a grey-zone of LVEF (50–54%) and GLS (16.0–17.9%)», y la guía **no la resuelve con un
número**: «LVEF and GLS cannot provide binary normal/abnormal cut-offs for systolic function».

---

#### Sin grados

La BSE **abandonó los grados I-III** (pág. 48, recogido también por la comparativa). Ninguna de
sus cuatro categorías lleva número.

#### Strain de la AI y onda L — RE-VERIFICADO el 2026-10-12 renderizando las dos páginas

La tanda que les dio campo volvió a leer las Figuras 17 y 18 **de la imagen**, a 200 dpi, antes de
cablear nada. **No se movió ni un corte ni un operador** respecto de lo registrado arriba: las
cajas dicen literalmente lo que esa lectura anotó. Queda la tabla junta, que es como se usa:

| Figura | Caja | Literal impreso | En la app |
|---|---|---|---|
| **17** (pág. 36) | strain, lado normal | `Assess LA strain: pump strain ≥14% OR reservoir strain ≥30%` | `BSE_LAPS_NORMAL` 14 (`>=`) **OR** `BSE_LARS_NORMAL` 30 (`>=`) |
| **17** | strain, lado elevado | `LARs <18%` | `BSE_LARS_ELEVADA` 18 (`<`) |
| **17** | suplementarios | `Assess supplementary parameters: Ar-A duration >30 ms · L-wave >20 cm/s` → `≥1 positive` | `BSE_ARA_SUPL` 30 (`>`) · `BSE_ONDAL_SUPL` 20 (`>`) |
| **18** (pág. 38) | strain, lado elevado | `LARs <18% OR LAPs <8%` | `BSE_FR_LARS_ELEV` 18 (`<`) **OR** `BSE_FR_LAPS_ELEV` 8 (`<`) |
| **18** | strain, lado normal | `LARs ≥24% OR LAPs ≥14%` | `BSE_FR_LARS_NORM` 24 (`>=`) **OR** `BSE_FR_LAPS_NORM` 14 (`>=`) |
| **18** | suplementarios | `Ar-A duration >30 ms · L-wave >20 cm/s · PV S/D ratio <1 · DT_E <150 ms` → `≥1 positive` | los cuatro, con `BSE_FR_TDE_SUPL` 150 (`<`) |

**«LAPs» es el strain de CONTRACCIÓN** (*pump strain*), que en la app es `ai_strain_ct`. Las dos
figuras escriben sus cortes sobre la MAGNITUD, así que la app usa el **valor absoluto**
(`diastStrainAbs`): los ecógrafos dan ese strain negativo. El LARS no pasa por ahí.

⚠️ **El 14 de la Figura 18 coincide con el de la 17 por casualidad**, igual que el 18 del lado
elevado: el 8 y el 24 no existen en la Figura 17. Las dos figuras **no comparten ni una
constante**, y la Figura 19 de la FA tampoco (LARS < 16).

#### Strain de CONDUCTO — NO ENTRA EN NINGÚN ALGORITMO (censado 2026-10-12)

Barrido de los dos PDF completos buscando `conduit`. En la **BSE 2024**, 13 apariciones y
**todas** son el *volumen* de conducto en la sección de fisiología de la pág. 7 («LA conduit
volume = LVSV − LA reservoir volume»); el strain de conducto no aparece. En la **ASE 2025**, 3
apariciones y las tres están en la **pág. 10 del PDF (folio 546)**: el protocolo de adquisición
(«Use R-R gating method to provide reservoir, conduit, and contractile LA strain values») y la
tabla de abreviaturas (`LAScd = S_CD, LA conduit strain`). **Ningún algoritmo lo usa**, así que el
campo `ai_strain_cd` es de registro: se guarda con el estudio, no vota y no tiene columna de Excel.

### `bseDiast2024` — BSE 2024, FIBRILACIÓN AURICULAR · Figura 19, pág. 39 (verificada 2026-10-12)

**Documento.** Robinson S y cols., *Echo Research & Practice* 2024;11:16. Ruta en disco:
`~/Desktop/EcoSmart_Biblioteca_Fuentes/02_Diastolica/Robinson_2024_Diastolica_BSE.pdf`
(55 páginas; **se pagina por «Page N of 55», no por folio de revista**).

⚠️ **LA FIGURA 19 ES UNA IMAGEN DENTRO DEL PDF**: el texto extraído sólo trae el pie. Se leyó
renderizando la página 39 y mirando las cajas, y cada corte se cruzó contra la prosa de las
págs. 37-40, que los nombra uno por uno con su justificación.

| Paso | Parámetros, con el operador impreso | Regla |
|---|---|---|
| **1** | E/e' **septal > 11** · onda E **≥ 100 cm/s** · TDE **≤ 160 ms** · IT **> 2,8 m/s** | **≥3 positivos** → presión elevada · **≥3 negativos** → normal · «Insufficient STEP 1 criteria for decision» → paso 2 |
| **2** | LARS **< 16 %** · IMC **> 30 kg/m²** · S/D venoso pulmonar **< 1** | **≥2 positivos** → elevada · **≥2 negativos** → normal · «Insufficient STEP 2 criteria» → **indeterminada** |

**Frecuencia cardíaca, y son DOS cosas.** El encabezado de la figura dice «Heart rate <100 bpm;
ideally use index beat method», y la pág. 37 lo explica: con menos de 100 lpm —idealmente menos
de 90— se pueden tomar los parámetros de un solo latido si los dos R-R previos difieren menos de
60 ms. El **pie de la figura** es otra cosa: excluye el algoritmo con «atrial fibrillation with
rapid average ventricular rate at rest (> 120 bpm)». Una es una condición de MEDICIÓN y la otra
una EXCLUSIÓN; la app las distingue en su aviso ámbar.

**Las otras exclusiones del pie:** cardiopatía congénita compleja, trasplante cardíaco,
hepatopatía terminal, estenosis mitral —o calcificación anular que la produzca—, prótesis mitral,
estenosis aórtica grave e insuficiencia mitral o tricuspídea graves.

**El algoritmo se usa en TODO paciente en FA, con la FEVI que sea** («For use in all AF patients,
irrespective of LV systolic function»), y la pág. 37 agrega que en FA **la relajación del VI no
se puede evaluar con exactitud**: por eso este algoritmo contesta sólo por la presión de llenado
y no gradúa.

⚠️ **EL LARS BAJA A 16 % EN FA, Y LA GUÍA DICE POR QUÉ** (pág. 40): sin contracción auricular el
strain de reservorio es sistemáticamente menor que en ritmo sinusal, así que el corte de 18 % no
sirve. Un LARS de 17 % es **positivo para la ASE 2025 y negativo para la BSE** sobre el mismo
paciente. No se unifican.

⚠️ **LA FIGURA 19 NO TIENE PSAP NI LAVi.** Su tercer criterio es la velocidad de la IT a secas
(la pág. 38 agrega el cuidado de no medirla tras un R-R corto, que la subestima). El volumen
auricular no aparece en ninguno de los dos pasos.

⚠️ **UNA ERRATA DE LA PROSA, DECLARADA.** La pág. 37 escribe «When ≤ 3 are negative, LVFP are
considered normal», que con cuatro criterios es la condición contraria a la que puede querer
decir; la figura escribe **«≥3 criteria negative»**. Gana la figura. La misma prosa escribe la
onda E con `>` donde el encabezado de su propia sección y la figura escriben `≥ 100 cm/s`.

#### Licencia de acceso abierto — VERIFICADA EN EL PDF (2026-10-13)

Leida en el pie de la **pagina 1** del PDF, literal: «© The Author(s) 2024. Open Access  This
article is licensed under a **Creative Commons Attribution 4.0 International License**, which
permits use, sharing, adaptation, distribution and reproduction in any medium or format, **as long
as you give appropriate credit to the original author(s) and the source, provide a link to the
Creative Commons licence, and indicate if changes were made**. The images or other third party
material in this article are included in the article's Creative Commons licence, unless indicated
otherwise in a credit line to the material. […] To view a copy of this licence, visit
http://creativecommons.org/licenses/by/4.0/.»

**Si exige atribucion: si.** Las tres condiciones son credito al autor y a la fuente, enlace a la
licencia, e indicar si hubo cambios. Las imagenes del articulo —las Figuras 17, 18 y 19 entre
ellas— **estan incluidas** en esa licencia, porque ninguna lleva una linea de credito aparte.

⚠️ **O SEA QUE REPRODUCIR LA FIGURA SERIA LEGITIMO, Y AUN ASI EL DIBUJO DE LA APP ES PROPIO.** Lo
que la app dibuja tiene otra disposicion, otras palabras —no copia el literal de ninguna caja— y
los valores del paciente adentro, que el original no tiene. El pie de cada diagrama nombra la
figura, la pagina, la licencia y declara que es un redibujo, que cubre las tres condiciones.

#### Las tres figuras, caja por caja y flecha por flecha — RE-LEIDAS DE LA IMAGEN (2026-10-13)

Renderizadas a 200 dpi para dibujar el diagrama de la ventana. **No se movio ni un corte ni un
operador** respecto de lo registrado arriba: lo que esta lectura agrega es la TOPOLOGIA, que la
tabla de cortes no guarda.

**Figura 17 (pag. 36) — entrada «Normal LV systolic function».** De la banda de tres variables
salen TRES ramas: `2 or 3 criteria negative` (izquierda), `Only 2 criteria available: 1 positive and
1 negative` (centro) y `2 or 3 criteria positive` (derecha). La del centro baja a
`Assess LA strain: pump strain >=14% OR reservoir strain >=30%`; su **si** va al paso del e' y su
**no** a `LARs <18%`, cuyo **si** va a la casilla roja y cuyo **no** va a
`Assess supplementary parameters`, de donde `>=1 positive` va a la roja y `No` al paso del e'. El
paso del e' (`Assess relaxation by age-specific e'`) tiene dos salidas: `Normal e'` →
**Normal diastolic function** y `e' <LLN` → **Impaired diastolic function with normal filling
pressures**, que a su vez apunta a una caja de eco de esfuerzo. La rama derecha va directo a
**Impaired diastolic function with elevated filling pressures**. ⚠️ **No hay ninguna caja de
indeterminada dibujada**: ese estado sale de la prosa del folio 36.

**Figura 18 (pag. 38).** Entrada `LVEF <50% OR GLS <16% OR known myocardial disease` →
`Diastolic function is impaired, assess filling pressure` → la misma banda de tres variables con
las mismas tres ramas. La del centro baja a `Assess LA strain` → `LARs <18% OR LAPs <8%` (**si** →
roja) → `LARs >=24% OR LAPs >=14%` (**si** → normal) → `Assess supplementary parameters` (cuatro
criterios; `>=1 positive` → roja, `No` → normal). **No hay paso del e'** y **no hay caja de
indeterminada dibujada**.

**Figura 19 (pag. 39).** Encabezado `Atrial Fibrillation / For use in all AF patients, irrespective
of LV systolic function / Heart rate <100 bpm; ideally use index beat method`. Banda `STEP 1` con
sus cuatro criterios y tres salidas: `>=3 criteria negative`, `Insufficient STEP 1 criteria for
decision` y `>=3 criteria positive`. La del medio baja a la banda `STEP 2`, que tiene sus tres
salidas: `>=2 STEP 2 criteria negative`, `Insufficient STEP 2 criteria` y `>=2 STEP 2 criteria
positive`. Las casillas finales son **Normal filling pressures**, **Indeterminate filling
pressures** e **Impaired diastolic function with elevated filling pressures**.
⚠️ **LA BANDA DEL PASO 2 ES MAS ANGOSTA QUE LA DEL PASO 1, Y NO ES UN DETALLE DE MAQUETA**: las dos
flechas largas —la de «>=3 negativos» y la de «>=3 positivos»— bajan POR FUERA de ella hasta sus
casillas. Si se dibuja con las dos bandas del mismo ancho, esas dos lineas cruzan por encima del
paso 2 y el diagrama dice que pasaron por ahi.

### `aseDiast2016` — ASE/EACVI 2016, RITMO SINUSAL · Figura 8 del folio 290 (verificada 2026-10-12)

**Documento.** Nagueh SF y cols., «Recommendations for the Evaluation of Left Ventricular Diastolic
Function by Echocardiography: An Update from the ASE and the EACVI», *J Am Soc Echocardiogr*
2016;29:277-314. Ruta en disco:
`~/Desktop/EcoSmart_Biblioteca_Fuentes/02_Diastolica/LV-Diastolic-Function-ASE-EACVI-2016.pdf`
(38 páginas). **Regla de folio: folio = página 1-based del PDF + 276.** Comprobada en el pie
impreso de cinco páginas (PDF 1 → 277, PDF 2 → 278, PDF 14 → 290, PDF 15 → 291, PDF 16 → 292), no
por aritmética.

⚠️ **SON DOS ALGORITMOS Y ESTÁN EN LA MISMA FIGURA.** El pie de la Figura 8 (folio 290) los separa
con todas las letras: «(A) Algorithm for diagnosis of LV diastolic dysfunction in subjects with
normal LVEF. (B) Algorithm for estimation of LV filling pressures and grading LV diastolic function
in patients with depressed LVEFs and patients with myocardial disease and normal LVEF after
consideration of clinical and other 2D data.» La figura se leyó **renderizada a 230 dpi**, no sólo
por texto extraído: el orden de lectura del PDF mezcla las cajas de las dos mitades.

#### El corte entre FEVI normal y deprimida — folio 285

La guía lo escribe una sola vez y con número: «patients with normal LVEF (**≥50%**)». Verificado en
la imagen de esa línea, porque el extractor de texto convierte el `≥` en `$`. En la app es
`UMBRAL_FEVI_NORMAL`, que ya valía 50 y gobierna la banda de la FEVI en toda la suite.

#### Figura 8A — FEVI normal · diagnóstico de disfunción diastólica

| Variable | Corte | Operador |
|---|---|---|
| E/e′ promedio | > 14 | `>` |
| e′ anular | septal < 7 cm/s **o** lateral < 10 cm/s | `<` los dos |
| Velocidad de la IT | > 2,8 m/s | `>` |
| Volumen indexado de la AI | > 34 ml/m² | `>` |

**Regla de conteo, con el denominador que importa (folio 281, repetido en su Key Point 2):** «LV
diastolic function is normal if more than half of the **available** variables do not meet the cutoff
values. LV diastolic dysfunction is present if more than half of the available parameters meet these
cutoff values. The study is inconclusive if half of the parameters do not meet the cutoff values.»

**Las tres casillas de la figura, con su nombre exacto:** `Normal Diastolic function`,
`Indeterminate` y `Diastolic Dysfunction`. **Ninguna lleva grado**, y no hay flecha de la tercera
hacia la 8B.

⚠️ **EL DENOMINADOR ES «LAS DISPONIBLES» Y LA GUÍA LO EJEMPLIFICA CON TRES.** Folio 281: «a
60-year-old patient with a septal e′ velocity of 6 cm/sec, septal E/e′ ratio of 10, LA maximum volume
index of 30 mL/m², but no recorded TR signal has normal diastolic function». Tres disponibles, una
positiva → menos de la mitad → normal.

⚠️ **LA 8A NO TIENE ATAJOS DE FLUJO MITRAL.** La E/A y la onda E no son insumos suyos por ninguna
puerta: son el primer paso de la 8B.

#### Figura 8B — FEVI deprimida (o enfermedad miocárdica) · presión de llenado y grado

**Paso 1, flujo mitral.** `E/A ≤ 0.8 + E ≤ 50 cm/s` → LAP normal, grado I · `E/A ≤ 0.8 + E > 50 cm/s`
**o** `E/A > 0.8 - <2` → al paso 2 · `E/A ≥ 2` → ↑LAP, grado III.
⚠️ **Los dos operadores del atajo son INCLUSIVOS (`≤` y `≥`)**, a diferencia de los cuatro criterios,
que son estrictos. No es teórico: un E/A de 0,800 se alcanza con enteros (E 40 / A 50) y una E de
50,0 clavada es el valor que más se tipea.

**Paso 2, tres criterios:** `Average E/e' > 14` · `TR velocity > 2.8 m/s` · `LA Vol. index > 34 ml/m²`.

**Las cuatro salidas de la caja, textuales:**

| Situación | Casilla de la figura |
|---|---|
| 2 de 3 o 3 de 3 positivos | `↑ LAP · Grade II Diastolic Dysfunction` |
| 2 de 3 o 3 de 3 negativos | `Normal LAP · Grade I Diastolic Dysfunction` |
| Sólo 2 disponibles: 1 positivo y 1 negativo | `Cannot determine LAP and Diastolic Dysfunction Grade` |
| Sólo 1 de 3 disponible | el pie: `LAP indeterminate if only 1 of 3 parameters available` |

⚠️ **«1 POSITIVO SOBRE TRES» ES LA RAMA DE «2 DE 3 NEGATIVOS», Y LA PROSA LO ESCRIBE DOS VECES.**
Folio 286: «If all three parameters are available for interpretation and only one of three meets the
cutoff value, then LAP is normal and there is grade I diastolic dysfunction.» Key Point 5 del folio
287: «If only one of three available variables meets the cutoff value, then LAP is normal and grade I
diastolic dysfunction is present. In case of 50% discordance or with only one available variable,
findings are inconclusive to estimate LAP.»

⚠️ **EL MISMO NUMERADOR CON OTRO DENOMINADOR CAMBIA DE CASILLA:** 1 y 1 sobre DOS disponibles es
«cannot determine»; 1 sobre TRES es grado I.

⚠️ **LA 8B NO MIRA EL e′ POR NINGUNA PUERTA.** Sus insumos son el flujo mitral y los tres criterios.

⚠️ **NO HAY NINGÚN CORTE DE «e′ PROMEDIO».** El folio 281 da septal < 7 y lateral < 10, y nada más.
El `e' promedio < 8` que la app usaba de desempate no está en este documento.

#### El S/D venoso pulmonar — tres compuertas, no una

Pie de la Figura 8 (folio 290): «Pulmonary vein S/D ratio <1 applicable to conclude elevated LAP in
patients with **depressed LV EF**». Folio 286: «In patients in whom **one of the three main criteria
is not available**, the ratio of pulmonary vein peak systolic to peak diastolic velocity ... **< 1**
supports the presence of elevated LV filling pressures». Key Point 6 del folio 287 repite las dos.
Y el folio 287 dice por qué no con FEVI normal: «Because the pulmonary venous S/D ratio often is <1
in healthy young individuals, this index is of little value in patients with normal LVEF».

⚠️ **SÓLO HABLA DEL LADO POSITIVO.** «A ratio < 1 is consistent with increased LAP»; del ≥ 1 no dice
nada, así que un «>1» no es un criterio negativo.

#### El E/e′ por sitio — folio 281, REGISTRADO Y NO APLICADO

«It is recognized that at times only the lateral e′ or septal e′ velocity is available and clinically
valid and in these circumstances a **lateral E/e′ ratio > 13** or a **septal E/e′ > 15** is
considered abnormal.» La app compara el cociente de un anillo solo contra el corte del promedio
(> 14). Está declarado en `docs/PENDIENTES.md` → A1 y **no se tocó**: es un umbral clínico.

#### El TDE y el TRIV — NO ENTRAN EN NINGUNO DE LOS DOS ALGORITMOS

Censo de los dos PDF completos: en la página de la Figura 8 (folio 290) **no aparece ni una vez** la
palabra `DT`, `IVRT` ni `deceleration`. Todas las menciones de IVRT del documento caen en poblaciones
especiales —FA, estenosis mitral, IM, miocardiopatía restrictiva, taquicardia sinusal— y en la
Tabla 6 del folio 296, que es otra cosa. Del TDE, el folio 286 dice lo contrario de usarlo como paso:
con E/A ≥ 2 y DT > 160 ms por una E > 120 cm/s, «the writing group recommends using **only the E/A
ratio** in the classification scheme».

#### Lo que la guía NO dice, y la orden preguntaba

- **Un paciente con FEVI normal y disfunción diagnosticada por la 8A NO se gradúa con la 8B.** No
  hay flecha entre las dos casillas ni frase que lo mande. La condición de entrada a la 8B es la
  **enfermedad miocárdica**, que es un juicio clínico sobre datos 2D, no el resultado de la 8A.
- **El algoritmo no está validado**, y lo declara: folio 286, «The proposed algorithm is based on
  expert consensus and has not been validated.»

#### La comparativa, como fuente secundaria

`~/Desktop/EcoSmart_Biblioteca_Fuentes/COMPARATIVA_funcion_diastolica_2016_2024_2025.md` **coincide
con el original en todo lo verificado acá**: los dos algoritmos y su población, los cuatro cortes de
la 8A, los tres de la 8B, los dos atajos con sus operadores, la regla de conteo de las dos figuras,
el e′ que no vota en la 8B y el S/D sólo con FEVI deprimida. **Cero discrepancias.**

### `aseDiast2016` — ASE/EACVI 2016, FIBRILACIÓN AURICULAR · folio 295 (verificada 2026-10-12)

**Documento.** Nagueh SF y cols., *J Am Soc Echocardiogr* 2016;29:277-314. Ruta en disco:
`~/Desktop/EcoSmart_Biblioteca_Fuentes/02_Diastolica/LV-Diastolic-Function-ASE-EACVI-2016.pdf`
(38 páginas). **Regla de folio: folio = página 1-based del PDF + 276** (PDF 7 → 283, PDF 19 →
295).

⚠️ **ESTA GUÍA NO TIENE ALGORITMO DE FA, Y ESO ES EL HALLAZGO.** Su sección E del folio 295
enumera parámetros «sugestivos» de presión de llenado elevada y **no da ninguna regla de conteo**
ni figura de decisión para la fibrilación auricular. Las Figuras 24-27 que cita son ejemplos de
registros, no algoritmos.

| Parámetro | Corte | Condición que la guía le pone |
|---|---|---|
| Velocidad de la IT | **> 2,8 m/s** | Key Point 1, sin condición |
| TDE mitral | **≤ 160 ms** | Key Point 2: **con FEVI deprimida** |
| Aceleración pico de la onda E | ≥ 1.900 cm/s² | Key Point 3: «en pacientes con chorro de IT incompleto» |
| TRIV | ≤ 65 ms | ídem |
| TD de la onda D de la vena pulmonar | ≤ 220 ms | ídem |
| E/Vp | ≥ 1,4 | ídem |
| E/e' | **≥ 11** | ídem. **No especifica el sitio** |

Cierra pidiendo promediar varios ciclos con intervalos R-R apareados para la E y la e', y anota
que la menor variabilidad del llenado mitral con el ciclo acompaña a la presión elevada.

**Tres de esos siete no tienen campo en esta app** —la aceleración de la onda E, el TD de la onda
D venosa y el E/Vp— y quedan declarados no evaluables, con el motivo en su propio rótulo.

#### Las contradicciones internas, declaradas

La ASE 2025 **se contradice consigo misma en cuatro cortes**, y no es una lectura: los dos signos
están impresos en el mismo documento.

| Corte | Figura del algoritmo | Texto / tabla | Qué usa la app |
|---|---|---|---|
| e' septal / lateral / promedio | Fig 2 y 3 (553-554): **≤6 / ≤7 / ≤6,5** | Key Point 2 (553) y Tabla 6 (553): `<` | **la figura** |
| LARS | Fig 2 y 3: **≤18 %** | prosa del 553: `<18 %` (el 554 vuelve a escribir `≤18 %` dos veces) | **la figura** |
| E/e' | Fig 3 (554): **≥14** (y ≥15 / ≥13 por sitio) | Fig 2 (553), prosa del 553 y Tabla 7 (557): `>14` | **la Figura 3** |
| Velocidad de la IT | Fig 3 (554): **≥2,8** | Fig 2, Tabla 7 (557) y Fig 8 (563): `>2,8` | **la Figura 3** |

**Criterio de la app, escrito en el comentario de cada constante:** gana **la figura del algoritmo
que la app ejecuta**, que es la **Figura 3** — lo que la app publica es presión de llenado y grado,
que es el producto de la Figura 3 y no el de la Figura 2.

#### Dos subsunciones que son álgebra, no observaciones

1. **El e' promedio ≤6,5 nunca decide solo con los dos anillos.** Para que (ep+el)/2 ≤ 6,5 con
   ep > 6 y el > 7 haría falta una suma ≥ 13,02, o sea un promedio ≥ 6,51. Imposible.
2. **El E/e' promedio ≥14 tampoco, usando los tres cortes como alternativas.** Para cruzarlo con
   el septal < 15 y el lateral < 13 haría falta ep+el = E/7 siendo ep+el > E/15 + E/13 = 28E/195;
   y 1/7 = 195/1365 < 196/1365 = 28/195. **Imposible por 1/1365.**

Las dos están medidas en `scripts/_probe_diast2025.mjs` y quedan declaradas en el código.

#### Lo que NO se usó de este documento

El **estudio de validación** `New-algorithm-for-estimating-left-ventricular-filling-pressure.
Circ-2025.pdf` de la misma carpeta **no se abrió ni se citó**: es un estudio, no una guía.


### Las EXCLUSIONES de los algoritmos de función diastólica — LAS TRES GUÍAS (verificadas 2026-10-14)

Leídas en el texto COMPLETO de cada PDF, con el folio comprobado y sin copia literal en la app. Las
tres escriben la MISMA lista para la válvula mitral, con diferencias de grado que están anotadas.

| Guía | Dónde lo dice | Qué excluye |
|---|---|---|
| **ASE 2025** | pie de la **Figura 3**, **folio 554** (PDF 18) | insuficiencia mitral **primaria grave**, estenosis mitral de **cualquier grado**, calcificación del anillo (**MAC**) **moderada o grave**; y, por su nota ¶, **reparación, reemplazo y TEER mitral**. Además, fuera de la mitral: fibrilación auricular, trasplante cardíaco, HTP no cardíaca, constricción pericárdica y asistencia ventricular |
| **BSE 2024** | pie de la **Figura 17**, **pág. 36** | *«severe MR/MS or MAC or MV replacement or repair»* |
| **BSE 2024** (FA) | pie de la **Figura 19**, **pág. 39** | cardiopatía congénita compleja, trasplante, hepatopatía terminal, **estenosis mitral o MAC que produzca estenosis mitral significativa**, **prótesis mitral**, estenosis aórtica severa, **insuficiencia mitral** o tricuspídea **severa**, y FA con frecuencia ventricular media en reposo **> 120 lpm** |
| **ASE/EACVI 2016** | **folio 286** (PDF 10), en prosa | *«significant mitral valve disease (at least moderate mitral annular calcification [MAC], any mitral stenosis or mitral regurgitation [MR] of more than moderate severity, mitral valve repair or prosthetic mitral valve)»*, más fibrilación auricular, asistencia ventricular, bloqueo de rama izquierda y ritmo de marcapaso ventricular |

**Reglas de folio comprobadas en el pie impreso:** ASE 2025 = página del PDF **+ 536** · ASE/EACVI
2016 = página **+ 276** · BSE 2024 = la página del PDF, **sin offset** (se pagina por «Page N of
55»).

⚠️ **LA FIGURA 8 DE LA ASE 2025 —LA DE FIBRILACIÓN AURICULAR, FOLIO 563— NO REPITE LAS
EXCLUSIONES.** Su pie entero es *«Algorithm for estimation of mean LAP with atrial fibrillation.
BMI, Body mass index; Pulm, pulmonary.»*, censado el PDF completo. Por eso la app cita igual la
Figura 3 en los dos ritmos de esa guía: es donde la guía lo dice.

⚠️ **Y LA FIGURA 18 DE LA BSE —la vía de función sistólica deprimida, pág. 38— NO LISTA LAS
EXCLUSIONES MITRALES.** Su pie nombra *«LBBB, RV apical pacing or resynchronisation pacing (CRT);
LV assist devices»*, y nada más. Es la Figura 17 la que las escribe para el ritmo sinusal.

⚠️ **LA ASE 2025 EXCLUYE LA ESTENOSIS MITRAL DE CUALQUIER GRADO Y LA BSE SÓLO LA SEVERA.** La app
avisa con **cualquier** estenosis consignada, que es el lado conservador y el de la guía más nueva.
Lo mismo con la MAC: la ASE y la 2016 piden «moderada o al menos moderada» y la app no tiene campo
de anillo —lo más cercano es la morfología «Calcificada», que describe la VALVA—, así que el motivo
se escribe con esas palabras y no con las de la guía.

⚠️ **LAS TRES EXCLUYEN LA PLASTIA O REPARACIÓN MITRAL Y LA ASE 2025 ADEMÁS EL TEER, Y LA APP NO LOS
PUEDE DETECTAR.** `vm_morf` tiene NUEVE opciones y ninguna es plastia, anuloplastia ni reparación —
censadas una por una el 2026-10-14. Queda en `docs/PENDIENTES.md` → X2.

### `aseVd2025` — ASE 2025, cavidades derechas (verificada 2026-10-12)

**Mukherjee M, et al. «Echocardiographic Assessment of the Right Heart: Guidelines and Standards
from the American Society of Echocardiography». J Am Soc Echocardiogr 2025;38(3):141-186.**
Ruta en disco, **abierta y leída**: `~/Desktop/EcoSmart_Biblioteca_Fuentes/03_VD_y_corazon_derecho/
Echocardiographic-assessment-of-Right-Heart.-JASE-2025.pdf` (46 páginas).

**Regla de folio: folio = página del PDF + 140.** Comprobada en el pie impreso de tres páginas
distintas, no por aritmética: PDF 5 → «Mukherjee, M et al 145», PDF 8 → «148 Mukherjee, M et al»,
PDF 18 → «158 Mukherjee, M et al».

> ⚠️ **No está en `IND_REFS`.** La clave `aseVd2025` es el nombre con el que este registro la
> identifica; el panel de Evidencia no la cita porque esta tanda no toca el panel. Si algún día se
> le cuelga una fila del panel, hay que registrarla ahí también.

#### Pared del VD (RVWT) — el corte y cómo se mide

| Dato | Valor | Dónde, literal |
|---|---|---|
| Normal | **< 5 mm** | Key Point del **folio 144**: «The normal value for RVWT is <5 mm» |
| Graduación | `< 0,5 cm` normal · `≥ 0,5 a ≤ 0,7` leve · `> 0,7 a ≤ 0,9` moderada · `> 0,9` severa | **Tabla 1, folio 145** («Summary of reference limits…»), fila `RVWT, cm` |
| Repetido | `< 0,5` normal / `≥ 0,5` anormal | **Tabla 6, folio 169** («RV diastolic function assessment»), bloque «Morphologic assessment» |

⚠️ **EL OPERADOR DEL HALLAZGO ES `≥` Y NO `>`.** La guía da el NORMAL (`< 5 mm`), así que a **5,0 mm
exactos ya está del lado anormal**. El recuerdo corriente de «> 5 mm» deja el 5,0 del lado normal, y
5 es un valor que se tipea entero.

**Cómo se mide** (folios 144 y 148, los dos textos coinciden y se complementan): vista **subcostal**,
en **telediástole**, cara **anteromedial de la pared libre**, a mitad de camino entre el anillo
tricuspídeo y los músculos papilares —el folio 148 lo dice como «el tercio inicial del VD entre el
anillo tricuspídeo y los papilares»—, **excluyendo trabéculas, músculo papilar y grasa pericárdica**.
Por 2D y/o **modo M**, con la salvedad de que «M-mode images can be confounded by the angle of
insonation». Si la subcostal es técnicamente difícil —pared libre fina y trabeculación prominente—,
la guía admite la **paraesternal eje largo**.

**Dos advertencias del documento, las dos en el folio 144:**
- el engrosamiento es **inespecífico**: también aparece en miocardiopatías infiltrativas y
  hereditarias, no sólo en HTP;
- **Recomendación 3: «RVWT should be reported if abnormal.»** Es el respaldo de que la hipertrofia
  entre al informe firmado aunque sea el único dato del VD cargado.

⚠️ **LA GUÍA NO ESCRIBE «HIPERTROFIA DEL VD» AL LADO DEL CORTE.** Lo que escribe es «increased
RVWT» / «abnormal». La equivalencia con RVH la hace el propio documento en otros lugares —la
Figura 4 del folio 172 («the right ventricle initially responds to increased afterload by
increasing RVWT») y el folio 173, que lista `RVH` entre los signos ecocardiográficos del grupo 1—,
y la palabra «hipertrofia» en la app es **decisión de Maicol**. **La app NO gradúa la pared** aunque
la Tabla 1 la gradúe: informa hipertrofia sí o no.

#### Índice de Tei / RV MPI — DOS cortes, uno por método

| Método | Normal | Graduación (Tabla 1, folio 145) |
|---|---|---|
| **DTI** (el campo de la app) | **< 0,55** → alterado `≥ 0,55` | `<0,55` · `≥0,55 a <0,62` · `≥0,62 a <0,70` · `≥0,70` |
| **Doppler pulsado** | **< 0,40** → alterado `≥ 0,40` | `<0,40` · `≥0,40 a <0,49` · `≥0,49 a <0,57` · `≥0,57` |

Literal del **folio 158**: «A normal RV MPI is <0.40 by the PW Doppler method and <0.55 by the TDI
method», repetido en el Key Point del **folio 159**.

⚠️ **LOS DOS CORTES NO SE UNIFICAN Y NO SE INTERCAMBIAN.** La propia guía explica por qué: «these
two methods result in different reference values due to inherent differences in acquisition and
time interval calculation, leading to only **moderate inter-method correlation**» (folio 158).
Aplicar el 0,40 a un valor medido por DTI mueve el corte un 27 %.

**Es ADIMENSIONAL** — nota al pie de la Tabla 3, **folio 156**: «RV MPI is a dimensionless index».
Por eso se tipea como cociente. ⚠️ El Key Point del folio 159 lo escribe como «<0.40 **ms**» y
«<0.55 **ms**»: es un error del documento, contradicho por su propia Tabla 3 y por la fórmula
—`(IVRT + IVCT)/ET`, un cociente de tiempos—.

**Fórmulas** (folio 158): `RV MPI = (IVRT + IVCT)/ET` o `RV MPI = (TCO − ET)/ET`, con TCO el
intervalo de cierre-apertura tricuspídeo. Por Doppler pulsado el ET sale del TSVD y el TCO del
llenado tricuspídeo o del jet de IT —**imágenes distintas, así que la guía pide latidos con R-R
parecidos**—; por DTI los tres intervalos salen de **un solo latido** pulsando el anillo
tricuspídeo lateral.

#### Las advertencias del Tei — folio 159

Todas en el mismo párrafo, y es el respaldo del cartel ámbar de la app:
- **Dependencia de la carga.** Precarga aumentada y congestión derecha («such as fluid overload»)
  **alargan** IVCT e IVRT y **SUBEN** el índice; la precarga reducida los acorta; la HTP y la
  poscarga aumentada también lo suben **«regardless of RV systolic function»**.
- **«Severe TR may decrease IVRT without affecting IVCT.»** O sea: con IT severa el índice se va
  hacia el lado tranquilizador. Es por esto que el cartel de la app sale **también con un Tei
  normal**: lo que se advierte es la validez de la medición, no la dirección del veredicto.
- **«Varying R-R intervals, such as in patients with atrial fibrillation (AF), can lead to variable
  ET and TCO measurements.»** El sujeto de la advertencia es el **R-R variable**; la FA es el
  ejemplo que la guía da.
- **Recomendación 1:** «Although RV MPI is a practical tool with prognostic value in PH, it is **not
  recommended as the sole quantitative method** for evaluating RV function, because of load
  dependency.»

⚠️ **LO QUE LA GUÍA NO DICE: no habla de «seudonormalización del Tei con presión de la AD
elevada».** Barrido del PDF completo buscando `Tei`, `MPI`, `myocardial performance`, `wall
thickness`, `RVWT`, `RVH` y `hypertroph` → ninguna coincidencia dice eso. Para la congestión
derecha describe lo **contrario** (el índice sube). La app no lo afirma, y el cartel nombra sólo
las dos advertencias que la guía escribe Y la app puede detectar: **IT severa** (`it_grado === '4'`)
y **ritmo irregular** (`diast_ritmo === 'fa'`).

#### Lo que NO se usó de este documento

La Tabla 1 trae los límites de **todo** el corazón derecho —dimensiones de AD, RVOT, áreas,
volúmenes 3D, TAPSE, S′, FAC, FEVD 3D, strain, E/A, e′/a′, E/e′, TDE, TRV, PSVD, PAD, AccT— y
**esta tanda no tocó ninguno**: los cortes que la app ya aplica para TAPSE (17 mm), S′ (9,5 cm/s) y
FAC (35 %) vienen de la ASE 2015 y **no se compararon ni se movieron**. La **Tabla 6 del folio 169**
(función diastólica del VD) tampoco se usó más allá de confirmar el corte de la pared: los cortes
diastólicos de la app salen de la ASE 2010 y cambiarlos es otra tanda. Queda en
`docs/PENDIENTES.md`.

### `escErs2022` — ESC/ERS 2022, hipertensión pulmonar (verificada 2026-10-15)

**Humbert M, Kovacs G, Hoeper MM, et al. «Guía ESC/ERS 2022 sobre el diagnóstico y el
tratamiento de la hipertensión pulmonar».** Ruta en disco, **abierta y leída**:
`~/Desktop/EcoSmart_Biblioteca_Fuentes/03_VD_y_corazon_derecho/Humbert_2022_Hipertension_Pulmonar.pdf`
(129 páginas).

**Regla de folio: folio = página del PDF − 1.** Comprobada en el pie impreso: PDF 29 → «28»,
PDF 42 → «41».

⚠️ **ES LA TRADUCCIÓN ESPAÑOLA Y EL ORIGINAL INGLÉS NO ESTÁ EN LA BIBLIOTECA**, censados los 70
PDF. Este archivo ya documenta que la traducción de la SEC se comió una palabra en la ESC/EACTS
2025 y dio vuelta un hallazgo entero. Acá lo que se cita son **números y nombres de columna**, no
una frase de wording, y los dos cortes que la app aplica (`> 1,0` y `< 0,55`) están además
confirmados por la **ASE 2025**, que es un documento independiente y en inglés. Aun así: antes de
cerrar un hallazgo de REDACCIÓN sobre esta guía hay que conseguir la inglesa.

#### Tabla 10, folio 28 — «Signos ecocardiográficos adicionales indicativos de hipertensión pulmonar»

Las tres columnas se leyeron **por coordenadas** (`pdfplumber`, `x0` de cada palabra) y no por el
orden en que el extractor devuelve el texto: los encabezados caen en x≈316 (A), x≈389 (B) y x≈467
(C), y cada renglón se asignó a su columna por esa x. Sin eso, el orden de lectura mezcla las tres.

| Categoría | Signo | Corte y operador |
|---|---|---|
| **A · Ventrículos** | Diámetro basal VD/VI o cociente del área | **> 1,0** |
| **A · Ventrículos** | Aplanamiento del septo interventricular | IEVI > 1,1 en sístole y/o diástole |
| **A · Ventrículos** | **Cociente TAPSE/PAPs** | **< 0,55 mm/mmHg** |
| **B · Arteria pulmonar** | TA del TSVD | < 105 ms y/o muesca mesosistólica |
| **B · Arteria pulmonar** | Regurgitación pulmonar diastólica temprana | > 2,2 m/s |
| **B · Arteria pulmonar** | **Diámetro de la AP** | **> diámetro de la RAÍZ AÓRTICA** |
| **B · Arteria pulmonar** | **Diámetro de la AP** | **> 25 mm** |
| **C · VCI y AD** | Diámetro de la VCI | > 21 mm con colapso inspiratorio disminuido |
| **C · VCI y AD** | Área de la AD telesistólica | > 18 cm² |

La nota ^a de la tabla: tienen que estar presentes signos de **al menos dos categorías** para
mover el nivel de probabilidad (concuerda con `nCat >= 2` de `_htp2022Core`).

⚠️ **EL COCIENTE TAPSE/PAPs ES DE LA CATEGORÍA A Y LA APP LO CUENTA EN LA C.** Medido por
coordenadas: «Cociente TAPSE/PAPs < 0,55 mm/mmHg» arranca en **x0 = 316**, la columna de
«A: Ventrículos»; los dos renglones del diámetro de la AP arrancan en **x0 = 389**, la de
«B: Arteria pulmonar». En `_htp2022Core` el cociente está dentro de `catC`, junto a la VCI y el
área de la AD, y el rótulo de la pantalla de Avanzado lo dice («C · VCI / AD … TAPSE/PSAP < 0.55»).
**NO se corrigió**: mover un signo de categoría cambia `nCat` en las escenas donde A ya es positiva
y C lo es sólo por el cociente, o sea cambia la **probabilidad de HTP publicada**, que es una regla
de integración clínica. `docs/PENDIENTES.md` → **G1-1**.

⚠️ **«RA» EN ESA TABLA ES LA RAÍZ AÓRTICA, NO LA AURÍCULA DERECHA.** La lista de abreviaturas del
pie lo escribe: «AD: aurícula derecha; … **RA: raíz aórtica**». O sea que la comparación que la
guía pide es **arteria pulmonar contra raíz aórtica**. En la app la raíz aórtica es **`ao_sin`**
(«Ao sinusal», pestaña AI/VI, acordeón `sacc-aorta`); los otros dos segmentos de ese bloque son
`ao_st` (sinotubular) y `ao_tub` (tubular/ascendente), y en el módulo de ETE/TAVI están además
`ete_tavi_sv` (seno de Valsalva), `ete_tavi_ust` y `ete_tavi_ao_asc`. **Esta tanda no conecta
ninguna**: el campo nuevo del diámetro de la AP queda preparado y la comparación la hace el prompt
de HTP.

#### Folio 41 — tabla de estratificación de riesgo en hipertensión arterial pulmonar

| Riesgo | TAPSE/PAPs |
|---|---|
| Bajo | **> 0,32 mm/mmHg** |
| Intermedio | **0,19 – 0,32 mm/mmHg** |
| Alto | **< 0,19 mm/mmHg** |

⚠️ **ACÁ ESTÁ EL 0,32 QUE LA PANTALLA DE TEP USA, Y NO ES UN CRITERIO DE TEP.** `calcTEP` publica
«TAPSE/PSAP N — conservado (>0.32)». El número existe y está publicado, pero su fuente lo define
como el **umbral de BAJO RIESGO en hipertensión arterial pulmonar**, no como un signo de
tromboembolia. Por eso **no se agregó la frase «probabilidad de TEP»** que la orden ofrecía: sería
atribuirle al 0,32 un significado que ninguna fuente leída le da. Es la PARADA declarada de esa
parte. `docs/PENDIENTES.md` → **G1-2**.

⚠️ **EL 0,36 NO APARECE EN ESTA GUÍA.** Barrido del PDF completo buscando `0,36`: cero
coincidencias. La **ASE 2025, folio 180**, escribe sin embargo «The ESC/ERS guidelines recommend a
TAPSE/PASP <0.36 mm/mmHg as suggestive of PH, with a ratio of <0.19 mm/mmHg indicating a 1-year
mortality risk of >20%»: la segunda mitad sí está en esta tabla (el 0,19); la primera no se
encontró en la traducción española. Queda declarado y el corte de 0,36 que aplica la app se
sostiene en la literatura de insuficiencia cardíaca (abajo), no en esta guía.

### `aseVd2025` — lo que esta tanda (G1) le agregó

Misma fuente y misma regla de folio que la entrada de más arriba (**folio = página del PDF + 140**).

#### Pared del VD — la GRADUACIÓN, que hasta hoy estaba leída y no aplicada

**Tabla 1, folio 145**, fila `RVWT, cm`. Leída del texto extraído con la codificación que esa
fuente usa (**`$` = `≥` y `#` = `≤`**, la misma trampa que este archivo ya documenta para la
Tabla 10 de la EAE/ASE 2009), y validada por una fila VECINA de la misma tabla que la tanda
anterior ya había leído **renderizando**: `TissueDopplerRVMPI <0.55 $0.55to<0.62 $0.62to<0.70
$0.70`, que coincide exactamente con lo registrado entonces.

| Grado | Valor (cm, como lo imprime la tabla) | En mm, que es la unidad del campo |
|---|---|---|
| Normal | `< 0,5` | **< 5** |
| Leve | `≥ 0,5 a ≤ 0,7` | **≥ 5 a ≤ 7** |
| Moderada | `> 0,7 a ≤ 0,9` | **> 7 a ≤ 9** |
| Severa | `> 0,9` | **> 9** |

⚠️ **COINCIDE EXACTAMENTE CON EL «5-7-9» QUE EL MÉDICO RECORDABA**, y la guía que lo publica es la
ASE 2025. **La ASE 2010 (Rudski) NO ESTÁ EN LA BIBLIOTECA** —censo de los 70 PDF—, así que no se
pudo cotejar con ella; la **ASE/EACVI 2015** (`Lang_2015_Cuantificacion_Cavidades.pdf` y
`Chamber-quantification...ASE-2015.pdf`) sí está y **no publica grados de RVWT**.

⚠️ **EL CORTE DE HIPERTROFIA NO SE MOVIÓ: sigue siendo `≥ 5 mm`**, que es el complemento exacto
del «normal < 5 mm» del Key Point del folio 144. La graduación entra **sólo en la fila del cuadro
de referencias**; el informe narrativo y el EN SUMA siguen diciendo «hipertrofia del ventrículo
derecho (pared de N mm)» y «HVD», sin grado, porque cambiar una frase del informe firmado no está
autorizado en esta orden. `docs/PENDIENTES.md` → **G1-3**.

#### FEVD por 3D — el corte

**Tabla 1, folio 145**, fila `3D RVEF, %`: normal **`> 45`**; leve `≤45 a <39`; moderada
`≤39 a ≥32`; severa `<32`.

⚠️ **LA APP APLICA SÓLO EL CORTE, NO LA GRADUACIÓN**, y es deliberado: lo que esta orden pide para
la FEVD es que su fila aparezca con el dato, no que gradúe. La fila dice normal `> 45 %` o
disfunción `≤ 45 %`. ⚠️ **Y EL OPERADOR ES `>` Y NO `≥`**: el comentario que vivía al lado del
campo decía «otro corte (≥45 %)» y la tabla escribe `>45`, así que **45,0 exactos están del lado
anormal**. Ese comentario no gobernaba nada —la FEVD no se evaluaba en ninguna parte— y se
corrigió. `docs/PENDIENTES.md` → **G1-4**.

#### Relación VD/VI

**Tabla 8, folio 173**, fenotipo «Group 1 Pre-capillary pulmonary arterial hypertension»:
*«Dilated right heart: **RV/LV >1**, dilated RA (≥19 cm²), RVH»*. Coincide con la categoría A de
la Tabla 10 de la ESC/ERS 2022 (`> 1,0`), que es el corte que `_htp2022Core` ya aplicaba.

⚠️ **CONVIVE CON EL `≥ 0,9` DE LA PANTALLA DE TEP Y NO SE UNIFICAN.** Son dos campos distintos y
dos preguntas distintas: `vd_vi` (pestaña VD/AD) alimenta la probabilidad de HTP con el `> 1,0` de
las dos guías de arriba, y `tep_vdvi` (pantalla de TEP) alimenta el puntaje de sobrecarga aguda
con `≥ 0,9`. La cascada de `calcTEP` ya usa `tep_vdvi` primero, después `vd_bas/ddfvi` y sólo al
final `vd_vi`. **No se tocó ninguno de los dos.** `docs/PENDIENTES.md` → **G1-5**.

#### Diámetro de la arteria pulmonar

**Tabla 1, folio 145**, fila `PA, cm`: normal **`< 2,5`**; leve `≥2,5 a ≤3,0`; moderada
`>3,0 a ≤3,5`; severa `>3,5`. Y **Tabla 8, folio 173**: *«Dilated PA >25 mm»*.
Coincide con el `> 25 mm` de la Tabla 10 de la ESC/ERS 2022.

⚠️ **EL CAMPO NUEVO NO APLICA NINGUNO DE ESOS CORTES, Y ES LA ORDEN.** `ip_ap_diam` es un dato de
entrada: no vota el grado de la insuficiencia pulmonar, no cambia ningún texto y no tiene fila de
referencia. Lo único que lleva es una **banda de plausibilidad `[5, 80] mm`**, que no es un
criterio: el piso en 5 caza el diámetro tipeado en CENTÍMETROS —2,5 por 25— y el techo en 80 deja
entrar con margen el aneurisma de arteria pulmonar, muy por encima del `>3,5 cm` que la tabla
llama severo. Es el mismo criterio y el mismo trato que `VD_NUEVOS_BANDA` y que
`ET_BANDA_INSUMO.tsvd_diametro` (`[5, 60]`).

#### TAPSE/PSAP — el cociente, sus cortes y lo que cada fuente dice

| Qué | Valor | Dónde, leído en el original |
|---|---|---|
| Signo de HTP, categoría A | **< 0,55 mm/mmHg** | ESC/ERS 2022, **Tabla 10, folio 28** |
| Sanos | **0,5 – 0,7 mm/mmHg** | ASE 2025, **folio 152** |
| Desacoplamiento VD-AP y mayor mortalidad, en HTP | **0,3 – 0,4 mm/mmHg** | ASE 2025, **folios 152 y 173** |
| Sugestivo de HTP, atribuido a la ESC/ERS | **< 0,36 mm/mmHg** | ASE 2025, **folio 180** |
| Mortalidad a 1 año > 20 % | **< 0,19 mm/mmHg** | ASE 2025, **folio 180**; ESC/ERS 2022, **folio 41** |
| Riesgo en HAP: bajo / intermedio / alto | **> 0,32 · 0,19–0,32 · < 0,19** | ESC/ERS 2022, **folio 41** |

Literal del folio 152 (ASE 2025): *«the TAPSE/PASP ratio generally falls within the range of
0.5–0.7 mm/mmHg … However, in PH, a TAPSE/PASP ratio in the range of 0.3-0.4 mm/mmHg is associated
with RV-PA uncoupling as validated by pressure-volume loops and is linked to an increased mortality
risk.»* Y su Recomendación del folio 152: *«TAPSE/PASP ratio is a noninvasive physiologic index of
RV-PA coupling that reflects RV contractile response to pulmonary afterload.»*

**Los tres tramos que la app publica** (decisión de Maicol) y lo que respalda a cada uno:

| Tramo | Texto de la app | Respaldo |
|---|---|---|
| `< 0,36` | «mal pronóstico en IC con FEVI reducida y preservada» | ver el párrafo de abajo |
| `≥ 0,36 y < 0,55` | «elemento de probabilidad para HTP» | ESC/ERS 2022, Tabla 10, folio 28 (`< 0,55`) |
| `≥ 0,55` | «acoplamiento VD-AP normal» | el complemento del anterior, y los 0,5–0,7 de sanos del folio 152 |

⚠️ **EL 0,36 EN INSUFICIENCIA CARDÍACA NO SE PUDO LEER EN SU FUENTE PRIMARIA, Y HAY QUE DECIRLO.**
El origen del corte es **Guazzi M, Bandera F, Pelissero G, et al. «Tricuspid annular plane systolic
excursion and pulmonary arterial systolic pressure relationship in heart failure: an index of right
ventricular contractile function and prognosis». Am J Physiol Heart Circ Physiol 2013;305:H1373-
H1381** (cohorte mixta de 293 pacientes), y el metaanálisis **Heart Fail Rev 2024 (PMC10904417)**
reporta que con ese corte el cociente se asocia de forma independiente con la mortalidad por
cualquier causa (HR ajustado agrupado 2,84) y que la observación vale en FEVI reducida y en FEVI
preservada. **Ninguno de los dos está en la biblioteca del Escritorio**: el metaanálisis se leyó en
línea y el original de Guazzi sólo a través de él. Por la regla de la casa —«verificada» = texto
completo leído, con documento, año, tabla y página— **el 0,36 en IC NO está verificado al estándar
del repo**, y por eso la tarjeta ⓘ **no lo cita**: cita sólo lo que salió de los dos PDF.
El número que la app aplica no se inventó acá —está publicado y la ASE 2025 lo nombra en su folio
180—, pero la ATRIBUCIÓN clínica de ese tramo queda declarada. `docs/PENDIENTES.md` → **G1-6**.

⚠️ **LOS OTROS TRES USOS QUE LA ORDEN PEDÍA NO ENTRARON EN LA TARJETA, por lo mismo**: el corte de
**IC con fracción levemente reducida** (la orden decía «alrededor de 0,46»; el metaanálisis de 2024
registra **0,34** para ese fenotipo, de Rosa 2020, así que además el número de la orden no se
confirma), el de **terapia de resincronización** (≈ 0,45) y la **mediana de 0,406** de la
reparación o reemplazo tricuspídeo por catéter. Los tres aparecen en resúmenes y en títulos, y
ninguno se leyó en su texto completo. `docs/PENDIENTES.md` → **G1-7**.

### Parámetros complementarios de la función diastólica (verificados 2026-10-12)

Esta entrada cubre lo que la tanda del 2026-10-12 leyó de los **tres** documentos a la vez: el
**S/D venoso pulmonar**, los **parámetros suplementarios** de la ASE 2025 y el **E/e′ por sitio**
de la ASE/EACVI 2016. Los folios y los offsets son los de las entradas de cada guía más arriba
(ASE 2025 = página del PDF + 536 · ASE/EACVI 2016 = página + 276 · BSE 2024 = página).

#### El S/D venoso pulmonar — CINCO lecturas y DOS cortes

El mismo campo se lee con dos cortes distintos. Cada uno verificado en su original:

| Dónde vota | Guía · folio/página | Corte | Operador | Frase verificada |
|---|---|---|---|---|
| Segundo paso, **ritmo sinusal** | ASE 2025 · folio 554 | **≤ 0,67** | `<=` | prosa: «The corresponding value for pulmonary vein systolic velocity–to–diastolic velocity ratio of ≤0.67 is equal to ≤40% systolic filling fraction and is therefore recommended»; caja de la Figura 3: «Pulmonary Vein S/D ≤0.67 or LARS ≤ 18% or LAVi > 34 mL/m2» |
| **Fibrilación auricular** | ASE 2025 · folio 563, Figura 8 | **< 1** | `<` | caja del paso 2: «Pulm vein S/D ratio <1» |
| **FEVI reducida** (Figura 18) | BSE 2024 · pág. 37 | **< 1** | `<` | «In addition to Ar-A duration > 30 ms and L-wave velocity > 20 cm/s, **a PV S/D ratio < 1** and MV E deceleration time < 150 ms are accurate indicators of elevated LVFP … when LV systolic function is impaired» |
| **Fibrilación auricular** (Figura 19) | BSE 2024 · pág. 40 | **< 1** | `<` | «decreased LA compliance (common in AF) and increased LAP causes a reduction in PV D velocity, leading to **a reduction in the PV S/D ratio to below 1**» |
| **FEVI deprimida** | ASE/EACVI 2016 · folios 286, 287 y 290 | **< 1** | `<` | folio 286: «In patients in whom one of the three main criteria is not available, the ratio of pulmonary vein peak systolic to peak diastolic velocity … **< 1** supports the presence of elevated LV filling pressures»; Key Point 6 del folio 287: «In patients with depressed LVEFs, pulmonary vein S/D ratio may be used if one of the three main parameters is not available. A ratio < 1 is consistent with increased LAP»; pie de la Figura 8 del folio 290: «Pulmonary vein S/D ratio <1 applicable to conclude elevated LAP in patients with depressed LV EF» |

⚠️ **NINGUNO DE LOS CINCO CONTRADICE LO QUE PEDÍA LA ORDEN DE LA TANDA**, y el S/D de la FA de la
ASE 2025 se verificó explícitamente porque la orden lo nombraba como dudoso: la Figura 8 del folio
563 escribe `<1`, no `≤0,67`.

⚠️ **EL ≤ 0,67 NO SALE DE UN ESTUDIO DE CORTE, SALE DE UNA EQUIVALENCIA.** El folio 554 lo deriva
de la fracción de llenado sistólico: «a systolic filling fraction … of ≤40% has good accuracy in
identifying patients with elevated mean LAP. The corresponding value for pulmonary vein systolic
velocity–to–diastolic velocity ratio of ≤0.67 is equal to ≤40% systolic filling fraction».

⚠️ **Y EL MISMO FOLIO LIMITA SU USO EN DOS DIRECCIONES**: «The ratio is most reliable in patients
with LV systolic dysfunction and **should not be considered in normal subjects with normal
echocardiographic results**, when the ratio can be ≤ 0.67. In patients with normal LVEF, the ratio
can be >0.67 despite elevated LV filling pressures». La ASE/EACVI 2016 dice lo mismo en el folio
287 («Because the pulmonary venous S/D ratio often is <1 in healthy young individuals, this index
is of little value in patients with normal LVEF») y en el 286 («In healthy young people (<40 years
of age), pulmonary venous S/D ratio can be <1»). Esas dos salvedades son las que sostienen que la
Figura 8A de la ASE 2016 **no** mire el S/D, y no están implementadas como aviso: `docs/PENDIENTES.md`.

#### Los parámetros suplementarios de la ASE 2025 — folio 555 y nota ‡ de la Figura 3

**Dónde entran:** la caja del segundo paso de la Figura 3 (folio 554) dice «If none available or
reliable use Supplemental methods‡», y la prosa del folio 555 lo repite: «Supplemental Parameters:
these can be relied on **in the absence of the three parameters in the section above**».

**La nota ‡ de la Figura 3 (folio 554), literal y completa:** «PR end-diastolic velocity ≥ 2 m/s,
PA diastolic pressure ≥ 16 mm Hg, mitral inflow L-wave velocity ≥ 50 cm/s, Ar-A duration > 30 ms,
and/or a decrease in mitral E/A ratio of ≥50% with Valsalva maneuver.» Son CINCO.

| Suplementario | Folio | Corte | Operador | Estado en la app |
|---|---|---|---|---|
| Velocidad telediastólica de la IP | 555a y nota ‡ | **≥ 2 m/s** | `>=` | implementado (`ip_vtd`) |
| PAP diastólica | 555a y nota ‡ | **≥ 16 mmHg** | `>=` | implementado (el campo que publica `calcIP`) |
| Onda L del llenado mitral | 555b y nota ‡ | **≥ 50 cm/s** | `>=` | implementado (`onda_l`) |
| Ar−A **con** amplitud de la Ar | 555d · nota ‡ (sólo el Ar−A) | **> 30 ms** y **> 35 cm/s** | `>` los dos | implementado con AND |
| Caída de la E/A con Valsalva | 555e y nota ‡ | ≥ 50 % | `>=` | **NO**: la app no registra la maniobra |
| IM diastólica · terminación precoz | 555c | — | — | **NO**: son hallazgos de forma de onda, sin corte |

⚠️ **EL INCISO (a) SON DOS CAMINOS CON UN «or», NO UN PAR.** Literal: «An end-diastolic velocity
≥2 m/s **or** pulmonary artery (PA) diastolic pressure ≥16 mm Hg is consistent with elevated LAP in
the absence of pulmonary disease.»

⚠️ **LA NOTA ‡ Y EL INCISO (d) NO DICEN LO MISMO, Y LOS DOS TEXTOS ESTÁN IMPRESOS.** La nota ‡
nombra sólo «Ar-A duration > 30 ms»; el folio 555d escribe la condición entera: «This stage is
diagnosed on the basis of **a high amplitude (>35 cm/s) and long duration** of pulmonary vein Ar
velocity, **along with** an Ar-A duration >30 ms». La app exige el **AND**, que es lo que escribe la
prosa y es el lado conservador: pide más evidencia para afirmar presión elevada, no menos. Con el
criterio de la nota ‡ sola, un Ar−A de 31 ms con una Ar de 20 cm/s afirmaría presión elevada.

⚠️ **Y EL INCISO (d) DESCRIBE UN ESTADIO CON LA PAI MEDIA NORMAL.** Literal: «there is an early
stage when **LVEDP is elevated but mean LAP is normal**. This stage is diagnosed on the basis of…».
O sea que como marcador es de **LVEDP** y no de la PAI media, que es lo que la Figura 3 estima. Se
implementa igual porque la nota ‡ lo lista como suplementario de ESE algoritmo y porque el §12 del
folio 555 manda informar el aumento aislado de la LVEDP («An isolated increase in LVEDP should be
reported, as it predisposes patients to elevated mean LAP with exercise, faster heart rate, or
increased afterload»). Queda declarado en `docs/PENDIENTES.md`.

⚠️ **EL CORTE DE LA ONDA L ES ≥ 50 Y NO EL > 20 DE LA BSE.** El folio 555b lo escribe dos veces, y
las dos con `≥`: «leading to blood flow into the left ventricle with peak velocity ≥ 50 cm/s» y
«Therefore, the presence of an L-wave velocity ≥50 cm/s is an indicator of both impaired LV
relaxation and elevated LAP». El mismo inciso aclara de dónde viene el 40: «It was initially
described in normal healthy young individuals with bradycardia with peak velocity <40 cm/s».

⚠️ **EL §12 DEL FOLIO 555 OBLIGA A NOMBRARLOS EN EL INFORME CUANDO DECIDEN**: «LARS, pulmonary vein
S/D ratio or systolic filling fraction, mitral inflow A duration, pulmonary vein Ar duration, and/or
IVRT **should be included in the report if relied on** to arrive at the conclusions pertaining to
diastolic function grade and mean LAP». Lo que la app hace hoy es nombrarlos en la ventana del 🧭 y
en la `via`; en el informe firmado el único que se nombra es el de la BSE por `_bseDetalles`. Está
declarado en `docs/PENDIENTES.md`.

#### El E/e′ por SITIO de la ASE/EACVI 2016 — folio 281

**La oración entera, que es la que decide la lectura:** «It is recognized that **at times only the
lateral e′ or septal e′ velocity is available** and clinically valid and in these circumstances a
**lateral E/e′ ratio > 13 or a septal E/e′ > 15** is considered abnormal. **The latter sentence
applies to laboratories that acquire only septal or lateral velocities.**»

| Caso | Corte | Operador |
|---|---|---|
| Los **dos** anillos medidos | promedio **> 14** | `>` |
| **Sólo** el septal | septal **> 15** | `>` |
| **Sólo** el lateral | lateral **> 13** | `>` |

⚠️ **ES UN REEMPLAZO Y NO UN «OR DE TRES ALTERNATIVAS».** Las dos mitades de la regla están en la
misma oración —«at times only … is available»— y la frase que la cierra dice para quién es: el
laboratorio que no mide los dos anillos. **Con los dos anillos manda el promedio y nada más.**
La **ASE 2025 sí** los usa como alternativas simultáneas, y eso está impreso en su Figura 3 del
folio 554: «Increased E/e': septal ≥ 15 **or** lateral ≥ 13 **or** average ≥ 14». Son dos guías y
dos lecturas del mismo trío de números; no se unifican.

⚠️ **Y LOS OPERADORES TAMPOCO SON LOS MISMOS.** La ASE 2016 escribe los tres con `>` estricto
—«average E/e′ ratio > 14» en el enunciado de las cuatro variables y en el Key Point 1 del folio
281— y la Figura 3 de la ASE 2025 los escribe con `≥`. Un E/e′ de **14,00 exacto es NEGATIVO en la
ASE 2016 y POSITIVO en la ASE 2025**, y ese valor se alcanza con enteros (E 98 con e′ 7,0).

#### El e′ anular de la ASE/EACVI 2016, para no confundirlo con el E/e′

El mismo folio 281 da los cortes del **e′** (que es otra variable): «annular e′ velocity (septal
e′ < 7 cm/sec, lateral e′ < 10 cm/sec)», en **OR** entre los dos anillos y **sin corte de
promedio**. Ya estaba verificado en la entrada de `aseDiast2016`; se repite acá porque la cercanía
de los dos tríos de números es la trampa de esta zona.

#### El IMC en la fibrilación auricular — no es un corte nuevo

El `BMI > 30 kg/m2` del paso 2 de la Figura 8 (folio 563) ya estaba verificado. Lo que esta tanda
agrega no es un corte sino una lectura: **el operador es `>` estricto**, así que el 30 exacto es
negativo, y por eso el redondeo del IMC a un decimal es lo que hace que el paciente de 86,7 kg con
170 cm caiga del lado que la guía describe.

---
### `hfaPeff2019` — HFA-PEFF, Pieske et al. · ✅ **VERIFICADA EN EL ORIGINAL** (2026-10-14)

**Fuente primaria:** Pieske B, Tschöpe C, de Boer RA, Fraser AG, Anker SD, Donal E et al.
*How to diagnose heart failure with preserved ejection fraction: the HFA-PEFF diagnostic algorithm
— a consensus recommendation from the Heart Failure Association (HFA) of the European Society of
Cardiology (ESC).* **Eur Heart J 2019;40(40):3297-3317**, DOI 10.1093/eurheartj/ehz641.

**En disco:** `~/Desktop/EcoSmart_Biblioteca_Fuentes/02_Diastolica/HFA PEFF Pieske ESC 2019.pdf`,
21 páginas. **Leído en texto completo el 2026-10-14.**

⚠️ **ESTA ENTRADA DECÍA «EL ORIGINAL NO ESTÁ EN LA BIBLIOTECA» Y ESO DEJÓ DE SER CIERTO.** El
censo de los 89 archivos del 2026-10-13 **no estaba mal**: el archivo entró al disco el **13/10 a
las 18:55**, después de ese censo. Lo que cambió es el disco, no la lectura. Por eso los cortes
pasan de «no verificados al estándar del repo» a **verificados**: documento, año, folio y tabla.

**Regla de folio: folio = página del PDF + 3296**, comprobada en el **pie impreso** de las páginas
1, 8, 9 y 10 (PDF 8 → 3304, PDF 9 → 3305, PDF 10 → 3306), no por aritmética sobre el rango.

| Dónde | Folio | PDF |
|---|---|---|
| Criterios funcionales (e′ por edad, E/e′, IT, PSAP, GLS) y **LAVI por ritmo** | **3303** | 7 |
| IMVI, RWT, espesor de pared, **péptidos** y la regla del puntaje | **3304** | 8 |
| **Figura 3** — el algoritmo que la app ejecuta | **3305** | 9 |

⚠️ **LA FIGURA 3 ES UNA IMAGEN.** El texto extraído de esa página trae el cuerpo del artículo y
**ninguno** de los cortes de la tabla. Se leyó renderizando la página a **600 dpi** con un `clip`
por celda. Quien la busque con `pdftotext` va a concluir que la figura no dice nada.

#### ⚠️ LAS TRES CONTRADICCIONES INTERNAS DEL ARTÍCULO

El artículo **se contradice consigo mismo** en tres lugares y en los tres **los dos textos están
impresos**. Decisión de Maicol del **13/10/2026: cuando el texto y la Figura 3 difieren, gana la
FIGURA** — es el algoritmo que esta app ejecuta y el que el lector tiene delante al auditar.

| Criterio | TEXTO (verbatim) | FIGURA 3 (verbatim) | Quedó |
|---|---|---|---|
| NT-proBNP menor en FA | «Minor criterion: NT-proBNP 375–660 pg/mL» (f. 3304) | «NT-proBNP 365-660 pg/ml» (f. 3305) | **365** |
| IMVI menor | «Minor criterion: LVMI ≥115 g/m² in men or ≥95 g/m² in women» (f. 3304) | «LVMI > 115/95 g/m² (m/w)» (f. 3305) | **`>`** |
| LAVI y e′ por edad | los publica con su corchete (f. 3303) | no los separa | **se aplican** |

⚠️ **EL IMVI *MAYOR* NO ESTÁ EN CONFLICTO:** el texto escribe «Major criterion: LVMI ≥149 g/m² in
men or ≥122 g/m² in women and RWT >0.42» (f. 3304) y la figura escribe «LVMI ≥ 149/122 g/m² (m/w)
and RWT > 0,42 #» (f. 3305) — **los dos con `≥`**. La app usaba `>` y estaba mal.

⚠️ **LA MARCA `#` DE LA FIGURA NO ESTÁ EXPLICADA EN NINGUNA PARTE.** No aparece en el pie de la
Figura 3 («Step 2 (E): Echocardiographic and natriuretic peptide heart failure with preserved
ejection fraction workup and scoring system») ni en el texto de los folios 3303-3305. **No se
implementa**, decisión (4) de la orden.

#### Los criterios, con su frase verificada

**Funcionales, folio 3303** — los cuatro encabezados están impresos como «Major criterion» /
«Minor criterion» con su corte:
- e′: «septal e′<7 cm/s; or lateral e′<10 cm/s [subjects aged <75 years]» y «septal e′<5 cm/s; or
  lateral e′<7 cm/s [subjects aged ≥75 years]». **Son dos renglones alternativos con su corchete
  de edad, o sea un REEMPLAZO y no una suma** — la redacción no es ambigua.
- E/e′: «average septal–lateral E/e′ ratio ≥15» (mayor) y «average septal–lateral E/e′ ratio 9-14»
  (menor).
- «Tricuspid regurgitation peak velocity or pulmonary arterial systolic pressure — Major
  criterion: TR peak velocity >2.8 m/s · Major criterion: Pulmonary artery systolic pressure
  >35 mmHg», y la prosa de la misma página lo explica: «A TR peak velocity >2.8 m/s indicates
  increased PASP and is an indirect marker of LV diastolic dysfunction». La Figura 3 las imprime en
  **un solo renglón** — «TR velocity > 2.8 m/s (PASP > 35 mmHg)» — y por eso la app las vota como
  **un criterio con dos vías, que cuenta una sola vez**.
- GLS: «Minor criterion: GLS < 16%».

**LAVI por ritmo, folio 3303** — los cuatro renglones están impresos: mayor «>34 mL/m² [in sinus
rhythm]» y «>40 mL/m² [in atrial fibrillation]»; menor «29-34 mL/m² [in sinus rhythm]» y «34–40
mL/m² [in atrial fibrillation]». El fundamento está en el folio 3304: «We therefore recommend
separate cut-offs for LAVI in SR vs. AF».

**Morfológicos, folio 3304** — «Major criterion: LVMI ≥149 g/m² in men or ≥122 g/m² in women and
RWT >0.42» y «Minor criterion: LVMI ≥115 g/m² in men or ≥95 g/m² in women or RWT >0.42 or LV
end-diastolic wall thickness ≥12 mm».

**Péptidos, folio 3304** — los cuatro renglones impresos: mayor «NT-proBNP >220 pg/mL; or BNP >80
pg/mL [in sinus rhythm]» y «NT-proBNP >660 pg/mL or BNP >240 pg/mL [in atrial fibrillation]»;
menor «NT-proBNP 125–220 pg/mL; or BNP 35–80 pg/mL [in sinus rhythm]» y «NT-proBNP 375–660 pg/mL;
or BNP 105–240 pg/mL [in atrial fibrillation]» — **éste último es el que la Figura 3 contradice**.
⚠️ **El corte del PASO 1 (cribado) es OTRO y no se usa acá:** BNP ≥ 35 o NT-proBNP ≥ 125 pg/mL.

**La regla del puntaje, folio 3304**, verbatim: «Within each domain, a major criterion scores 2
points or a minor criterion 1 point… Each domain can contribute maximally 2 points… Major and
minor criteria are not additive in a single domain. Points are added only when they come from
different domains.» Bandas: «A total score ≥5 points is considered to be diagnostic of HFpEF,
while a score of ≤1 point is considered to make a diagnosis of HFpEF very unlikely… Patients with
an intermediate score (2–4 points) need further evaluation.» Techo **6**.

⚠️ **Y NO ASIGNA CLASE NI NIVEL DE EVIDENCIA.** Es un *consensus recommendation* de la Heart
Failure Association, autodescrito como tal, no una guía de práctica de la ESC. A estos cortes **no
se les puede colgar un `Clase I · Nivel B`**.

#### La fuente SECUNDARIA, que ya no hace falta para verificar

`~/Desktop/EcoSmart_Criterios_Academicos_COMPLETO_1-18.docx` → **Sección 13 — Score HFA-PEFF**. Es
el Word de criterios de Cowork, y la orden lo admite como **secundario**. Su propia nota de
procedencia dice que el HTML del *European Heart Journal* se truncó en el criterio menor de LAVI y
que el resto se leyó en la copublicación idéntica del *Eur J Heart Fail* 2020;22(3):391-412.

**§13.3 — dominio biomarcador, transcrito:**

| Peso | Ritmo sinusal | Fibrilación auricular |
|---|---|---|
| **Mayor (2 puntos)** | NT-proBNP **> 220** pg/ml, o BNP **> 80** pg/ml | NT-proBNP **> 660** pg/ml, o BNP **> 240** pg/ml |
| **Menor (1 punto)** | NT-proBNP **125 a 220** pg/ml, o BNP **35 a 80** pg/ml | NT-proBNP **375 a 660** pg/ml, o BNP **105 a 240** pg/ml |

Justificación que el Word cita *verbatim* del original: «For diagnosing HFpEF, we hence recommend
values in patients with AF that are three times higher than used for patients in SR.»
⚠️ **El corte del PASO 1 (cribado) es OTRO y no se usa acá:** BNP ≥ 35 o NT-proBNP ≥ 125 pg/ml.

**§13.4 — regla de puntuación**, *verbatim*: «Within each domain, a major criterion scores 2 points
or a minor criterion 1 point… Each domain can contribute maximally 2 points… Major and minor
criteria are not additive in a single domain. Points are added only when they come from different
domains.» Máximo **6** puntos, dos por dominio. Bandas: **≥ 5** «considered to be diagnostic of
HFpEF» · **2 a 4** «need further evaluation» · **≤ 1** «diagnosis of HFpEF very unlikely».

⚠️ **Y NO ASIGNA CLASE NI NIVEL DE EVIDENCIA.** Es un *consensus recommendation* de la Heart Failure
Association, autodescrito como tal, no una guía de práctica de la ESC. Así que a estos cortes **no
se les puede colgar un `Clase I · Nivel B`**.

#### Lo que la app usa hoy, comparado criterio por criterio (al 2026-10-14)

**COINCIDE con el original en los VEINTIDÓS criterios**, tras la tanda del 2026-10-14. Medido por
los **dos lados de cada corte** con teclas reales (`scripts/_probe_hfcrit.mjs`, grupos `I`, `B`,
`T`, `L`, `E`, `O`; cobertura en **TC-467**, 36 condiciones):

| Dominio | Qué se verificó | Resultado |
|---|---|---|
| Funcional | e′ por edad (74 / 75 / 76 con el mismo par de anillos) | corte en `>= 75`, **reemplaza** y no suma |
| Funcional | E/e′ 8 / 9 / 14 / 15 | mayor `>= 15`, menor `9-14` cerrado |
| Funcional | IT 2,7 / 2,8 / 2,9 y PSAP 35 / 36 / 44 | **un criterio, dos vías, cuenta UNA vez** |
| Funcional | GLS 15,9 / 16,0 / 16,1 | `< 16` estricto |
| Morfológico | LAVI en los dos ritmos, ocho bordes | `>34` / `29-34` · `>40` / `34-40` |
| Morfológico | IMVI en su valor **exacto** (149,000 y 122,000) | mayor **`>=`**, menor `>` |
| Morfológico | RWT 0,416 / 0,420 / 0,424 | `> 0.42` estricto |
| Morfológico | pared 11,9 / 12,0 / 12,1 | `>= 12` |
| Humoral | los ocho cortes por sus dos lados | mayores `>`, menores rango cerrado |
| Total | 0 / 1 / 2 / 4 / 5 / 6 | `≤1` · `2-4` · `≥5` |

**TRES COSAS QUE ESA TANDA CORRIGIÓ** y que esta entrada declaraba como diferencias abiertas:

| Qué | Antes | Hoy | Por qué |
|---|---|---|---|
| **PSAP > 35 mmHg** | no votaba | **vota**, en el mismo renglón que la velocidad de IT | f. 3303 y Figura 3 |
| Operador del IMVI **mayor** | `> 149` / `> 122` | **`>= 149` / `>= 122`** | texto y figura coinciden en `≥` |
| NT-proBNP menor en FA | `375-660` | **`365-660`** | gana la Figura 3 |

El operador del IMVI **menor** se deja en `>` a propósito: ahí texto y figura **sí** difieren y
gana la figura, que es lo que la app ya tenía.

⚠️ **LA PSAP DE LA APP ES UN DERIVADO, NO UNA MEDICIÓN.** `psap_calc` es `readonly` y vale
`(4·VRT² + PmAD).toFixed(0)`: deriva de la misma velocidad de IT, **se vacía sin ella** —así que
«PSAP sola» no es un estado alcanzable— y se **redondea a entero**. El detalle está en
`docs/mapa/hfapeff-criterios.md` → §5.

### Registradas SIN folio → NO verificadas al estándar del repo

Están en `IND_REFS`, pero su `full` **no tiene tabla ni página**. Sirven como referencia general;
**no se les puede colgar un corte** hasta leerlas y anotar folio.

| Clave | Documento | Ruta en disco | Qué hay que saber |
|---|---|---|---|
| `esc2023mioc` | ESC 2023, miocardiopatías | `.../11_Miocardiopatias/Arbelo_2023_Miocardiopatias.pdf` (probable) | sin folio |
| `esc2024ao` | ESC 2024, enfermedades aórticas y arteriales periféricas | `.../06_Aorta/Mazzolai_2024_Aorta.pdf` (probable) | incluye la tabla de recomendaciones modificadas, **donde los umbrales de 2014 quedan degradados a Clase IIa**; sin folio |
| `fop2019` | Pristipino C, et al. Documento de posición europeo sobre foramen oval permeable. *Eur Heart J* 2019;40:3182 | **no está en la biblioteca** al 2026-10-01 | ⚠️ **metodología GRADE: no usa las clases I/IIa/IIb de la ESC** — el nivel va en el `txt` con vocabulario GRADE, sin traducir a clases |

### ⚠️ «ESC/EACTS 2021» NO EXISTE EN ESTE REGISTRO — CERO ENTRADAS (censado 2026-10-11)

No está en `IND_REFS`, no tiene ruta en disco y nadie la leyó en texto completo. **No se le puede
colgar ningún corte ni nombrarla en un encabezado**, igual que las de arriba.
La guía valvular de la ESC que este repo SÍ verificó es la **ESC/EACTS 2025** (`esc2025vc`).

⚠️ **LA TARJETA DEL `score_eco` LA NOMBRA, Y NO ES UNA CUARTA VIOLACIÓN DE ESTA REGLA.** Lo que esa
tarjeta dice es que **la Tabla S3 declara estar reproducida** de la guía de 2021, y la referencia que
da es la **cita 6 del propio suplemento**, copiada de su lista. No se le cuelga ningún corte, no
encabeza nada y no entró a `IND_REFS`. La distinción es la misma que la casa ya aplica con la nota de
guías previas: **un documento nombrado en prosa va con su referencia** —porque un documento sin su
cita se lee como «hay una cita que no encontrás»— y eso no lo vuelve una fuente verificada. Al
2026-10-12 la ESC/EACTS 2021 **sigue en cero entradas verificadas en texto completo**.

Este archivo ya había retirado ese sello dos veces —el rótulo de la severidad integrada de IM
pasó de «(ESC 2021)» a «(ASE 2017)», y el de la EM dejó de decir «Severidad EM integrada
(ESC 2021)»— y el 2026-10-11 se retiró una tercera: el encabezado del cuadro de Válvulas decía
**«Categoría EM (ESC/EACTS 2021 · ASE 2023)»** y hoy dice **«Categoría EM (ASE 2023, Tabla 1)»**.
El comentario de `AVM_SEVERA_MAX` también la nombraba y se corrigió.

**Lo que QUEDA citando ESC/EACTS 2021 y NO se tocó** (fuera del alcance de esa tanda, cada uno es
contenido clínico de otro módulo y decisión de Maicol):

| Dónde | Qué dice | Qué habría que hacer |
|---|---|---|
| Pestaña Referencias, tarjeta de IT | encabezado visible «🟡 IT — Insuficiencia Tricuspídea (ESC 2021)» | decidir si pasa a ASE 2017 (`aseVr2017`, Tabla 14, folio 350, verificada) o a ESC/EACTS 2025 |
| Tarjeta del score de Wilkins / CMP | encabezado visible «CRITERIOS ANATÓMICOS ESC 2021» | la ESC/EACTS 2025 tiene la **Tabla 8 del folio 4682** verificada para contraindicaciones de la CMP; hay que leer si cubre estos criterios antes de reetiquetar |
| Pestaña Referencias, tarjeta de EM | prosa: «ESC/EACTS 2021 usa el mismo corte y lo llama…» | ver el reporte sin cambios de la tanda del 2026-10-11 |
| Comentario de la estenosis tricuspídea | «la EAE/ASE 2009 y la ESC/EACTS 2021 no gradúan la ET» | es un comentario, no una cita publicada |

### `ecosmart` — criterio propio de la aplicación
**NO es bibliografía** y no se usa para otra cosa. Texto fijo, sin firma ni fecha por decisión de
Maicol:
> «Criterio EcoSmart: decisión clínica de la aplicación cuando la evidencia no ofrece un único corte
> aplicable.»

Una **banda de plausibilidad** es un rango de lo medible, no un criterio: va **sin cita**. Un
corchete sobre «no pude verificar» se lee como si hubiera un criterio detrás.

## PRÓTESIS valvular — los criterios de la ASE 2024, criterio por criterio (W2-B, 2026-10-15)

**Documento:** Zoghbi WA, Jone PN, Chamsi-Pasha MA y cols. *Guidelines for the Evaluation of
Prosthetic Valve Function With Cardiovascular Imaging: A Report From the American Society of
Echocardiography.* J Am Soc Echocardiogr 2024;37(1):2-63. doi:10.1016/j.echo.2023.10.004.
Archivo: `05_Protesis_valvulares/Zoghbi_2024_Protesis.pdf` (62 páginas; hay una segunda copia del
mismo documento, `ASE Evaluacion protesis valvular.pdf`, con otro `md5` por metadatos).

**Regla de folio: folio = página del PDF + 1**, **comprobada en el pie impreso** y no por
aritmética: PDF 1 → 2, PDF 18 → 19, PDF 26 → 27.

⚠️ **EL TEXTO EXTRAÍDO PIERDE LOS OPERADORES Y HAY QUE RENDERIZAR.** La fuente del PDF codifica
`≥` como **`$`** y `≤` como **`#`**: `pdftotext` devuelve «Peak velocity … $2.5» y «Mean gradient
… #5». **Las Tablas 5, 7, 11, 12 y 13 se leyeron RENDERIZANDO** a 400 dpi; los operadores de abajo
son los de la imagen.

### Tabla 11, folio 27 — «Doppler findings suggestive of prosthetic mitral valve stenosis»

| Parámetro | Normal | Posible estenosis | Sugiere estenosis significativa |
|---|---|---|---|
| Velocidad pico, m/s `‡§` | `<1.9` | `1.9-2.5` | `≥2.5` |
| Gradiente medio, mmHg `‡§` | `≤5` | `6-10` | `>10` |
| VTI prótesis / VTI TSVI `‡§` | `<2.2` | `2.2-2.5` | `>2.5` |
| AEO (*EOA*), cm² | `≥2.0` | `1-2` | `<1` |
| THP (*PHT*), ms | `<130` | `130-200` | `>200` |

Notas: `*` vale para mecánicas **y** biológicas, y la exactitud diagnóstica es mejor cuando la
mayoría de los parámetros son normales o anormales a la vez. `†` la columna del medio obliga a
mirar más de cerca y a pensar en flujo aumentado, taquicardia o PPM. **`‡` esos tres parámetros
también están alterados con IM protésica significativa** —y el THP y el AEO **no** llevan esa
marca—. `§` algunas bioprótesis pueden tener cortes algo más altos; la guía **no publica cuáles**,
así que eso queda sin implementar.

⚠️ **La banda del medio del gradiente tiene un HUECO IMPRESO** (`≤5` y después `6-10`): un 5,5 no
cae en ninguna columna del original. La app lo resuelve **por complemento**.

**Folio 10** — el reparo del método del THP, verificado: calcular el AEO por el tiempo de
hemipresión es **frecuentemente inexacto y lleva a sobreestimar** el AEO, sobre todo en válvulas
normales; el AEO indexado de una prótesis mitral se calcula mejor **por la ecuación de
continuidad**. Esa misma página define el PPM mitral **sin** estratificar por IMC y **contradice a
la Tabla 7** para IMC ≥ 30: la app aplica la **tabla**, que es la que estratifica.

### Tabla 12, folio 28 — IM protésica significativa en válvulas mecánicas **con THP normal**

Velocidad pico `≥1.9 m/s` (S 90 % / E 89 %) · **relación VTI `≥2.5` (S 89 % / E 91 %)** ·
gradiente medio `≥5 mmHg` (S 90 % / E 70 %) · Vmax del chorro de IT `>3 m/s` (80 % / 71 %) ·
volumen sistólico del VI por 2D/3D más de un 30 % mayor que el sistémico por Doppler. Con la
velocidad pico y la relación VTI elevadas a la vez, la especificidad se acerca al 100 %.
**Implementado: sólo el cociente VTI.** Los otros cuatro quedan declarados.

### Tabla 13, folio 30 — severidad de la regurgitación mitral protésica

Vena contracta `<0.3 / 0.3-0.69 / ≥0.7` cm · volumen regurgitante `<30 / 30-59 / ≥60` mL ·
fracción regurgitante `<30 / 30-49 / ≥50` % · EROA `<0.20 / 0.20-0.39 / ≥0.40` cm².
Área del jet en color: leve «pequeño, central, habitualmente < 4 cm² o < 20 % del área de la AI»,
severa «grande y central, habitualmente > 8 cm² o > 50 %», **moderada «variable»**.
Flujo venoso pulmonar: dominancia sistólica / embotamiento sistólico / inversión sistólica.
Nota **`††`**: esos parámetros cuantitativos están **menos validados** que en la IM nativa.

⚠️ **LOS CUATRO CORTES CUANTITATIVOS COINCIDEN NÚMERO POR NÚMERO CON LOS DE LA NATIVA** (ASE 2017,
Tabla 8, folio 332). **Ningún paciente cambia de grado** por el régimen. Lo único distinto es el
área del jet, que la app ya conmutaba.

### Tabla 7, folio 20 — «Doppler parameter criteria of aortic valve and mitral valve PPM»

| | Normal | Moderado | Severo |
|---|---|---|---|
| **AEO aórtica**, IMC `<30` | `>0.85` | `0.85-0.66` | `≤0.65` cm²/m² |
| **AEO aórtica**, IMC `≥30` | `>0.70` | `0.70-0.56` | `≤0.55` cm²/m² |
| **AEO mitral**, IMC `<30` | `>1.2` | `1.2-0.91` | `≤0.90` cm²/m² |
| **AEO mitral**, IMC `≥30` | `>1.0` | `1.0-0.76` | `≤0.75` cm²/m² |

Nota `*`: la estructura y la motilidad de la válvula son normales y el AEO medido está dentro de
1 SD del AEO de referencia. **La tabla no abre ramas por tipo de prótesis**, así que la fila
aórtica vale también para la TAVI.

### Tabla 5, folio 19 — parámetros Doppler de la prótesis en posición aórtica

Bloque «todas las prótesis aórticas»: velocidad pico `<3 / 3-4 / ≥4` m/s · AT/tiempo de eyección
`<0.32 / 0.32-0.37 / >0.37` · tiempo de aceleración `<80 / 80-100 / >100` ms.
Bloque SAVR: gradiente medio `<20 / 20-34 / ≥35` mmHg · DVI `>0.35 / 0.25-0.35 / <0.25`.
**AEO**: la tabla la expresa en **desviaciones estándar respecto del valor de referencia del
MODELO implantado** —«reference ± 1 SD», «1 SD smaller», «2 SDs smaller»—, así que **no es
evaluable** sin marca y modelo; está declarado en la app.
Bloque TAVI: **cambio respecto de un basal post-implante** —gradiente `≥20 mmHg`, DVI `≥0.2` o
`≥40 %`, AEO `≥0.6 cm²` o `≥50 %`—, que la app **no gradúa** porque no elige ese basal.
Nota de integración: para decir «significativa» hacen falta **un parámetro dependiente del flujo
y uno independiente** del flujo.

### Tabla 8, folio 23 — regurgitación paravalvular aórtica

Extensión circunferencial `<10 / 10-29 / ≥30 %` · vena contracta `<0.3 / 0.3-0.6 / >0.6` cm ·
área de la vena contracta `<0.10 / 0.10-0.29 / ≥0.30` cm². **Implementada sólo en el módulo
TAVI**; una SAVR con jet paravalvular no tiene dónde cargarla (W1-12, pide campos nuevos).

### Lo que esta tanda NO pudo atribuir, y por qué

- **El 20 % y el 40 % del jet/AI NATIVO.** La ASE 2017, Tabla 8, folio 332, y el folio 333
  publican severa **por encima del 50 %** del área de la aurícula y **no publican ni el 20 ni el
  40** —censado el PDF entero—. El 20/40 viene de guías previas que este repo no tiene
  verificadas. **El número no se tocó** (decisión de Maicol); lo que se corrigió es el rótulo, que
  ya no se lo atribuye a la ASE 2017.
- **Los cortes de la ayuda `#ref-pao`** seguían atribuidos a «ESC 2021 · VARC-3», y
  **«ESC/EACTS 2021» tiene CERO entradas en este registro**. La línea del PPM se reescribió con la
  Tabla 7 y su folio; el resto de esa tarjeta queda como estaba y declarado.

---


## La tanda AJ7 (2026-10-24) — los pendientes de AJ3, AJ5, AJ6, J y J2, y el G-a

⚠️ **ESTA TANDA NO ABRIÓ UN SOLO PDF NUEVO, Y SE DECLARA.** Su orden prohíbe expresamente leer
archivos fuera del proyecto («No abras ni edites archivos fuera del proyecto»), y la biblioteca
de guías vive fuera. Todo lo que se cita abajo sale del **registro verificado de este archivo**,
escrito por las tandas que sí leyeron el original con su folio, su tabla y su hoja. Donde el
registro no alcanzaba, **el texto no se escribió** — ver «Lo que no se pudo verificar».

### Lo que se re-censó, y lo que contestó

| Pregunta de la orden | Respuesta, y de dónde sale |
|---|---|
| ¿La **ASE 2025 de corazón derecho** publica cortes de **moderada** o **severa** del strain de pared libre del VD? | **NO.** Censado por tercera vez: `ASE25_T1` no tiene entrada de strain; la **Tabla 1, folio 145** no lo bandea —publica un único corte, «>20» en valor absoluto, con la nota al pie «Absolute values and ranges for strain are shown»— y el **texto del folio 159** tampoco abre bandas. El censo original es de la tanda AJ5 y está en «Lo que la biblioteca NO tiene — el strain de pared libre del VD», de este mismo archivo. **No hay nada que reportar sin aplicar** |
| ¿La **Recommendation Table 24** de la ESC 2025 respalda «requiere correlación clínica e imagenológica»? | **SÍ.** Su primera fila RECOMIENDA la imagen multimodal en todo paciente con sospecha de pericarditis constrictiva, **Clase I · Nivel C** (folio 64). Y la Evidencia de constricción **ya la publica** con esa clase, ese nivel y ese folio desde que la sección nació: no hubo nada que mover |
| ¿Y «Considerar RMC con gadolinio»? | **NO.** Esa frase vive en la rama **RESTRICTIVA**, que es una miocardiopatía; la Table 24 es de **pericarditis constrictiva** y no tiene ninguna fila sobre ella. **Se retira y no va a Evidencia** |
| ¿La **ESC 2022 de cardio-oncología** respalda un plazo de reevaluación por fase tras una caída de la FEVI con anti-HER2? | **NO el de «3-6 sem».** Lo que la **Figura 11, folio 4260** publica son plazos de **VIGILANCIA por riesgo** —cada 4 meses en el cáncer de mama precoz HER2+ de bajo riesgo asintomático y normal a los 3 meses (**IIb · C**), y cada 6 meses tras el primer año en la enfermedad metastásica de riesgo bajo y moderado (**I · C**)—, que contestan **otra** pregunta. **No se escribe nada en su lugar** |
| ¿Qué dice **Pieske 2019** sobre una presión de llenado normal en reposo? | **Folio 3307, hoja 11:** «normal LVEDP or mPCWP levels at rest do not exclude HFpEF»; «If resting filling pressures are normal, exercise right heart catheterization is recommended… (Figures 2 and 4B)», con la **Figura 4B, folio 3306, hoja 10, renderizada en imagen** por la tanda AJ3 |
| ¿Cuál es la población de **Beaubien-Souligny 2020**? | **145 pacientes de cirugía cardíaca, 706 valoraciones** (resumen, página 1, Ultrasound J 2020;12(1):16) |

### Lo que NO se pudo verificar, y por eso no se escribió

- **«Un solo centro» en la Evidencia de VExUS.** La orden lo pedía. El registro de este archivo
  verifica la población y el número de valoraciones del resumen de la página 1, y **no** que el
  estudio sea unicéntrico. Esta tanda no puede abrir el PDF original. **No se escribió.**
  → `docs/PENDIENTES.md` **AJ7-d**.
- **El «15 %» de la banda leve del strain del VD.** Ninguna fuente de la biblioteca lo publica.
  Se aplica porque **la orden fija el número**, igual que el 36 mm de la AJ4-1, y su ficha nace
  como **criterio propio de EcoSmart**, sin guía, sin folio y sin DOI, para que su fila del
  cuadro salga **SIN CORCHETE**.

### Cambios de evidencia

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| Línea de Fallot del EN SUMA | «Tetralogía de Fallot reparada — **insuficiencia pulmonar severa** — gradiente TSVD…» | la misma **sin** la cláusula de IP | ninguna: es la misma `ip_grado` que la sección de la válvula pulmonar ya publica más arriba | `41ab435` | 24/10/2026 |
| Hoja de congénitas del PDF y diapositiva del PPT de Fallot | encabezado + IP + **conducta** («reemplazo valvular pulmonar a considerar, ESC 2020 Clase IIa») | el **texto descriptivo completo**, sin indicación ni clase | la indicación y su clase viven en la Evidencia, con su folio | `41ab435` | 24/10/2026 |
| Línea de presión de llenado «Normal» del HFA-PEFF | «Con una presión de llenado normal en reposo la guía recomienda continuar la evaluación…» | «Una presión de llenado normal en reposo **NO descarta** la IC con FEVI preservada: …» | Pieske 2019, **texto folio 3307, hoja 11**, con la Figura 4B del folio 3306 en imagen | `dc1f238` | 24/10/2026 |
| Fila «Descripción» del ateroma, en pantalla y en la hoja del ETE | se publicaba | **se retira** | ninguna: su texto estaba **contenido** en el de «Descripción del hallazgo» | `dc1f238` | 24/10/2026 |
| Strain de pared libre del VD en la función sistólica del informe | **no votaba**: con TAPSE 22 y S′ 13 y strain −18 % el informe firmaba «conservada» | **vota**: 15-20 % leve, por debajo de 15 «leve como mínimo», por encima de 20 no vota | el corte de **normalidad** es de la ASE 2025 (Tabla 1 folio 145 y texto folio 159); el **15** no tiene fuente y lleva el chip | `d3586bc` | 24/10/2026 |
| La banda leve del strain, en el cuadro de Referencias del VD | **no estaba declarada** | fila propia, **sin corchete**, con la nota del chip «CRITERIO DE ECOSMART» | ninguna — ficha `FUN-VD-008`, criterio propio | `d3586bc` | 24/10/2026 |
| «El diagnóstico definitivo requiere correlación clínica e imagenológica (TC/RMC pericárdica)» en el informe y el PDF | se publicaba **siempre** en la rama constrictiva | **sólo en Evidencia**, donde ya estaba | ESC 2025, **Recommendation Table 24, folio 64** (I · C) | `aee9e93` | 24/10/2026 |
| «Considerar RMC con gadolinio» en el informe y el PDF | se publicaba en la rama restrictiva | **se retira**, y **no** va a Evidencia | **ninguna**: la Table 24 es de pericarditis constrictiva y esa frase es de una miocardiopatía | `aee9e93` | 24/10/2026 |
| Compuerta de la Evidencia de constricción | la del módulo (`espEval`), que incluye la respirofasicidad mitral **del módulo de taponamiento** | los datos **propios**: e′ medial y lateral, rebote septal, patrón venoso hepático y su cociente | — | `aee9e93` | 24/10/2026 |
| Población del estudio de VExUS | dentro de una oración de cincuenta palabras sobre el riesgo relativo | **línea propia y primera** del bloque, y en la nota | Beaubien-Souligny 2020, **resumen página 1** | `aee9e93` | 24/10/2026 |
| «Reevaluar en 3-6 sem» en la fila anti-HER2 | en **dos** copias | **cero**, y nada en su lugar | **ninguna**: no está en el pie de la Figura 11 (folio 4260) ni en ninguna tabla de recomendaciones de seguimiento leída | `2517d55` | 24/10/2026 |
| Corte de hipertensión pulmonar (20 mmHg) | **dos** copias: una constante del POP y un literal en `calcHemodinamica` | **una**, `HP_PAPM_MIN` | ESC/ERS 2022, **folio 30**. **El número NO se movió** | `354d9a4` | 24/10/2026 |


## La tanda G2 (2026-10-15) NO ESTABLECE NINGÚN CORTE CLÍNICO — por qué no lleva citas nuevas

El G2 es Excel, importador y Laboratorio. **No mueve un solo umbral, ni un operador, ni una regla
de integración, ni una frase del informe firmado**, así que no hay nada que verificar contra una
guía y **ninguna de sus piezas lleva corchete**.

Lo que cada pieza nueva usa, y de dónde sale:

| Pieza del G2 | Qué número usa | Fuente |
|---|---|---|
| Columna `TAPSE/PSAP (mm/mmHg)` | **ninguno**: publica la división `TAPSE / PSAP` | es aritmética; el valor lo da `vdTapsePsapRed`, el dueño del **G1** |
| Columna `Diámetro arteria pulmonar (mm)` | **ninguno**: publica el valor tipeado | el campo y su banda `[5, 80]` mm nacieron en el **G1** |
| Las cuatro asociaciones | **ninguno**: Spearman y Kruskal-Wallis no llevan corte | las pruebas ya estaban en el módulo |
| Tabla de válvulas binaria | **ninguno**: reparte lo que el token guardado dice | los tokens binarios son del 2026-10-13 (EM) y del 2026-10-05 (ET) |

⚠️ **LOS TRES TRAMOS DEL COCIENTE SIGUEN SIENDO LOS DEL G1, CON SU RESERVA INTACTA.** El `0,55`
está verificado —ESC/ERS 2022, Tabla 10, folio 28— y el **`0,36` NO está verificado al estándar
de la casa**: nace de Guazzi 2013, que **no está en la biblioteca**, y se leyó a través de un
metaanálisis en línea. El G2 **no los usa para nada**: la columna del Excel publica el número y
no su tramo, y Spearman trabaja por rangos. La reserva vive donde ya estaba —la tarjeta ⓘ del
cociente la dice en voz alta— y en `docs/PENDIENTES.md` → **G1-6** y **G1-7**.

⚠️ **Y LA COMPARACIÓN «AP > RAÍZ AÓRTICA» SIGUE SIN CONECTAR**, que es lo que la Tabla 10 de la
ESC/ERS 2022 pide en su categoría B. El G2 le dio columna de Excel al diámetro, no un criterio:
`docs/PENDIENTES.md` → **G1-11**.

---

## Lo que falta y lo que no se pudo abrir

En `docs/fuentes/PENDIENTES_FUENTES.md`: las fuentes que **no se pudieron verificar** (Hatle 1979,
Lancellotti 2013, la Tabla S3 suplementaria de la ESC/EACTS 2025, los cortes de TC mitrales), las que
**faltan** para aórtica, tricúspide, pulmonar y congénitas, y el **procedimiento** para incorporar
una fuente nueva al registro.

---

## Derechos de autor de la ASE 2025 y de la ASE/EACVI 2016 — VERIFICADOS EN EL PDF (2026-10-13)

Leídos para la tanda de los diagramas de flujo de esas dos guías. **Ninguna de las dos es de
acceso abierto**, a diferencia de la BSE 2024 (CC BY 4.0, ver arriba).

### ASE 2025 — Nagueh SF y cols., J Am Soc Echocardiogr 2025;38(7):537-69

Texto EXACTO del pie de la **página 1** del PDF (`Nagueh_2025_Diastolica.pdf`), que además
confirma la regla de folio (página 1 → folio **537**, o sea folio = página del PDF + 536):

> «0894-7317/$36.00
> Copyright 2025 Published by Elsevier Inc. on behalf of the American Society of
> Echocardiography.
> https://doi.org/10.1016/j.echo.2025.03.011»

### ASE/EACVI 2016 — Nagueh SF y cols., J Am Soc Echocardiogr 2016;29(4):277-314

Texto EXACTO del pie de la **página 1** del PDF (`LV-Diastolic-Function-ASE-EACVI-2016.pdf`), que
confirma la regla de folio (página 1 → folio **277**, o sea folio = página del PDF + 276):

> «0894-7317/$36.00
> Copyright 2016 by the American Society of Echocardiography.
> http://dx.doi.org/10.1016/j.echo.2016.01.011»

### Qué implican, y qué se hizo

- **¿Acceso abierto?** NO, ninguno de los dos.
- **¿Con qué licencia?** Ninguna licencia pública. Aviso de copyright reservado, de Elsevier en
  nombre de la ASE (2025) y de la ASE (2016).
- **¿Permiten adaptaciones?** No lo dicen. No hay concesión de derechos de ningún tipo.
- **¿Uso comercial?** Tampoco lo dicen. No hay concesión.
- **Barrido del PDF completo** buscando `Creative Commons`, `creativecommons`, `CC BY`,
  `open access`, `This is an open` y `under the terms of`: **cero coincidencias en los dos**. La
  única aparición de «permission» en los dos documentos es un «Reprinted with permission from
  Klein et al.» en una figura ajena de la ASE 2025 (página 26), que es lo contrario de una
  licencia abierta: es una figura de terceros reproducida con permiso individual.

**NINGUNO DE LOS DOS AVISOS PROHÍBE EXPRESAMENTE lo que esta tanda hace**, así que las dos guías
siguieron adelante y **no hubo que parar ninguna**. Lo que esos avisos reservan es la **obra** —su
expresión: la disposición gráfica, el texto literal de las cajas, la tipografía, los colores—. Lo
que la app dibuja NO es esa obra:

- **disposición propia**: cinco columnas verticales, una por cadena de decisión, contra el reparto
  horizontal del original;
- **palabras propias en todas las cajas**: ni un rótulo copia el literal de la figura;
- **sólo la lógica de decisión que la app ya implementa** —cortes y operadores, que son datos
  clínicos y no expresión—;
- **los valores de ESTE paciente adentro**, que el original no tiene.

El pie de los cuatro dibujos lo declara con el texto que fijó la orden, y **no atribuye ninguna
licencia Creative Commons**, que es lo que corresponde a la BSE 2024 y lo que NO corresponde a
estas dos:

> «Lógica según el algoritmo de la Figura N, ASE 20XX, folio X; dibujo propio, no es una
> reproducción de la figura. […] artículo NO de acceso abierto, así que no se reproduce ninguna
> figura ni el texto de sus cajas.»

TC-462 lo fija por los dos lados: los cuatro pies declaran el folio, que el dibujo es propio y que
el artículo no es de acceso abierto, y **ninguno** nombra una licencia Creative Commons; el de la
BSE 2024 **sí** sigue atribuyendo su CC BY 4.0.

---

## Las cuatro figuras de la ASE, caja por caja y flecha por flecha (2026-10-13)

Leídas del texto de su propia página para la tanda de los diagramas. **Ni un corte ni un operador
se movieron**: lo verificado es que la app ya los implementaba bien.

### Figura 3 — ASE 2025, ritmo sinusal (folio 554 = página 18 del PDF)

Literal de la caja del algoritmo:

- `1. Reduced e' velocity: septal ≤6 or lateral ≤ 7 or average ≤ 6.5 cm/s *`
- `2. Increased E/e': septal ≥ 15 or lateral ≥ 13 or average ≥ 14`
- `3. Increased TR velocity ≥ 2.8 m/s or PASP ≥ 35 mm Hg`
- `All normal` → `Normal DF` / `Normal LAP`
- `Reduced e' only` → `E/A ≤ 0.8` → `Grade 1` · `E/A > 0.8` → segundo paso
- `Increased TR/PASP only or Increased E/e' only or Any 2 abnormal variables` → segundo paso
- `3 of the above` → `Increased LAP` → `E/A < 2` → `Grade 2` · `E/A ≥ 2` → `Grade 3`
- Segundo paso: `Pulmonary Vein S/D ≤0.67 or LARS ≤ 18% or LAVi > 34 mL/m2`,
  `Alternatively IVRT ≤ 70 ms`, `If none available or reliable use Supplemental methods‡`
- `≥1 present` → `Increased LAP` · `None` → `Normal LAP` + `Diastolic Exercise Echo If symptomatic`
- Nota ‡ del pie: `PR end-diastolic velocity ≥ 2 m/s, PA diastolic pressure ≥ 16 mm Hg, mitral
  inflow L-wave velocity ≥ 50 cm/s, Ar-A duration > 30 ms, and/or a decrease in mitral E/A ratio
  of ≥50% with Valsalva maneuver.`

### Figura 8 — ASE 2025, fibrilación auricular (folio 563 = página 27 del PDF)

- Paso 1: `1. Mitral E velocity ≥ 100 cm/s` · `2. Septal E/e' ratio > 11` ·
  `3. TR velocity > 2.8 m/s or PASP > 35 mm Hg` · `4. DT ≤160 ms`
- `3 or more of above` → `Elevated LAP` · `None or 1 of above` → `Normal LAP` ·
  `2 of above` → paso 2
- Paso 2: `LARS <18%` · `Pulm vein S/D ratio <1` · `BMI > 30 kg/m2`
- `2/3 or 3/3` → `Elevated LAP` · `None` → `Normal LAP` ·
  `1 only or not available or not reliable` → `Indeterminate`

⚠️ **DOS GUARDAS DE LA APP SON MÁS CONSERVADORAS QUE LA FIGURA, y se conservan tal cual** (son de
HEAD y esta tanda no las toca): el «None or 1 of above» de la app exige además que no haya ningún
criterio **sin medir**, y el «None» del paso 2 exige los **tres** medidos. Con criterios sin medir
la app no afirma y publica «Datos insuficientes», que es la caja punteada del dibujo.

### Figura 8 — ASE/EACVI 2016 (folio 290 = página 14 del PDF)

**8A, FEVI normal**: `In patients with normal LV EF` · `1-Average E/e' > 14` ·
`2-Septal e' velocity < 7 cm/s or Lateral e' velocity <10 cm/s` · `3-TR velocity > 2.8 m/s` ·
`4-LA volume index >34ml/m2`; `>50% positive` → `Diastolic Dysfunction`; `50% positive` →
`Indeterminate`; `<50% positive` → `Normal Diastolic function`.

**8B, FEVI deprimida**: `Mitral Inflow` → `E/A ≤ 0.8 + E ≤ 50 cm/s` ·
`E/A ≤ 0.8 + E > 50 cm/s or E/A > 0.8 - <2` · `E/A ≥ 2`; los tres criterios
`1-Average E/e' > 14` · `2-TR velocity > 2.8 m/s` · `3-LA Vol. index>34ml/m2`;
`2 of 3 or 3 of 3 Positive` → `↑ LAP / Grade II Diastolic Dysfunction`;
`2 of 3 or 3 of 3 Negative` → `Normal LAP / Grade I Diastolic Dysfunction` + `If Symptomatic`
`Consider CAD, or proceed to diastolic stress test`; `When only 2 criteria are available`:
`1 positive and 1 negative` → `Cannot determine LAP and Diastolic Dysfunction Grade`; y el pie
`(*: LAP indeterminate if only 1 of 3 parameters available. Pulmonary vein S/D ratio <1 applicable
to conclude elevated LAP in patients with depressed LV EF)`.

⚠️ **EL DIBUJO DE LA 8B FUNDE LAS DOS ENTRADAS A «Cannot determine» EN UNA SOLA CAJA**, porque es
una sola casilla de la figura: la sub-caja «1 positive and 1 negative» de los dos criterios
disponibles y el pie «only 1 of 3 parameters available». El título de la caja nombra las dos y el
renglón de resultado de la ventana dice cuál fue.

---

### VSFVI automático y volumen latido del VI — por qué NO llevan cita (F1, 2026-10-15)

Los dos campos automáticos de la pestaña AI/VI (`vauto-vsfvi` y `vauto-vol-lat`) calculan
`VDFVI × (1 − FEVI/100)` y `VDFVI − VSFVI`. **No llevan corchete, y es deliberado**: no son un
criterio ni un corte, son **álgebra de la definición de fracción de eyección**
(`FEVI = (VDF − VSF) / VDF × 100`, despejada). Un corchete sobre una identidad aritmética se lee
como si hubiera una guía detrás eligiendo un número, que es lo contrario de lo que pasa acá. Es
la misma regla por la que una banda de plausibilidad va **sin cita**.

**No hizo falta abrir la ASE/EACVI 2015 de cuantificación de cámaras.** La relación entre los dos
volúmenes y la FEVI no es un dato que una guía aporte, y la app ya la implementa en el panel del
**VI 3D** con las mismas dos guardas desde antes de esta tanda. Lo que **sí** sale de la ASE/EACVI
2015 —y no se tocó— son los cortes del **VSFVI indexado** por sexo que clasifica `vsfviInterp`
(Tabla 2 y Tabla suplementaria 3, método biplano de discos; varón normal ≤31 ml/m², mujer ≤24),
que ya estaban registrados en el comentario de esa función.

### El GASTO CARDÍACO del PDF — qué frecuencia cardíaca usa (F1, 2026-10-15)

No hay ninguna guía detrás: el gasto es `área TSVI × VTI TSVI × FC`, y lo que esta tanda decide es
**de dónde sale la FC**. Hasta hoy, sin FC cargada el PDF suponía **70 lpm** y lo marcaba con un
`*` que **no tiene pie de página en ningún lado del documento** —censo del archivo, cero
apariciones de una nota que lo explique—. Hoy sin FC usable no hay fila. La banda de la FC
(`HEMO_FC_BANDA = [20, 250]`, exclusiva en los dos extremos) es una **banda de plausibilidad** y
por eso va sin cita, igual que las demás.

---

## La tanda «G3» (2026-10-15) — por qué NO lleva ninguna cita nueva

Las tres partes de esta tanda son de **disposición, de reparto y de mensaje**, y ninguna
establece un corte clínico.

- **La FAC visible y su mensaje «requiere …»** no tocan la cuenta ni el corte. Siguen siendo
  `UMBRAL_FAC_VD_NORMAL = 35 %` y `UMBRAL_FAC_VD_SEVERA = 25 %`, de la ASE 2015 y del criterio
  de la app, ya registrados. El texto que se agrega nombra las dos áreas que faltan: no afirma
  nada clínico.
- **El diámetro de la arteria pulmonar** cambia de lugar en la pantalla y nada más. Su banda
  `IP_AP_BANDA = [5, 80]` mm es **de plausibilidad y no de severidad**, así que va sin cita
  —regla de la casa: un rango de lo medible no es un criterio—; su registro del G1, con la
  Tabla 1 de la ASE 2025 (folio 145) como referencia de lo que ese diámetro significa, no se
  tocó.
- **El selector de la relación VD/VI** publica el MISMO corte que ya aplicaba el campo
  numérico: `VD_VI_HTP_MIN = 1,0`, borde `>`, de la **ESC/ERS 2022, Tabla 10, folio 28**
  (categoría A, «Ventrículos») y de la **ASE 2025, Tabla 8, folio 173** («Dilated right heart:
  RV/LV >1»). Las dos entradas ya están verificadas y **no se movió ni el número ni el
  operador**: el borde exacto 1,00 sigue cayendo del lado no alterado, y el selector corta
  igual para que los dos controles no puedan discrepar.
- **El PPT estadístico y la mini-tabla del PDF de auditoría** cambian cómo PUBLICAN lo que ya
  contaban. Las dos estenosis binarias salen de decisiones de la app ya registradas —la mitral
  del 2026-10-13 y la tricuspídea del 2026-10-05— y ningún conteo se movió.
- **El mensaje del importador** es texto de interfaz sobre columnas calculadas. Los datos de
  origen que nombra se leyeron del propio código, no de una guía.

---

## La tanda «Z» (2026-10-15) — el cociente TAPSE/PSAP, uso por uso

> Todo lo de esta sección se leyó en el **texto completo** del PDF que está en la biblioteca del
> Escritorio. Lo que no se pudo verificar, y lo que se verificó y **no** se usó, está más abajo.

### Por qué la ESC/ERS 2022 se cita por NÚMERO DE TABLA y no por folio

La biblioteca tiene **sólo la traducción de la SEC** (`Humbert_2022_Hipertension_Pulmonar.pdf`).
Las entradas anteriores de este archivo citaban «folio 28» y «folio 41» para esta guía, y **los
dos números se re-verificaron en el Z y siguen siendo correctos para ESE documento**: la Tabla 10
está en el folio 28 y la Tabla 16 en el 41.

⚠️ **LO QUE NO SE PUDO COMPROBAR ES LA PAGINACIÓN DEL ORIGINAL INGLÉS, porque no está en la
biblioteca.** La orden del médico advierte que difiere, y no hay con qué verificarlo acá. Por eso
la **tarjeta del globo** —que es lo que el médico lee— cita por **número de tabla**, que es lo
único que vale en las dos ediciones; este archivo conserva además el folio de la traducción, que
es el documento que sí se leyó. Un folio que el lector no puede comprobar en el documento que
tiene delante parece verificable y no lo es.

⚠️ Es un primo de la trampa que `ecosmart/CLAUDE.md` ya documenta para la ESC/EACTS 2025 —allá la
traducción de la SEC se comió una palabra y dio vuelta un hallazgo entero—, con la diferencia de
que **acá no se detectó ninguna palabra faltante**: lo único declarado es que la paginación no
coincide, y eso no se midió sino que se tomó de la orden.

### Los CINCO usos que la tarjeta publica

| Uso | Población | Corte | Resultado | Fuente | Dónde se leyó |
|---|---|---|---|---|---|
| (i) | Hipertensión pulmonar | **< 0,55** | signo de la categoría **A: Ventrículos** | ESC/ERS 2022, **Tabla 10** | «Signos ecocardiográficos adicionales indicativos de hipertensión pulmonar»; el renglón dice «Cociente TAPSE/PAPs < 0,55 mm/mmHg». Folio 28 de la traducción de la SEC |
| (ii) | Hipertensión arterial **pulmonar**, riesgo | **> 0,32** bajo · **0,19-0,32** intermedio · **< 0,19** alto | mortalidad estimada a **un año** < 5 %, 5-20 % y > 20 % | ESC/ERS 2022, **Tabla 16** | «Evaluación completa del riesgo en la hipertensión arterial pulmonar (modelo en tres niveles)», fila «Ecocardiografía». Folio 41 de la traducción |
| (iii) | Adultos sanos / hipertensión pulmonar | **0,5 a 0,7** / **0,3 a 0,4** | rango habitual / desacoplamiento VD-AP y más mortalidad | **ASE 2025** (Mukherjee), **folios 152 y 173** | folio 152: «the TAPSE/PASP ratio generally falls within the range of 0.5–0.7 mm/mmHg» y «in PH, a TAPSE/PASP ratio in the range of 0.3-0.4 mm/mm Hg is associated with RV-PA uncoupling». Folio 173: la fila de la tabla. **Los dos folios comprobados en el pie impreso** (PDF 12 → 152, PDF 33 → 173) |
| (iv) | Terapia de resincronización | **< 0,45** | más mortalidad por cualquier causa, **HR 1,44** | **Stassen J, y col., ESC Heart Failure 2022** | n = 807; el corte sale de **análisis de splines**; HR 1,437 (IC 95 % 1,145-1,805; p = 0,002) en multivariable, mientras el TAPSE < 17 mm **no** fue independiente (HR 1,237; p = 0,061) |
| (v-a) | Insuficiencia cardíaca con fracción preservada, **hospitalizada** | **< 0,45** | más muerte o reingreso por insuficiencia cardíaca | **Wang J, y col., Clinical Cardiology 2024** (47:e24308) | n = 414 analizados de 648; el corte es el **óptimo por curva ROC** para muerte por cualquier causa; asociación independiente con el compuesto muerte o rehospitalización por IC |
| (v-b) | Insuficiencia cardíaca **aguda** con FEVI **> 40 %** | **< 0,38** | más mortalidad a largo plazo, **HR 2,21** | **Burgos LM, y col., Arch Peru Cardiol Cir Cardiovasc 2025;6(2):83-89** | n = 361 de 465; seguimiento mediano 20,9 meses; HR 2,21 (IC 95 % 1,26-3,81; p = 0,005) ajustado |

**La tarjeta no lleva ninguna nota de verificación ni reserva**: eso es estado interno del proceso
y vive acá y en `docs/PENDIENTES.md`. Lo que el médico lee en la tarjeta son los cortes que la app
puede respaldar, y nada más.

### VERIFICADA Y NO USADA — la serie de embolia pulmonar

**Lyhne MD, y col. «Right ventricular-pulmonary artery coupling for prognostication in acute
pulmonary embolism». Eur Heart J Acute Cardiovasc Care 2024;13:817-825.** Está en la biblioteca
(`13_Tromboembolia_pulmonar/zuae120.pdf`) y **se leyó**: registro **RIETE**, **4.478 pacientes**
(1.326 de riesgo bajo, 2.425 intermedio-bajo y 727 intermedio-alto), con **TAPSE/PASP < 0,44** y
**< 0,34** en los de riesgo intermedio-alto (aOR 4,37; IC 95 % 1,27-15,0) asociados a mortalidad a
30 días.

**Decisión de Maicol (15/10/2026): NO entra en la tarjeta.** Queda registrada acá como **fuente
disponible y no usada**, para que la próxima tanda que la necesite no tenga que volver a buscarla
ni vuelva a creer que falta.

### LO QUE SIGUE SIN PODERSE CITAR

- **El 0,36 en insuficiencia cardíaca.** Nace de **Guazzi M, y col., Am J Physiol Heart Circ
  Physiol 2013;305:H1373-H1381**, que **no está en la biblioteca**; se leyó sólo a través del
  metaanálisis de Heart Fail Rev 2024, en línea. Por la regla de la casa **no está verificado**.
  ⚠️ **Y desde el Z ese corte ya no se aplica en ninguna parte**: el tramo de 0,36 de la fila del
  Doppler tricuspídeo se retiró con su constante. La app dejó de afirmar en pantalla lo que la
  tarjeta se negaba a afirmar. `docs/PENDIENTES.md` → G1-6 queda **cerrado por retiro**, no por
  verificación.
- **La discrepancia que anotó Cowork, confirmada.** La **ASE 2025, folio 180**, escribe «The
  ESC/ERS guidelines recommend a TAPSE/PASP <0.36 mm/mm Hg as suggestive of PH» — y **la Tabla 10
  de la ESC/ERS 2022 no tiene ese número**: corta en **0,55**, y su Tabla 16 en 0,19 y 0,32.
  Barrido el PDF completo de la traducción: **el 0,36 no aparece en ninguna de las dos tablas**.
  O sea que la atribución de la ASE 2025 **no se pudo confirmar en el documento que esta
  biblioteca tiene**. No se corrige nada: se reporta.
- **El 0,46 de la IC con fracción levemente reducida** y el **0,406 de la reparación tricuspídea
  por catéter** siguen apareciendo **sólo en resúmenes**, sin texto completo leído. No se citan.

### El 0,32 de la pantalla de TEP — lo que cambió del diagnóstico, y lo que NO

El número está publicado y verificado: es el umbral de **riesgo bajo en hipertensión arterial
pulmonar** de la **Tabla 16**, no un criterio de tromboembolia. Eso ya estaba dicho (G1-2). Lo que
el Z agrega es una **medición nueva**: ese corte **participa de un VEREDICTO** en esa pantalla.
Ver `docs/PENDIENTES.md` → **Z4-TEP**.

---

## La tanda Z5 — la Tabla 11 completa, criterio por criterio, y qué NO dice la guía (2026-10-15)

**Documento:** Zoghbi WA *et al.*, *Guidelines for the Evaluation of Prosthetic Valve Function
With Cardiovascular Imaging*, J Am Soc Echocardiogr 2024;37(1).
Archivo: `05_Protesis_valvulares/Zoghbi_2024_Protesis.pdf`.
**Regla de folio: folio = página 1-based del PDF + 1**, comprobada en el pie impreso de cuatro
páginas (PDF 23 → 24, PDF 24 → 25, PDF 25 → 26, PDF 26 → 27).

### Tabla 11, folio 27 — leída RENDERIZANDO a 400 dpi

⚠️ **EL TEXTO EXTRAÍDO NO SIRVE PARA LEER LOS OPERADORES, y no es porque sea una imagen:** la
fuente del PDF codifica `≥` como **`$`** y `≤` como **`#`**, así que el extractor devuelve
«`$2.5`» y «`#5`». Hay que renderizar la página.

| Parámetro | Normal* | Possible stenosis† | Suggests significant stenosis*† | nota ‡ |
|---|---|---|---|---|
| Peak velocity, m/sec | `<1.9` | 1.9-2.5 | `≥2.5` | sí |
| Mean gradient, mm Hg | `≤5` | 6-10 | `>10` | sí |
| VTI(PrMv)/VTI(LVOT) | `<2.2` | 2.2-2.5 | `>2.5` | sí |
| EOA, cm² | `≥2.0` | 1-2 | `<1` | **no** |
| PHT, msec | `<130` | 130-200 | `>200` | **no** |

- **Nota `*`** — para válvulas mecánicas o biológicas; la exactitud diagnóstica es mejor cuando la
  mayoría de los parámetros son normales o anormales, respectivamente.
- **Nota `†`** — los valores intermedios motivan una evaluación más detallada: flujo aumentado,
  frecuencia cardíaca elevada o desajuste prótesis-paciente.
- **Nota `‡`** — esos parámetros **también** son anormales con regurgitación protésica
  significativa. **Marca tres: velocidad pico, gradiente medio y DVI. NO marca el AEO ni el THP.**
- **Nota `§`** — algunas prótesis biológicas pueden mostrar cortes algo más altos.

### Folio 24, prosa — los CUATRO criterios principales

Verificado en el texto corrido de la página cuyo pie impreso dice «24»: los criterios principales
para el diagnóstico de estenosis mitral significativa son un **gradiente medio `>10` mmHg a
frecuencia normal, un THP `>200` ms, un DVI `>2,5` y un AEO `<1` cm²`**.

⚠️ **ESA ENUMERACIÓN OMITE LA VELOCIDAD PICO**, que la Tabla 11 sí incluye. Es la única diferencia
entre la tabla y la prosa, y es la que decide **quién vota** en la app: la velocidad pico se
muestra con su banda y no entra en el conteo.
⚠️ **Los cuatro cortes coinciden letra por letra entre la prosa y la tabla**, así que no hubo
ninguna contradicción que dirimir y **ningún corte se movió**.

### Lo que la guía NO publica, y por eso el umbral es criterio EcoSmart

**No hay regla de integración.** Censado en el Z y re-verificado acá: la nota `*` habla de
**confianza** diagnóstica y no define un umbral de conteo; la prosa del folio 24 dice **cuáles**
son los criterios y no **cuántos** hacen falta; **no hay figura de algoritmo** para la estenosis
protésica mitral —las tres que existen son la 13 (velocidad pico aórtica), la 16 (IAo protésica) y
la 21 (IM protésica)—; y los Key Points del folio 29 no agregan ninguna.

Por eso el umbral de **dos o más** es **decisión de Maicol** y la tarjeta ⓘ lo declara como
criterio EcoSmart, con la nota de la guía al lado. **No se le atribuye a la ASE 2024.**

### Lo que esta tanda NO agregó

- **Ninguna cita nueva** en el panel de Evidencia.
- **Ningún corte nuevo**: los cuatro de la mitral y los dos juegos del DVI aórtico ya estaban
  verificados y registrados (ESC/EACTS 2025 folio 4663 y EAE/ASE 2009 Tabla 3 para la nativa;
  ASE 2024 Tabla 5 para la prótesis).
- **Ninguna fuente nueva en la biblioteca.**

## La tanda Z6 — la nota `‡` de la Tabla 11 y la Tabla 12, leídas en el original (2026-10-15)

**Documento:** Zoghbi WA *et al.*, *Guidelines for the Evaluation of Prosthetic Valve Function With
Cardiovascular Imaging*, J Am Soc Echocardiogr 2024;37(1).
Archivo: `05_Protesis_valvulares/Zoghbi_2024_Protesis.pdf`.
**Regla de folio: folio = página 1-based del PDF + 1**, comprobada otra vez en el pie impreso de la
página del PDF 26, que dice «27».

### La nota `‡` de la Tabla 11, folio 27 — qué marca y qué NO marca

Leída **renderizando la página a 400 dpi** —la fuente del PDF codifica `≥` como `$` y `≤` como `#`,
así que el texto extraído no sirve para los operadores— y confirmada además en el texto extraído,
que sí conserva los marcadores de nota:

| Parámetro de la Tabla 11 | ¿lleva `‡`? |
|---|---|
| Peak velocity, m/sec | **sí** |
| Mean gradient, mm Hg | **sí** |
| VTI(PrMv)/VTI(LVOT) — el DVI | **sí** |
| EOA, cm² | no |
| PHT, msec | no |

La nota dice, parafraseada: **esos parámetros también resultan anormales en presencia de una
regurgitación protésica significativa.** Habla de regurgitación **«significativa»**, sin graduarla.

⚠️ **ESO ES LO QUE DECIDIÓ LA RAMA DEL Z6-1.** La orden autorizaba retirar el gradiente medio del
voto —con el mismo umbral que la app ya aplica al DVI— si la guía hablaba de regurgitación
«significativa», «moderada o mayor» o sin precisar grado, y la obligaba a parar si hablaba **sólo de
regurgitación severa**. Dice «significativa», así que se aplicó. La **velocidad pico** lleva la misma
marca y **no se tocó**: no vota (la prosa del folio 24 la omite de los criterios principales), de
modo que retirarla no cambiaría ningún veredicto y sólo le quitaría al médico la banda que la tabla
sí publica.

### La Tabla 12, folio 28 — el gradiente con el THP normal

**Título, parafraseado:** hallazgos ecocardiográficos transtorácicos sugestivos de regurgitación
protésica mitral significativa **en válvulas mecánicas con THP normal**. Sus cuatro filas:

| Hallazgo | Sensibilidad | Especificidad | Comentario de la tabla |
|---|---|---|---|
| Velocidad pico mitral `≥ 1,9` m/s | 90 % | 89 % | considerar también flujo alto y PPM |
| VTI(PrMV)/VTI(LVOT) `≥ 2,5` | 89 % | 91 % | el error de medición crece en fibrilación auricular |
| **Gradiente medio `≥ 5` mmHg** | **90 %** | **70 %** | **a frecuencias fisiológicas; considerar flujo alto y PPM** |
| Velocidad máxima del chorro de IT `> 3` m/s | 80 % | — | — |

Su nota `*` atribuye los datos a Olmos *et al.* y agrega que, con la velocidad pico **y** el DVI
elevados y el THP normal, la especificidad se acerca al 100 %.

El pie de la **Figura 20, folio 29**, razona igual sobre un caso: un cociente de VTI de 3 alerta
sobre una regurgitación concomitante **en ausencia de estenosis**, inferida de un THP normal.

⚠️ **LA AFIRMACIÓN DE COWORK QUEDA VERIFICADA, CON UNA ACOTACIÓN QUE LA GUÍA PONE Y LA ORDEN NO
TENÍA.** Es cierto que con el THP normal un gradiente medio de 5 mmHg o más orienta a regurgitación
y no a estenosis — pero el título de la Tabla 12 dice **«in mechanical valves»** con todas las
letras. La app lo aplica sólo a las prótesis **mecánicas**; con una biológica el gradiente cuenta
como hasta hoy. Extenderlo sería aplicar un corte fuera del alcance de su fuente.

⚠️ **Y SÓLO SE RETIRA LO QUE ESTÁ POR ENCIMA DE LA BANDA NORMAL DE LA TABLA 11** (`≤ 5` mmHg). El 5
exacto es el único punto donde las dos tablas se pisan —la 11 lo llama normal y la 12 arranca en
`≥ 5`— y se conserva la lectura de la Tabla 11, que es la que esta pantalla publica.

### Lo que esta tanda NO agregó

- **Ninguna cita nueva** en el panel de Evidencia.
- **Ningún corte nuevo ni movido**: los cinco de la Tabla 11 y los dos juegos del DVI aórtico siguen
  exactamente donde estaban.
- **Ninguna fuente nueva en la biblioteca.**
- **Ningún texto nuevo en el informe firmado.** La guía propone además *mostrar* que el hallazgo
  orienta a regurgitación; la orden lo prohíbe expresamente y queda como propuesta en
  `docs/PENDIENTES.md`.

### La tanda Y1 — la vista 2D no lleva ninguna cita

El esquema 2D es **cualitativo** y **de sólo lectura**: no aplica ningún corte propio, no gradúa
nada y no afirma nada que la app no haya publicado antes. Todo lo que muestra —grados, categorías de
cavidades, geometría y veredictos protésicos— lo calcularon y lo citaron otras funciones, cada una
con su fuente registrada en este archivo. **Por eso no lleva ni una cita: no hay en la vista una
sola afirmación clínica propia que citar.** Es el mismo criterio con que el panel de Evidencia
declara que una banda de plausibilidad va sin cita.


---

## Las tandas «Y1b» y «Y2» (2026-10-16) — por qué NO llevan ninguna cita nueva

El **Y1b** es tamaño, estilo y disposición de la vista 2D: no toca un corte, un grado ni un texto
clínico, así que no hay nada que citar.

El **Y2** agrega a cada tarjeta de esa vista el «porqué» de su grado, y **todo lo que publica lo
LEE de la pantalla de Válvulas**: el nombre del criterio sale de su propio rótulo, el valor con su
unidad y su redondeo del span que la app ya pintó, el grado del nodo que su fila ya publica, la
línea «Decide» del renglón integrado, el aviso de discordancia de su propio nodo y el fundamento
del cajón del ajuste manual. **No hay un solo corte nuevo, ninguna banda nueva y ninguna frase
clínica nueva**: los únicos textos que esta tanda escribe son los rótulos de interfaz «Ver
criterios», «Ocultar criterios», «Decide: », «Fundamento: », «no vota» y «decide». Por eso ninguna
fila de ninguna tarjeta lleva corchete de cita: lo que afirma ya lo afirma la pantalla, con la
fuente que esa pantalla declara.

### Lo único que se volvió a verificar en el original: el DVI protésico aórtico

Pedido como control de solo lectura. **ASE 2024 (Zoghbi), Tabla 5 — «Doppler parameters of
prosthetic valves in the aortic valve position», folio 19** (página 18 del PDF; folio = página + 1,
**comprobado en el pie impreso**: «Journal of the American Society of Echocardiography · Volume 37
Number 1 · Zoghbi et al · 19»). La fila `DVI` publica, en sus tres columnas:

> Normal `>0.35` · Possible stenosis `0.25-0.35` · Suggests significant stenosis `<0.25`

y la nota de la tabla declara que la estenosis significativa pide **al menos un parámetro
dependiente del flujo y uno independiente del flujo**. Coincide carácter por carácter con
`EA_PROT_CRIT.savr_dvi_normal_min` (0,35, estricto) y `savr_dvi_signif_max` (0,25), que son los que
la app aplica desde el W2-B. **No se movió ningún corte.** La medición de qué valor compara cada
consumidor está en `docs/PENDIENTES.md` → **Y2-7**.

---

## La tanda «Y1c» (2026-10-16) — por qué NO lleva ninguna cita nueva

Es **sólo presentación**. La vista 2D pasa de ventana flotante a panel en línea, el botón gana un
estado prendido, el dibujo recupera su alto y se corrigen dos defectos de maquetación. Censado y
medido contra HEAD:

- **Ningún corte, ninguna banda, ninguna regla de integración y ningún grado se movieron.** A/B
  con el **PDF, el PPT y el PDF de auditoría generados de verdad**, en cuatro escenas: informe en
  los tres estilos, EN SUMA, grados, cápsulas, Laboratorio y las **440 columnas del Excel clave
  por clave** salen **idénticos**, con **0 diferencias**.
- **El texto de las tarjetas, de la tabla de cavidades y de la nota tampoco cambia**: A/B en ocho
  escenas por dos motores, **0 diferencias**, con las listas «Ver criterios» abriendo igual.
- Lo único que se agrega a la pantalla es el **`title`** de la línea de fase, que repite palabra
  por palabra el texto que esa misma línea ya imprime («contracción isovolumétrica», «eyección»,
  «relajación isovolumétrica», «llenado ventricular», «contracción auricular»). No es una
  afirmación clínica nueva: es el mismo rótulo, disponible para un lector de pantalla cuando el
  renglón se recorta.
- Las dos decisiones de esta tanda —los 240 px de la columna central y los 220×300 del lienzo—
  salen de **medir la app**, no de una guía: 218,25 px es lo que pide el texto de fase más largo a
  11 px de tipografía, y 196×300 es lo que ocupa el dibujo con el `viewBox` que `fitView` produce.
  Una medida de maquetación **no lleva cita**, igual que una banda de plausibilidad.

El panel sigue sin publicar una sola cita, como el Y1 ya dejó escrito: el dibujo es cualitativo y
su nota al pie lo dice.

---

## La AURÍCULA IZQUIERDA por volumen indexado — la tanda «H» (2026-10-16)

### `aseCamaras2015` — ASE/EACVI, cuantificación de cavidades

**Lang RM, Badano LP, Mor-Avi V, et al. «Recommendations for Cardiac Chamber Quantification by
Echocardiography in Adults: An Update from the American Society of Echocardiography and the
European Association of Cardiovascular Imaging.» J Am Soc Echocardiogr 2015;28:1-39.**

En disco: `01_VI_y_camaras/Lang_2015_Cuantificacion_Cavidades.pdf` (**la traducción al
español**) y `Chamber-quantification.-Guidelines-and-standards.-ASE-2015.pdf` (**el original
inglés**, 53 páginas).

⚠️ **SE CITA DEL INGLÉS**, por la regla de la casa que la ESC/EACTS 2025 dejó escrita con todas
las letras: una traducción no cierra un hallazgo de wording.
⚠️ **Y LA REGLA DE FOLIO DE ESTE PDF NO ES «PÁGINA + 1»: ES «PÁGINA».** Comprobado en el pie
impreso —la página 11 del PDF termina con `Lang et al` y el número **11**, y la 10 arranca con
**10** `Lang et al`—. La regla «+1» que traía la orden corresponde al PDF en español, que pagina
distinto.

#### El volumen indexado de la AI — Tabla 4, folio 10, VERIFICADO EN TEXTO COMPLETO

La tabla se titula literalmente «Normal ranges and severity partition cutoff values for
2DE-derived LV EF and LA volume», y su fila `Maximum LA volume/BSA (mL/m2)` publica:

| | Normal | Levemente anormal | Moderadamente anormal | Severamente anormal |
|---|---|---|---|---|
| **Varón** | `16–34` | `35–41` | `42–48` | `>48` |
| **Mujer** | `16–34` | `35–41` | `42–48` | `>48` |

⚠️ **LAS DOS COLUMNAS IMPRIMEN LOS MISMOS CUATRO VALORES**, así que esta clasificación **no se
separa por sexo** —a diferencia de la masa indexada y de los volúmenes del VI, que sí—. Un
«corte por sexo» para la AI sería inventado.

**NINGÚN CORTE SE MOVIÓ.** Los cuatro son exactamente los que la app ya aplicaba (`<=34` normal,
`<=41` leve, `<=48` moderada, `>48` severa), en sus dos copias —la cápsula de AI/VI y el bloque 4
de `generarInforme`—, y lo que esta tanda hizo fue darles **un solo dueño** (`AI_VOL_BANDAS` +
`aiVolClasificar`). Medido por los seis bordes con la superficie corporal fijada en 2,00 exacta:
34,0 normal · 34,1 leve · 41,0 leve · 41,1 moderada · 48,0 moderada · 48,1 severa.

El mismo documento respalda, en su prosa del folio 28, el límite superior de normalidad:
el valor normal alto del volumen de AI por eco 2D es de **34 mL/m²**, que es
`UMBRAL_LAVI_DILATADO` y es además el corte que las tres guías de función diastólica ya usan
como criterio morfológico (ver `aseDiast2025`, `bseDiast2024` y `aseDiast2016` en este archivo).

#### Lo que esta tanda NO citó, y por qué

Las otras dos preguntas de la aurícula —«¿el diámetro AP marca dilatación?» (`>= 40 mm`) y «¿el
área?» (`> 20 cm²`)— **no se tocaron** y su registro sigue siendo el que ya tenían. La tanda del
2026-09-27 ya había retirado de ahí una graduación por diámetro que la guía **no publica**.

### Las dos correcciones del PDF — SIN NINGUNA CITA NUEVA

Ni el «%» del colapso de la VCI ni el símbolo del sexo tienen fuente clínica: son **notación**.
El primero alinea el PDF con lo que el informe narrativo, el PPT y la propia `<option>` de la
pantalla ya escribían; el segundo es una decisión de presentación de Maicol. **No se agregó
ningún corchete al panel de Evidencia por esta tanda.**

---

## La tanda «Y3b + Wilkins + I» (2026-10-16) — una CONFIRMACIÓN y dos ausencias

### El score de Wilkins: los cortes se CONFIRMARON y no se movieron

La unificación de las dos calculadoras **no cambió ningún corte**. Los tres siguen siendo los que ya
están verificados en este archivo:

- `≤ 8` favorable y `> 11` no favorable → **`wilkins1988`**, artículo original, **p. 307**;
- `9-11` «El score no predice el resultado» → el mismo artículo, misma página, que es el literal del
  que sale `WILK_9_11`;
- el `> 8` que la app muestra en el panel de Evidencia sigue atribuido **«según la guía»** y **no** a
  Wilkins, porque la ESC/EACTS 2025 lo publica sin atribuírselo y remite a su Supplementary Table S3,
  que **no está en la biblioteca** (ver la entrada de `wilkins1988` y la de la Tabla S3).

**Esta tanda no agrega ninguna cita.**

### ⚠️ La fórmula de BALIK no está en la biblioteca

La app convierte la separación pleural en volumen con `ml = mm × 20` (`_balikVol`) desde antes de esta
tanda, y lo publica en el informe y en el EN SUMA. **Censada la biblioteca completa** —las dieciocho
subcarpetas más una búsqueda de texto en los PDF candidatos—: **no hay un solo documento que contenga
la fórmula ni el nombre**.

Lo que **sí** hay es otro método, verificado de paso:

| Clave | Documento | Folio | Qué dice |
|---|---|---|---|
| `boraEteCriticos2024` | Bora V, Pulijal SV. *Transesophageal Echocardiography in Critical Care*. **Current Pulmonology Reports** 2024;13:152-172 | **167** | el **método de Capper**: volumen = área de sección máxima × longitud axial, medidas avanzando la sonda; y que las líneas B **de tres o más** indican edema o enfermedad intersticial |

⚠️ **EL MÉTODO DE CAPPER NO SIRVE PARA REEMPLAZAR A BALIK EN ESTA APP**: pide dos medidas que no
tienen campo. Así que la fórmula de Balik **se reusó tal cual, NO se escribió de memoria y NO se le
agregó entrada**: queda **sin verificar al estándar de la casa**, declarada en
`docs/PENDIENTES.md` → Y3b-5. Para cerrarlo hace falta Balik M, et al. *Intensive Care Med* 2006 en
la biblioteca.

### ⚠️ El protocolo POCUS pulmonar tampoco está, y las dos separaciones de líneas B quedaron SIN HACER

La orden pedía verificar qué significan las separaciones de **≈3 mm** y **≈7 mm** de las líneas B y
**cómo las rotula la fuente**, sin inventar nada si no estaba. **No hay ningún protocolo de ecografía
pulmonar en la biblioteca.** La única mención de líneas B es la de `boraEteCriticos2024`, folio 167,
que habla de **tres o más** por espacio y **no menciona ninguna separación en milímetros**.

El selector sigue ofreciendo **focal** y **difuso**, como hasta hoy, y la oración del informe no
cambió. `docs/PENDIENTES.md` → Y3b-6.

---

## La tanda «J» (2026-10-16) — por qué NO lleva ninguna cita nueva

Las cuatro partes se midieron y **ninguna agrega, mueve ni retira un corte clínico**, así que no
hay nada que verificar contra una guía:

* **J1 — la AI con volumen que no se puede indexar.** No es un corte nuevo: es un **estado**. Los
  cuatro cortes del volumen indexado siguen siendo los de **ASE/EACVI 2015 (Lang), Tabla 4, folio
  10**, verificados en texto completo en la tanda H, y `aiVolClasificar` —su único dueño— no se
  tocó. Lo que entra es la frase que **declara** la medición sin clasificarla, y la guía no tiene
  nada que decir sobre un paciente al que no se le midieron el peso y la talla.
  ⚠️ La frase nueva **no afirma ni niega dilatación**, así que tampoco invoca a esa tabla. La
  única cláusula con contenido de guía es «la guía lo gradúa sólo por volumen indexado», que es
  exactamente lo que la rama de `aiGeoMedido` ya decía desde la tanda H y que esa Tabla 4
  respalda: el diámetro AP y el área no tienen bandas de grado en ella.
* **J2 — la UNA línea de la AI en el PPT.** Elige **cuál de tres valores ya medidos se publica**
  y no clasifica nada. Las bandas de plausibilidad que usa (`ai_area [3,60]`, `ai_diam [10,90]`)
  son las que ya existían vía `_labRango`, y **son rangos de lo medible, no criterios**: por la
  regla de la casa van **sin cita**.
* **J3 — la identificación del paciente.** Es administrativo, no clínico.
* **J4 — la disposición del panel de frases.** Es maqueta.

**Ninguna entrada de este archivo se modificó**, y la única que esta tanda consulta —
`aseCamaras2015`— queda como la dejó el H.

---

## La tanda K (2026-10-16) — por qué NO lleva ninguna cita nueva

Los seis commits son **disposición, corrección de dibujo y un defecto de estado**. No entra ni un
corte, ni una banda, ni una regla de integración, ni una frase del informe firmado:

- **K0a** limpia el lienzo entero y acota el largo del chorro. `M3D_JET_LEN_MAX = 3.6` es un
  **parámetro de DIBUJO**, elegido midiendo el recorte en 360 orientaciones, no un umbral
  clínico: el esquema es cualitativo y su pie lo dice. Va **sin cita**, por la misma regla con la
  que una banda de plausibilidad va sin corchete.
- **K0b** y **K2** mueven bloques de pantalla.
- **K0c** reproduce la brújula de `docs/3d/2b_demo_mitral_vistas_ete.html`, que es material propio
  de la app. Sus cinco ejes —anterior, posterior, lateral, medial y auricular— son nomenclatura
  anatómica corriente, y **el único hecho con fuente es de qué lado cae lo lateral**, que ya está
  citado: ASE/SCA/STS 2020 (Nicoara et al, JASE 33:6), **folio 695**, la entrada del Y3-1. Lo que
  esta tanda hace es darle a ese hecho **un dueño único** (`M3D_ORIENT`), no cambiarlo.
- **K1** corrige de qué depende que el bull's eye entre al PDF. Los colores y los nombres de la
  escala de motilidad no se tocaron: siguen saliendo de `CONTR_MOTILIDAD`.
- **K3** reordena controles que ya existían y no mueve un solo valor.

⚠️ **LA TABLA «REFERENCIA DE COLORES» QUE SE RETIRÓ NO ERA UNA FUENTE Y ADEMÁS DISCREPABA DEL
DUEÑO:** su «Normal» decía `#2a2f3f` donde `CONTR_MOTILIDAD[0].color` es `#22C55E`. Lo que queda
en pantalla (`#contr-leyenda`) deriva del dueño.

---

## La tanda «L» — la AURÍCULA y el VENTRÍCULO izquierdos, dato por dato (2026-10-16)

### `aseCamaras2015` — ASE/EACVI 2015 (Lang RM y col.), leída en el ORIGINAL inglés

Archivo: `EcoSmart_Biblioteca_Fuentes/01_VI_y_camaras/Chamber-quantification.-Guidelines-and-standards.-ASE-2015.pdf`
(53 hojas). **DOI `10.1016/j.echo.2014.10.003`, leído en el pie de la hoja 1 del propio
documento** — no hizo falta buscarlo afuera.

⚠️ **REGLA DE FOLIO, COMPROBADA EN EL PIE IMPRESO Y NO POR ARITMÉTICA:** en el **cuerpo** de la
guía el folio **coincide** con la hoja del PDF (la hoja 7 dice «Lang et al 7»; la 10, «10 Lang et
al»; la 17, «Lang et al 17»). En el **APÉNDICE no**: la hoja 47 lleva el folio **39.e8** y la 53
el **39.e14**. El que cite una tabla suplementaria por su número de hoja apunta a otro lugar.

| Dato | Tabla o figura | Folio | Hoja | Lo que dice, literal |
|---|---|---|---|---|
| Volumen AI indexado | Tabla 4 | 10 | 10 | `Maximum LA volume/BSA (mL/m2)` 16-34 · 35-41 · 42-48 · >48, **los mismos valores en las dos columnas de sexo** |
| FEVI (ASE) | Tabla 4 | 10 | 10 | varón 52-72 · 41-51 · 30-40 · <30; mujer 54-74 · 41-53 · 30-40 · <30 |
| Masa indexada, límite normal | Tabla 6 | 17 | 17 | `LV mass/BSA (g/m2)` mujeres **43–95**, hombres **49–115** (método lineal) |
| Espesor parietal relativo | Tabla 6 | 17 | 17 | `Relative wall thickness (cm)` 0,22–0,42 (M) y 0,24–0,42 (H) |
| Los cuatro cuadrantes | Figura 6 | 17 | 17 | «concentric remodeling (normal LV mass with increased RWT ≥ 0.42) or normal geometry (RWT ≤ 0.42)… increased LV mass can have either concentric (RWT ≥ 0.42) or eccentric (RWT ≤ 0.42) hypertrophy» |
| Gravedad de la hipertrofia | Tabla supl. 3 | 39.e8 | 47 | `LV mass/BSA (g/m2)` H 49–115 · 116–131 · 132–148 · >148; M 43–95 · 96–108 · 109–121 · >121 |
| Volumen telediastólico indexado | Tabla supl. 3 | 39.e8 | 47 | H 34–74 · 75–89 · 90–100 · >100; M 29–61 · 62–70 · 71–80 · >80 |
| Volumen telesistólico indexado | Tabla supl. 3 | 39.e8 | 47 | H 11–31 · 32–38 · 39–45 · >45; M 8–24 · 25–32 · 33–40 · >40 |
| Diámetro diastólico | Tabla supl. 3 | 39.e8 | 47 | H 4,2–5,8 · 5,9–6,3 · 6,4–6,8 · >6,8 cm; M 3,8–5,2 · 5,3–5,6 · 5,7–6,1 · >6,1 cm |
| Diámetro sistólico | Tabla supl. 3 | 39.e8 | 47 | H 2,5–4,0 · 4,1–4,3 · 4,4–4,5 · >4,5 cm; M 2,2–3,5 · 3,6–3,8 · 3,9–4,1 · >4,1 cm |
| Diámetro AP de la AI | Tabla supl. 9 | 39.e14 | 53 | `AP dimension (cm)` mujeres **2,7–3,8**, hombres **3,0–4,0** |

**Lo verificado coincide dígito por dígito con lo que la app aplica** en el volumen indexado de
la AI, la masa indexada y su gravedad, el espesor parietal relativo, los cuatro cuadrantes y los
dos volúmenes indexados del VI. Los que **no** coinciden están abajo.

### Lo que quedó «por verificar», con el motivo

* **El área de la AI (> 20 cm²).** Esta guía **no publica ningún corte de área**: en el folio 25
  dice que el diámetro AP «should not be used as the sole measure of LA size» y que, con la
  literatura de volúmenes, informar el área es **innecesario**; su Tabla suplementaria 9 da el
  área **indexada** como media ± DE, no un corte. El 20 cm² viene de la edición 2006 y la app lo
  declara como criterio propio. **No se le puso fuente** y la tarjeta no publica línea de fuente
  para esa barra.
* **Las categorías de FEVI de la app (≥ 50 / 40-49 / 30-39 / < 30, iguales en los dos sexos).**
  No son las de esta guía, que corta por sexo en 52 y 54 y usa bandas 41-51 y 41-53. No se
  encontró en la biblioteca un documento que publique esta partición, así que la ficha queda «por
  verificar» y la barra sale sin fuente.

### Lo que la app aplica distinto de la guía (declarado, NO corregido)

| Dato | La guía | La app | Dónde queda |
|---|---|---|---|
| Diámetro AP de la AI | techo normal **4,0 cm** en el varón y **3,8** en la mujer | un corte único de **40 mm** para los dos | `PENDIENTES.md` → L-1 |
| Diámetro diastólico del VI | por sexo, techo normal 5,8 (H) y 5,2 cm (M) | **58 y 65 mm** sin sexo, con respaldo por volumen indexado | `PENDIENTES.md` → L-2 |
| FEVI | por sexo, 52 y 54 % | **50 %** para los dos, y bandas distintas | `PENDIENTES.md` → L-3 |
| Diámetro sistólico del VI | cuatro bandas por sexo | **no lo clasifica en ninguna superficie** | `PENDIENTES.md` → L-4 |
| Espesor parietal relativo | la Figura 6 escribe `≥ 0,42` y `≤ 0,42`, que **se solapan en el 0,42 exacto** | el 0,42 cae del lado concéntrico | `PENDIENTES.md` → L-5 |

### Lo que esta tanda NO cita

Ninguna barra ni ninguna entrada de Referencias publica una fuente que no esté en la tabla de
arriba. Los límites de dibujo de cada barra (`lo` y `hi`) **no llevan fuente a propósito**: son
el rango de lo medible que el gráfico encuadra, no un criterio — la misma regla que esta casa
aplica a las bandas de plausibilidad.

---

## La tanda «M» (2026-10-16) — AD/VCI, VENTRÍCULO DERECHO y AORTA

Dieciséis fichas nuevas (`DIM-AD-001`, `VCI-001`, `VCI-002`, `DIM-VD-001` a `004`, `FUN-VD-001`
a `006` y `AOR-001` a `003`). **Diez verificado · cuatro parcial · dos por verificar.**

### Las dos guías, con su regla de folio comprobada en el pie impreso

| | documento | archivo | regla de folio |
|---|---|---|---|
| **ASE 2025** | Mukherjee M y col., *Guidelines for the Echocardiographic Assessment of the Right Heart in Adults…*, ASE, J Am Soc Echocardiogr 2025;38(3):141-186 · DOI **10.1016/j.echo.2025.01.006** (leído en el pie de la hoja 1 del propio PDF) | `03_VD_y_corazon_derecho/Echocardiographic-assessment-of-Right-Heart.-JASE-2025.pdf` (46 hojas) | **folio = hoja + 140**, comprobado en tres pies: hoja 5 → «145», hoja 20 → «160», hoja 24 → «164» |
| **ASE/EACVI 2015** | Lang RM y col., *Recommendations for Cardiac Chamber Quantification by Echocardiography in Adults*, J Am Soc Echocardiogr 2015;28:1-39 · DOI 10.1016/j.echo.2014.10.003 | `01_VI_y_camaras/Chamber-quantification.-Guidelines-and-standards.-ASE-2015.pdf` (53 hojas) | en el **cuerpo**, folio = hoja (hoja 32 → pie «32 / Lang et al»); en el **apéndice** no |

⚠️ **LA ASE 2025 CODIFICA `≥` COMO `$` Y `≤` COMO `#` EN SU TEXTO EXTRAÍDO.** La Tabla 1 sale
como «RVWT, cm · <0.5 · $0.5 to #0.7 · >0.7 to #0.9 · >0.9». Hay que traducirlos para leerla, y
quien no lo sepa lee los operadores al revés.

### Los once datos verificados, uno por uno

| ficha | dato | lo que dice el original | tabla o figura · folio · hoja |
|---|---|---|---|
| `VCI-002` | PmAD estimada | «If the IVC diameter is normal and collapses ≥50% … the RAP is normal (3 mm Hg)… An enlarged IVC diameter that does not collapse <50% with a sniff suggests an elevated RAP (15 mm Hg)… In indeterminate cases, an intermediate value of 8 mm Hg» + Key Point «RAP values of 3, 8, or 15 mm Hg are assigned using an IVC diameter cutoff of 2.1 cm» | Presión auricular derecha · **160** · 20 |
| `DIM-VD-002` | Diámetro medio | «a diameter >41 mm at the base and **>35 mm at the midlevel** … indicates RV dilatation» y la Tabla 8, fila «RV mid diameter (mm): 19-35» | Tabla 8 y §7.1 · **20** y 17 · 20 y 17 |
| `DIM-VD-004` | Pared libre | Tabla 1, fila `RVWT, cm`: `<0.5 · ≥0.5 a ≤0.7 · >0.7 a ≤0.9 · >0.9` | Tabla 1 · **145** · 5 |
| `FUN-VD-001` | TAPSE | «generally, **TAPSE < 17 mm** is highly suggestive of RV systolic dysfunction» | §8.2 · **19** · 19 |
| `FUN-VD-002` | Onda S′ | «An S′ velocity **< 9.5 cm/sec** measured on the free-wall side indicates RV systolic dysfunction» | §8.4 · **20** · 20 |
| `FUN-VD-004` | FEVD por 3D | Tabla 1, fila `3D RVEF, %`: normal `>45` | Tabla 1 · **145** · 5 |
| `FUN-VD-005` | Índice de Tei por DTI | Tabla 1, fila `Tissue Doppler RV MPI`: normal `<0.55` (la del Doppler pulsado es `<0.40`) | Tabla 1 · **145** · 5 |
| `FUN-VD-006` | Tiempo de aceleración pulmonar | Tabla 1, fila `RVOT AccT, ms`: normal `>105` | Tabla 1 · **145** · 5 |
| `AOR-002` | Nomogramas de los senos de Valsalva | las tres ecuaciones con su SEE y su r, **leídas de la imagen** (ver abajo) | Figura 13 · **32** · 32 |
| `AOR-003` | Dimensiones normales de la raíz por sexo | Tabla 14: senos 3,4 ± 0,3 (H) y 3,0 ± 0,3 cm (M); indexados 1,7 ± 0,2 y 1,8 ± 0,2 cm/m²; unión sinotubular 2,9 ± 0,3 y 2,6 ± 0,3; aorta ascendente proximal 3,0 ± 0,4 y 2,7 ± 0,4; anillo 2,6 ± 0,3 y 2,3 ± 0,2 | Tabla 14 · **32** · 32 |

### La Figura 13, leída de la IMAGEN y medida

El texto extraído de la hoja 32 trae el pie de la figura y la Tabla 14, pero **ninguna de las
tres ecuaciones**: están dentro del bitmap. Se renderizó la página a **500 ppp** y se leyeron los
tres paneles:

| panel | rótulo impreso | ecuación | SEE | r | P |
|---|---|---|---|---|---|
| A | «Children and adolescents» | y = 1.02 + 0.98x | 0.18 | 0.93 | < .0005 |
| B | «Adults 20-39 years» | y = 0.97 + 1.12x | 0.24 | 0.71 | < .0005 |
| C | «Adults >40 years» | y = 1.92 + 0.74x | 0.37 | 0.40 | < .0005 |

Ejes: X «Body Surface Area (m²)», Y «Sinuses of Valsalva (cm)». Pie de la figura, literal: «The
95% confidence intervals for aortic root diameter at sinuses of Valsalva on the basis of BSA in
children and adolescents (A), adults aged 20 to 39 years (B), and adults aged ≥40 years (C).
Reprinted with permission from Roman et al.¹⁹⁵». Fuente original: **Roman MJ, Devereux RB,
Kramer-Fox R, O'Loughlin J. Am J Cardiol 1989;64:507-512.**

⚠️ **LA GUÍA NO DICE CÓMO SE CONSTRUYE LA BANDA**, sólo «95% confidence intervals». Se comprobó:
calibrando los dos ejes con sus marcas impresas y leyendo el borde dibujado columna por columna,
a superficie corporal 2,0 y 2,2 m² los bordes caen a **0,003 a 0,063 cm** de `ecuación ± 1,96 ×
SEE` en los paneles B y C. A 1,8 m² el rótulo «SEE = …» corta la lectura del borde superior: esa
fila no sirve, y hay que saberlo antes de creerle.

⚠️ **EL RANGO DE SUPERFICIE CORPORAL QUE CADA PANEL DIBUJA, MEDIDO EN LA IMAGEN:** A de **0,20 a
2,02**, B de **1,29 a 2,53** y C de **1,32 a 2,40** m². La app lo guarda redondeado **hacia
adentro** (0,25-2,00 · 1,30-2,50 · 1,30-2,40), que es el lado conservador.

⚠️ **LA GUÍA SE CONTRADICE EN EL LÍMITE DE 40 AÑOS, y los dos textos están impresos:** el cuerpo
del folio 32 escribe los tres estratos como «<20, **20 to 40**, and >40 years» y el pie de la
Figura 13 dice «adults aged **≥40** years (C)»; el rótulo dentro del gráfico C dice «>40».
Decisión de Maicol: **los 40 exactos van al B**.

⚠️ **DERECHOS: la imagen NO se reproduce.** Su pie dice «Reprinted with permission from Roman et
al.», o sea derechos del editor y de los autores originales. Lo que se usa son las ecuaciones y
los errores estándar —datos numéricos— citando a Lang 2015 y a Roman 1989, y el dibujo de la app
es propio: otros ejes, la unidad en milímetros y el punto del paciente adentro.

### Lo que quedó «parcial» o «por verificar», con el motivo

| ficha | estado | por qué |
|---|---|---|
| `DIM-AD-001` · área de la AD | parcial | la app corta en **18 cm²** y la **Tabla 1 (folio 145)** y el Key Point (folio 143) de la ASE 2025 cortan en **19**. El 18 SÍ está en esa guía, pero en otro contexto: el folio **164** lo nombra como *signo de PAD elevada* («RA area > 18 cm2»), no como límite de normalidad del tamaño. |
| `VCI-001` · diámetro de la VCI | parcial | la guía escribe «A normal IVC diameter is **≤2.1 cm**» y la app aplica **`< 21`**: a 21,0 mm exactos la guía dice normal y la app dilatado. |
| `DIM-VD-001` · diámetro basal | parcial | el **41** está verificado (Tabla 8, folio 20: «25-41»; §7.1, folio 17: «>41 mm … indicates RV dilatation»), pero **la banda «leve hasta 45» no está en esa guía**: la Tabla 1 de la ASE 2025 corta leve en **4,4 cm**. |
| `FUN-VD-003` · FAC | parcial | el **35 %** está verificado (§8.3, folio 19: «RV FAC < 35% indicates RV systolic dysfunction»); **el 25 % de «disfunción severa» no está en ninguna de las dos guías** — la Tabla 1 de la ASE 2025 gradúa `≤35 a >29 · ≤29 a >22 · ≤22`. |
| `DIM-VD-003` · diámetro longitudinal | por verificar | la app usa **86 mm** y **no está en ninguna de las dos**: Lang 2015, Tabla 8, folio 20 da «59-**83**» y la ASE 2025, Tabla 1, folio 145 da «< **8,2** cm». |
| `AOR-001` · cortes por segmento | por verificar | son **criterio propio de EcoSmart** por decisión de Maicol. El corte de 40 mm **no se le atribuye a ninguna guía** y la ficha no publica fuente. |

### Lo que esta tanda NO cita

Ninguna barra, tabla ni entrada de Referencias publica una fuente que no esté arriba. El corte de
40 mm de la raíz aórtica sale **sin línea de fuente**, y los cinco cortes por segmento de
`ref-ao2` salen **sin corchete**. Los límites de dibujo de cada barra y los ejes del nomograma no
llevan fuente: son el rango que el gráfico encuadra, no un criterio.

---

## La tanda LS — la AI y el VI por SEXO, leídos en el original (2026-10-16)

Todo lo de abajo se **vio en el PDF original**, extrayendo sólo las páginas necesarias y
comprobando el folio en el **pie impreso** de cada una. Lo que no se pudo ver está al final, con
el motivo.

### Las tres fuentes, con su regla de folio comprobada

| Documento | Dónde está | Regla de folio | DOI (leído en el pie de su hoja 1) |
|---|---|---|---|
| **ASE/EACVI 2015** — Lang RM y col., *Recommendations for Cardiac Chamber Quantification by Echocardiography in Adults*, JASE 2015;28:1-39 | `EcoSmart_Biblioteca_Fuentes/01_VI_y_camaras/Chamber-quantification.-Guidelines-and-standards.-ASE-2015.pdf` (53 hojas) | **en el cuerpo, folio = hoja** (la hoja 10 imprime «10 Lang et al», la 17 «Lang et al 17»); **en el apéndice, NO**: la hoja 47 lleva el folio `39.e8` y la 53 el `39.e14` | `10.1016/j.echo.2014.10.003` |
| **ASE/AEE 2005** — Lang RM y col., *Recommendations for Chamber Quantification*, JASE 2005;18:1440-1463 | `…/01_VI_y_camaras/Chamber-Quantification.pdf` (24 hojas) | **folio = hoja + 1439** (hoja 9 → 1448, hoja 17 → 1456), comprobado en el pie | `10.1016/j.echo.2005.10.005` |
| **ESC 2021 de insuficiencia cardíaca** — McDonagh TA y col., traducción de la Sociedad Española de Cardiología, Rev Esp Cardiol 2022;75(6):523.e1-523.e114 | `…/01_VI_y_camaras/S0300893221005236.pdf` (114 hojas) | **folio = `523.e` + hoja** (la hoja 11 imprime «e11» en su pie) | `10.1016/j.recesp.2021.11.012` |

⚠️ **DE LA ESC 2021 SÓLO HAY LA TRADUCCIÓN, Y SE DECLARA.** La regla de la casa es citar del
original inglés —la ESC/EACTS 2025 en español ya dio vuelta un hallazgo entero por una palabra
omitida—. Acá lo que se leyó son **números y operadores**, que son inequívocos (`FEVI ≤40%`,
`FEVI 41-49%`, `FEVI ≥50%`) y además coinciden con el texto del cuerpo de la misma hoja. El
original inglés **no está en la biblioteca**; si entra, conviene re-verificar los dos operadores.

### Lo verificado, dato por dato

| Dato | Lo que dice el original, textual | Tabla · folio · hoja | Estado |
|---|---|---|---|
| **Diámetro AP de la AI** | «AP dimension (cm): **Women 2.7–3.8 / Men 3.0–4.0**» | Supplemental Table 9 · 39.e14 · 53 | verificado |
| **Área de la AI** | «LA area, cm²: **≤20** (reference range)», con 20-30 leve, 30-40 moderada y >40 severa | Lang **2005**, Table 9 · 1456 · 17 | verificado |
| **Volumen indexado de la AI** | «Maximum LA volume/BSA (mL/m²): **16–34 · 35–41 · 42–48 · >48**», los mismos en las dos columnas de sexo | Table 4 · 10 · 10 | verificado |
| **DDVI** | «LV diastolic diameter (cm): **4.2–5.8 · 5.9–6.3 · 6.4–6.8 · >6.8**» varón, «**3.8–5.2 · 5.3–5.6 · 5.7–6.1 · >6.1**» mujer | Supplemental Table 3 · 39.e8 · 47 | verificado |
| **DSVI** | «LV systolic diameter (cm): **2.5–4.0 · 4.1–4.3 · 4.4–4.5 · >4.5**» varón, «**2.2–3.5 · 3.6–3.8 · 3.9–4.1 · >4.1**» mujer | Supplemental Table 3 · 39.e8 · 47 | verificado |
| **Espesor del septum** | «Septal wall thickness (cm): **0.6–1.0 · 1.1–1.3 · 1.4–1.6 · >1.6**» varón, «**0.6–0.9 · 1.0–1.2 · 1.3–1.5 · >1.5**» mujer | Supplemental Table 3 · 39.e8 · 47 | verificado |
| **Espesor de la pared posterior** | «Posterior wall thickness (cm)»: **los mismos cuatro rangos** que el septum | Supplemental Table 3 · 39.e8 · 47 · y Table 6 · 17 · 17 | verificado |
| **Masa indexada, límite normal** | «LV mass/BSA (g/m²): **Women 43–95 / Men 49–115**» | Table 6 · 17 · 17 · y Supplemental Table 3 | verificado |
| **Masa indexada, gravedad** | «**116–131 · 132–148 · >148**» varón, «**96–108 · 109–121 · >121**» mujer | Supplemental Table 3 · 39.e8 · 47 | verificado |
| **Volumen telediastólico indexado** | «LV diastolic volume/BSA (mL/m²): **34–74 · 75–89 · 90–100 · >100**» varón, «**29–61 · 62–70 · 71–80 · >80**» mujer | Supplemental Table 3 · 39.e8 · 47 | verificado |
| **Volumen telesistólico indexado** | «LV systolic volume/BSA (mL/m²): **11–31 · 32–38 · 39–45 · >45**» varón, «**8–24 · 25–32 · 33–40 · >40**» mujer | Supplemental Table 3 · 39.e8 · 47 | verificado |
| **FEVI — los cortes de 50 y de 40** | «FEVI **≤40%**» (reducida) · «FEVI **41-49%**» (ligeramente reducida) · «FEVI **≥50%**» (conservada) | ESC 2021, Tabla 3 · 523.e11 · 11 | verificado |
| **FEVI — el corte de 30** | «LV EF (%): 52–72 · 41–51 · **30–40** · **<30**» varón y «54–74 · 41–53 · **30–40** · **<30**» mujer | Table 4 · 10 · 10 · y Supplemental Table 3 | verificado |
| **FEVI — el 30 en la edición de 2005** | «Ejection fraction, %: >55 · 45–54 · 30–44 · **<30**» | Lang **2005**, Table 6 · 1448 · 9 | verificado |

### El operador de cada borde

La guía publica **RANGOS NORMALES QUE INCLUYEN SU LÍMITE SUPERIOR** —«3.0–4.0», «49–115»,
«0.6–1.0»— y hace empezar la banda siguiente en el entero de arriba. De ahí que el operador de
todos los techos de normalidad de esta zona sea **`<=` para lo normal y `>` para lo anormal**, y
que **40,0 mm, 115 y 95 g/m², 58 mm y 10 mm sean NORMALES**. Los volúmenes indexados ya lo
aplicaban (`> 74` y `> 61`, medido desde siempre).

### Las dos contradicciones del propio documento, declaradas y NO corregidas

1. **El espesor parietal relativo.** La **Tabla 6 (folio 17)** publica «Relative wall thickness
   (cm): Women 0.22–0.42 / Men 0.24–0.42», o sea con el **0,42 ADENTRO del rango normal**; el pie
   de la **Figura 6**, en la misma página, escribe «concentric remodeling (normal LV mass with
   increased RWT **$ 0.42**)» y «normal geometry (RWT **# 0.42**)» —y en esa fuente `$` es `≥` y
   `#` es `≤`, la misma codificación que la ASE 2025 ya tiene documentada—, o sea que la figura se
   contradice a sí misma en el 0,42 exacto. La app usa `< 0,42` normal, que es la lectura de la
   figura. **El RWT está fuera del alcance de esta tanda y no se tocó**; la ficha `GEO-VI-001`
   pasó a citar **sólo la Figura 6**, que es la que respalda lo que la app hace, en vez de la
   Tabla 6, que lo niega.
2. **El área de la AI se gradúa en 2005 y no en 2015.** La Tabla 9 de 2005 publica 20-30 leve,
   30-40 moderada y >40 severa; la de 2015 no publica el área absoluta. La app la deja **binaria**
   y eso no se tocó (la orden lo prohíbe).

### Lo que NO se pudo verificar, con el motivo

- **Las cuatro bandas de la FEVI como conjunto.** Ninguna de las tres fuentes publica
  «50 / 41-49 / 30-40 / <30» en una sola tabla: es una **composición** del corte de la ESC 2021
  con el desglose de la ASE/EACVI. Por eso la ficha `FUN-VI-001` queda **«por verificar»** y no
  publica fuente, la tarjeta declara «Criterio de EcoSmart, orientado según guías clínicas» sin
  nombrar ninguna guía, y el detalle por corte va en Referencias con las dos fichas que SÍ se
  verificaron (`FUN-VI-002` y `FUN-VI-003`).
- **El límite de normalidad de la FEVI por sexo.** La guía de 2015 corta en **52 % en el varón y
  54 % en la mujer** (Tabla 4, folio 10). La app usa 50 sin sexo, que es decisión de Maicol del
  2026-09-20 y sigue vigente: no se tocó.
- **El 65 mm del DDVI que la app usaba.** No está en ninguna de las dos columnas de la Tabla
  suplementaria 3 ni en el cuerpo del documento: era un valor sin fuente, y se retiró.
- **El «3,9 / 4,1 cm» del diámetro AP** que el comentario del código atribuía a la guía. **No
  existe en ninguna de las dos ediciones**: las dos publican 3,8 y 4,0. El comentario era falso
  en las dos mitades y se corrigió.

### Cambios de evidencia

| Dato | Valor antes | Valor ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| Diámetro AP de la AI | dilatada con `>= 40` mm, un corte para los dos sexos | normal `<= 40` en el varón y `<= 38` en la mujer; dilatada por encima | ASE/EACVI 2015, Supplemental Table 9, folio 39.e14 | LS2 | 16/10/2026 |
| Área de la AI | `> 20` cm², sin fuente verificada | `> 20` cm² (sin cambio), ahora verificado | ASE/AEE 2005, Table 9, folio 1456 | LS1 | 16/10/2026 |
| DDVI | normal `<= 58`, leve `<= 65`, dilatado por encima; un corte para los dos sexos | cuatro categorías por sexo: varón 58 / 63 / 68, mujer 52 / 56 / 61 | ASE/EACVI 2015, Supplemental Table 3, folio 39.e8 | LS3 | 16/10/2026 |
| DSVI | sin clasificar en ninguna superficie; referencia impresa «< 40 mm» | sin clasificar (igual); referencia «H<=40 M<=35 mm» y barra por sexo | ASE/EACVI 2015, Supplemental Table 3, folio 39.e8 | LS4 | 16/10/2026 |
| Espesor del septum y de la pared | sin clasificar; referencia impresa «< 13 mm» | sin clasificar (igual); referencia «H<=10 M<=9 mm» y dos barras por sexo | ASE/EACVI 2015, Supplemental Table 3 (folio 39.e8) y Table 6 (folio 17) | LS5 | 16/10/2026 |
| Masa indexada, límite normal | hipertrofia desde `>= 115` y `>= 95` (operador `<` para lo normal) | normal hasta `<= 115` y `<= 95`; la hipertrofia empieza por encima | ASE/EACVI 2015, Table 6 (folio 17) y Supplemental Table 3 | LS6 | 16/10/2026 |
| FEVI | normal `>= 50`, leve 40-49, moderada 30-39, severa `< 30` | normal `>= 50`, leve 41-49, moderada 30-40, severa `< 30` | ESC 2021 Tabla 3 (folio 523.e11) + ASE/EACVI 2015 Tabla 4 (folio 10) | LS7 | 16/10/2026 |
| Volúmenes indexados del VI | por sexo, operador `>` | sin cambio; sólo se agregó la regla del corte más alto sin sexo | ASE/EACVI 2015, Supplemental Table 3, folio 39.e8 | LS6 | 16/10/2026 |

---

## La tanda «VS» (2026-10-17) — la Tabla 1 de la ASE 2025 de corazón derecho, fila por fila

### `aseVd2025` — RE-VERIFICADA Y AMPLIADA

**Mukherjee M, Rudski LG, Addetia K, Afilalo J, D'Alto M, Freed BH, y col. «Guidelines for the
Echocardiographic Assessment of the Right Heart in Adults and Special Considerations in Pulmonary
Hypertension: Recommendations from the American Society of Echocardiography».
*J Am Soc Echocardiogr* 2025;38(3):141-186.**
Archivo: `03_VD_y_corazon_derecho/Echocardiographic-assessment-of-Right-Heart.-JASE-2025.pdf`
(46 hojas).

**Regla de folio: folio = hoja del PDF + 140.** Comprobada en el **pie impreso** de tres páginas
—hoja 5 → «Mukherjee, M et al | 145», hoja 9 → 149, hoja 19 → 159— y en el **encabezado** de la
hoja 20 → 160. No se dedujo por aritmética.

⚠️ **ESTA FUENTE CODIFICA `≥` COMO `$` Y `≤` COMO `#`** en el texto que devuelve el extractor.
Quien la lea sin saberlo invierte TODOS los operadores. La transcripción de abajo ya está
traducida.

#### Tabla 1 (folio 145, hoja 5) — las doce filas que esta app aplica, VERIFICADAS

| fila de la tabla | normal | leve | moderada | severa |
|---|---|---|---|---|
| RA area, cm² | `<19` | `≥19 a ≤22` | `>22 a ≤24` | `>24` |
| RV diameter basal, cm | `<4.1` | `≥4.1 a ≤4.4` | `>4.4 a ≤4.9` | `>4.9` |
| RV diameter midventricular, cm | `<3.5` | `≥3.5 a ≤3.8` | `>3.8 a ≤4.2` | `>4.2` |
| RV diameter longitudinal, cm | `<8.2` | `≥8.2 a ≤8.9` | `>8.9 a ≤9.6` | `>9.6` |
| RVWT, cm | `<0.5` | `≥0.5 a ≤0.7` | `>0.7 a ≤0.9` | `>0.9` |
| RV end-systolic area, cm² | `<14` | `≥14 a ≤16` | `>16 a ≤19` | `>19` |
| RV end-diastolic area, cm² | `<25` | `≥25 a ≤28` | `>28 a ≤32` | `>32` |
| TAPSE, cm | `>1.7` | `≤1.7 a ≥1.3` | `≤1.3 a >1.0` | `≤1.0` |
| Tissue Doppler S′ velocity, cm/s | `>9.5` | `≤9.5 a ≥7.2` | `≤7.2 a >5.0` | `≤5.0` |
| Tissue Doppler RV MPI | `<0.55` | `≥0.55 a <0.62` | `≥0.62 a <0.70` | `≥0.70` |
| FAC, % | `>35` | `≤35 a >29` | `≤29 a >22` | `≤22` |
| 3D RVEF, % | `>45` | `≤45 a <39` | `≤39 a ≥32` | `<32` |

**Otras filas leídas y NO aplicadas:** `RVOT PLAX diameter` `<3.3`, `RVOT PSAX proximal` `<3.4`,
`RVOT PSAX distal` `<2.9` —la app tiene UN campo de TSVD y su rótulo no dice la vista—;
`PA, cm` `<2.5`; `Pulsed Doppler RV MPI` `<0.40`; `RVOT AccT, ms` `>105`; y las de volumen
auricular y ventricular por 3D, que la app no mide.

#### ⚠️ Lo que la tabla NO dice como uno espera

* **NO distingue sexo en ninguna fila.** Se leyó entera: no tiene columnas de varón y mujer.
* **El TAPSE y la onda S′ SE SOLAPAN en un valor.** La banda leve se escribe «≤1.7 to ≥1.3» y la
  moderada «≤1.3 to >1.0», así que **1,3 cm está en las dos**; igual con 7,2 cm/s. Se resuelve a
  favor de la banda MENOS grave, que es la convención de las once filas ascendentes de la MISMA
  tabla —ahí la moderada excluye el techo de la leve— y es la lectura que no sobre-afirma. La app
  publica el operador que aplica: `<13` y `<7.2` para la moderada.
* **«RAV index (area-length method)» tiene un HUECO entre 38 y 39** (leve `≤38`, moderada `>39`).
  Esa fila no la usa esta app.
* **La fila leve de la FEVD 3D se imprime «≤45 to <39»**, que parece un rango dado vuelta y no lo
  es: va de 45 hacia abajo. Con la moderada en «≤39 to ≥32» no hay hueco ni solape.

#### Presión auricular derecha (folio 160, hoja 20) — VERIFICADO en texto completo

> «A normal IVC diameter is **≤2.1 cm**, and the IVC collapses with sniff and quiet respiration.»

Y las cuatro combinaciones, textuales: IVC normal que colapsa ≥50 % → RAP normal (3 mmHg, rango
0-5); IVC dilatada que no colapsa → RAP elevada (15 mmHg, rango 10-20); casos indeterminados →
valor intermedio de 8 mmHg (rango 5-10). Key Point: «RAP values of 3, 8, or 15 mm Hg are assigned
using an IVC diameter cutoff of 2.1 cm».

⚠️ **UNA QUINTA CATEGORÍA QUE LA APP NO IMPLEMENTA, DECLARADA:** «In cases in which the IVC is
markedly enlarged (**>2.5 cm**) without respirophasic variation and evidence of spontaneous echo
contrast or color flow reflux, a value of **20 mm Hg** can be considered». La app no tiene campo
para el contraste espontáneo ni para el reflujo de color.

### Lo que NO se pudo verificar, con el motivo

* **El corte de 40 mm del seno de Valsalva** sigue siendo **criterio propio de EcoSmart**: no se
  encontró en ninguna guía de la biblioteca y la ficha `AOR-001` queda «por verificar». La
  decisión de que 40 mm exactos cuenten como dilatado es de Maicol (17/10/2026) y la tarjeta lo
  dice con esas palabras, sin atribuirlo a ninguna guía.
* **Las tres vistas del TSVD** están verificadas en la tabla, pero el campo de la app no dice en
  cuál se mide: no se gradúa y queda declarado.

### Cambios de evidencia

| dato | valor antes | valor ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| TAPSE | normal `≥17 mm` | `>17` · `≤17 a ≥13` · `<13 a >10` · `≤10` mm | ASE 2025, Tabla 1, folio 145 | VS2 | 17/10/2026 |
| Onda S′ | normal `≥9,5 cm/s` | `>9,5` · `≤9,5 a ≥7,2` · `<7,2 a >5,0` · `≤5,0` cm/s | ASE 2025, Tabla 1, folio 145 | VS2 | 17/10/2026 |
| FAC | normal `≥35 %`, severa `<25 %` (sin fuente) | `>35` · `≤35 a >29` · `≤29 a >22` · `≤22` % | ASE 2025, Tabla 1, folio 145 | VS2 | 17/10/2026 |
| FEVD 3D | normal `>45 %`, sin grados | `>45` · `≤45 a >39` · `≤39 a ≥32` · `<32` % | ASE 2025, Tabla 1, folio 145 | VS2 | 17/10/2026 |
| Índice de Tei (DTI) | normal `<0,55`, sin grados | `<0,55` · `≥0,55 a <0,62` · `≥0,62 a <0,70` · `≥0,70` | ASE 2025, Tabla 1, folio 145 | VS2 | 17/10/2026 |
| VD basal | `≤41` normal · `42-45` leve · `>45` dilatado | `<41` · `≥41 a ≤44` · `>44 a ≤49` · `>49` mm | ASE 2025, Tabla 1, folio 145 | VS3 | 17/10/2026 |
| VD medio | `>35` dilatado | `<35` · `≥35 a ≤38` · `>38 a ≤42` · `>42` mm | ASE 2025, Tabla 1, folio 145 | VS3 | 17/10/2026 |
| VD longitudinal | `>86` dilatado (**sin fuente**) | `<82` · `≥82 a ≤89` · `>89 a ≤96` · `>96` mm | ASE 2025, Tabla 1, folio 145 | VS3 | 17/10/2026 |
| Pared libre del VD | `<5` · `≥5 a ≤7` · `>7 a ≤9` · `>9` mm | **sin cambio**; se retiró la segunda copia | ASE 2025, Tabla 1, folio 145 | VS3 | 17/10/2026 |
| Áreas del VD | sin clasificar en ninguna superficie | graduadas SOLO en la tarjeta y en Referencias | ASE 2025, Tabla 1, folio 145 | VS3 | 17/10/2026 |
| Área de la AD | `≤18` normal, `>18` dilatada | `<19` · `≥19 a ≤22` · `>22 a ≤24` · `>24` cm² | ASE 2025, Tabla 1, folio 145 | VS4 | 17/10/2026 |
| Diámetro de la VCI | normal `<21 mm` | normal `≤21 mm` | ASE 2025, presión auricular derecha, folio 160 | VS4 | 17/10/2026 |
| Seno de Valsalva | dilatado `>40 mm` | dilatado `≥40 mm` | criterio de EcoSmart (decisión de Maicol) | VS5 | 17/10/2026 |
| Tiempo de aceleración pulmonar | `<105 ms` signo indirecto de HTP | **sin cambio** | ASE 2025, Tabla 1, folio 145 | — | 17/10/2026 |

---

## La tanda «VAL» (2026-10-17) — las VÁLVULAS NATIVAS alineadas a las guías

> **Regla aplicada en toda la tanda:** si dos guías chocan manda la **más nueva**; si la más nueva
> no trae ese dato, se usa la anterior. **Todo lo de abajo se leyó en el PDF original**, extrayendo
> sólo las páginas necesarias, con su **tabla o figura, su folio IMPRESO y su hoja del PDF**.

### Las cinco guías, con su regla de folio comprobada en el pie o el encabezado impreso

| guía | archivo | regla de folio | comprobada en |
|---|---|---|---|
| **ESC/EACTS 2025** | `04_Valvulopatias/2025 ESC:EACTS Guidelines…pdf` (102 hojas) | folio = hoja **+ 4634** | hoja 38 → `4672` y hoja 54 → `4688`, los dos en el encabezado |
| **EAE/ASE 2009** (Baumgartner) | `2009_Echo-Assessment-of-Valve-Stenosis…pdf` (23 hojas) | folio = **hoja** | hoja 10 → «10 Baumgartner et al» · hoja 19 → «Baumgartner et al 19» |
| **ASE 2017** (Zoghbi) | `Zoghbi_2017_Regurgitacion_Valvular.pdf` (69 hojas) | folio = hoja **+ 302** | hoja 30 → `332` y hoja 38 → `340`, los dos en el encabezado |
| **ASE 2023** (Pandian) | `ASE Enf Reumatica.pdf` (26 hojas) | folio = hoja **+ 2** | hoja 10 → `12` y hoja 14 → `16`, los dos en el encabezado |
| **ACC/AHA 2020** (Otto) | `AHA 2020 Valvulopatias.pdf` (156 hojas) | folio = índice 0-based **+ 72** | hoja 50 → `e121`, en el pie impreso |

⚠️ **LA ASE 2023 CODIFICA `≥` COMO `$` Y `≤` COMO `#`** en su texto extraído, así que sus operadores
se leyeron **renderizando** la página. Lo mismo con las **Tablas 3 y 10 de la EAE/ASE 2009** y con
las **Figuras 4 y 10 de la ESC/EACTS 2025**, que son **bitmaps**: el texto extraído devuelve sólo
los símbolos sueltos.

### Lo verificado, dato por dato

**Estenosis tricuspídea**
- **ESC/EACTS 2025, §12.2, folio 4688 (hoja 54)**, literal: «A mean diastolic transvalvular gradient
  of **>5 mmHg** at a normal heart rate indicates severe TS».
- **ASE 2023, folio 16 (hoja 14)**: «TS is considered to be severe if the mean gradient is **≥5
  mmHg**, inflow VTI **≥60 cm**, PHT **≥190 ms**, and TVA **≤1 cm²**». Y en sus **Key Points** de la
  misma página: «TS is hemodynamically significant with a mean gradient ≥5 mmHg, inflow VTI ≥60 cm,
  and TVA ≤1 cm². **PHT ≥190 or 220 msec may be used, but this method is less reliable than in MS**»
  — o sea que el THP queda **fuera** de su definición de significación.
- **EAE/ASE 2009, Tabla 10, folio 19 (hoja 19)**, leída de la imagen: «Mean pressure gradient ≥5 mmHg
  · Inflow time-velocity integral >60 cm · T½ ≥190 ms · Valve area by continuity equationᵃ ≤1 cm²».
  Su **nota ᵃ**: «Stroke volume derived from left or right ventricular outflow. **In the presence of
  more than mild TR, the derived valve area will be underestimated.** Nevertheless, a value ≤1 cm²
  implies a significant haemodynamic burden imposed by the combined lesion». La prosa de esa misma
  página lo repite: «as severity of TR increases, valve area is progressively underestimated».
- ⚠️ **La ASE 2023 SÍ gradúa el área tricuspídea** («mild with a TVA >1.5 cm², and moderate with a
  TVA 1-1.5 cm²») y esta app **no la gradúa**: la regla sigue siendo BINARIA por decisión de Maicol.

**Estenosis aórtica — el AVA**
- **EAE/ASE 2009, Tabla 3, folio 10 (hoja 10)**, leída de la imagen: fila «AVA (cm²)» → Mild **>1.5**
  · Moderate **1.0–1.5** · Severe **<1.0**. (La misma tabla: jet velocity ≤2.5 / 2.6-2.9 / 3.0-4.0 /
  >4.0; gradiente medio <20 / 20-40ᵇ / >40ᵇ, con la columna ESC de 2009 entre paréntesis; AVA
  indexada >0.85 / 0.60-0.85 / <0.6; velocity ratio >0.50 / 0.25-0.50 / <0.25.)
- **ESC/EACTS 2025, folio 4671 (hoja 37)**, nota ^c de la Recommendation Table 6: «Defined as an AVA
  of **1.0–1.5 cm²** (or mean aortic gradient of 25–40 mmHg) in normal-flow conditions» — su
  definición de estenosis aórtica MODERADA. La misma nota se repite en el **folio 4690 (hoja 56)**.
- **ESC/EACTS 2025, folio 4670 (hoja 36)**: la severa es «mean gradient ≥40 mmHg, Vmax ≥4.0 m/s,
  **AVA ≤1.0 cm²** (or ≤0.6 cm²/m² BSA)».
- ⚠️ **LAS DOS SE CONTRADICEN EN EL BORDE DE 1,0**: la de 2009 escribe severa `<1.0` —o sea el 1,0
  exacto sería moderada— y la de 2025 escribe `≤1.0`. **No se tocó**: la app aplica `≤ 1,0` → severa,
  que es la guía más nueva y el lado que no suaviza. Declarado en `docs/PENDIENTES.md` → VAL-1.

**Insuficiencia aórtica — la fracción regurgitante**
- **ESC/EACTS 2025, Figura 4, folio 4659 (hoja 25)**, renderizada: recuadro «Criteria for severe AR»,
  caja «Quantitative» → «EROA ≥30 mm² · RVol ≥60 mL/beat · **RF >50% (echo)**», y al lado
  «RF >40% (CMR)». La caja «Semi-quantitative»: «Vena contracta >6 mm · PHT <200 ms · Large central
  jet (≥65% of LVOT diameter) · Holodiastolic flow reversal in descending aorta (EDV ≥20 cm/s)».
- **ASE 2017, Tabla 11, folio 340 (hoja 38)**: fila «RF (%)» → `<30` / `30-39` / `40-49` / **`≥50`**.
- ⚠️ La diferencia alcanza a **un valor**, el 50 exacto, y gana la de 2025.

**Insuficiencia mitral — la onda E**
- **ASE 2017, Tabla 8, folio 332 (hoja 30)**: fila «Mitral inflow» → «A-wave dominant / Variable /
  **E-wave dominant (>1.2 m/sec)**».
- **ASE 2017, CUERPO del folio 330 (hoja 28)**: «E velocity is usually **≥1.2 m/sec**». ⚠️ Es una
  **contradicción de la propia guía**, verificada glifo por glifo, y ya estaba declarada en el repo.
- **ESC/EACTS 2025, Figura 10, folio 4672 (hoja 38)**, renderizada: caja «Semi-quantitative» de los
  criterios de IM severa → «**E-wave dominant (>1.2 m/s)**». La desempata: dos documentos con `>`.

**Insuficiencia mitral — el cociente VTI y el área del jet**
- **ASE 2023, Key Points del folio 12 (hoja 10)**: «mitral to aortic valve VTI ratio (**>1.4**
  suggests severe MR and <1 indicates mild MR **in the absence of moderate or severe aortic valve
  regurgitation**)».
- **ESC/EACTS 2025, Figura 10, folio 4672**: «VTI mitral / VTI LVOT **>1.4**», entre los
  semicuantitativos, **sin** enunciar la condición de la IAo.
- **ACC/AHA 2020, Tabla 17 «Stages of Chronic Primary MR», folio e121 (hoja 50)**, columna «Valve
  Hemodynamics»: estadio A → «small central jet area **<20 % LA**»; estadio B (Progressive MR) →
  «Central jet MR **20 %–40 % LA**»; estadios C y D (severa) → «Central jet MR **>40 % LA**».
  ⚠️ **Publica ESTADIOS y no grados**, y la app los mapea a leve / moderada / severa.
- **ASE 2017, Tabla 8, folio 332**: «Color flow jet area … Large central jet (**>50 % of LA**)» —
  esa guía **no** escribe el 20 ni el 40, que es lo que el repo ya tenía declarado.

### Lo que NO se pudo verificar, con el motivo

- **El VTI del reverso en aorta descendente (15 / 25 cm)** de la IAo: la orden lo deja afuera y su
  fuente sigue pendiente. No se tocó.
- **El piso de 9 mmHg de la estenosis pulmonar** y el **área mitral por continuidad en fibrilación
  auricular**: fuera del alcance de esta orden. No se tocaron.

### Cambios de evidencia

| dato | valor antes | valor ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| ET — gradiente medio | `≥ 5` mmHg | **`> 5`** mmHg | ESC/EACTS 2025, §12.2, folio 4688 | VAL1 | 17/10/2026 |
| ET — THP | criterio que VOTA (`≥ 190` ms) | **signo de apoyo**, no decide; mismo corte | ASE 2023, Key Points, folio 16 | VAL1 | 17/10/2026 |
| ET — área valvular | `≤ 1` cm² | **sin cambio** | EAE/ASE 2009, Tabla 10, folio 19 | — | 17/10/2026 |
| ET — VTI de entrada | `≥ 60` cm | **sin cambio** | ASE 2023, folio 16 | — | 17/10/2026 |
| ET — criterio que decide | no se nombraba | se nombra: área → gradiente → VTI | criterio de EcoSmart (decisión de Maicol) | VAL1 | 17/10/2026 |
| ET — aviso con IT > leve | no existía | el área por continuidad queda subestimada | EAE/ASE 2009, Tabla 10, nota ᵃ, folio 19 | VAL1 | 17/10/2026 |
| ET — cita del cuadro | «ESC/EACTS 2021» | «ESC/EACTS 2025» | la 2021 no tiene entrada en este registro | VAL1 | 17/10/2026 |
| EAo — AVA, techo de moderada | `< 1,5` cm² | **`≤ 1,5`** cm² | EAE/ASE 2009 Tabla 3 folio 10 · ESC/EACTS 2025 folio 4671 | VAL2 | 17/10/2026 |
| EAo — AVA, borde de severa | `≤ 1,0` cm² | **sin cambio** (las dos guías se contradicen) | ESC/EACTS 2025, folio 4670 | — | 17/10/2026 |
| IAo — fracción regurgitante | `≥ 50` % | **`> 50`** % | ESC/EACTS 2025, Figura 4, folio 4659 | VAL3 | 17/10/2026 |
| IM — onda E (apoyo) | `≥ 120` cm/s | **`> 120`** cm/s | ASE 2017 Tabla 8 folio 332 · ESC/EACTS 2025 Figura 10 folio 4672 | VAL4 | 17/10/2026 |
| IM — cociente VTI, compuerta | se retira con IAo **severa** | se retira desde IAo **moderada** | ASE 2023, Key Points, folio 12 | VAL5 | 17/10/2026 |
| IM — jet/AI (20 y 40 %) | declarado «sin fuente» | **ACC/AHA 2020, Tabla 17, folio e121**; el número NO cambia | ACC/AHA 2020 (Otto), hoja 50 | VAL6 | 17/10/2026 |

---

## La tanda PRO-B (2026-10-17) — la fuga paravalvular de la prótesis QUIRÚRGICA

Lo verificado en el PDF original —la **Tabla 8 (folio 23, hoja 22)** y la **Tabla 13 (folio 30,
hoja 29)** de la **ASE 2024**, fila por fila, con sus notas literales— vive en
**`docs/fuentes/FUENTES-protesis.md`**, que es el registro de esta zona. Acá va sólo la tabla de
cambios, que es la que se lee de corrido.

⚠️ **EL TEXTO EXTRAÍDO DE LA ASE 2024 CODIFICA `≥` COMO `$` Y `≤` COMO `#`.** Quien la lea sin
saberlo invierte **todos** los operadores. Regla de folio = **hoja + 1**, comprobada en el **pie
impreso** (hoja 22 → «23», hoja 29 → «30»).

### Cambios de evidencia — tanda PRO-B

| dato | valor antes | valor ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| Rótulo del campo del reverso diastólico de la TAVI | «aorta **abdominal**» | «aorta **descendente**» | ASE 2024 T8 folio 23 + VARC-3 T16 folio 1846 | PRO-B2 | 17/10/2026 |
| Fuga paravalvular de la prótesis aórtica **quirúrgica** | **no existía** | los cuatro cortes de la **Tabla 8** por el motor único | ASE 2024 T8 folio 23 | PRO-B3 | 17/10/2026 |
| Laboratorio, fuga de la TAVI con reverso de 20 a 29 cm/s | **Severa** (segunda copia de los cortes) | **Moderada** — lee al dueño | VARC-3 T16 folio 1846 (vía PRO3) | PRO-B3 | 17/10/2026 |
| Laboratorio, fuga de la TAVI con extensión circunferencial de 0 % | **Leve** | **Sin RPV** | criterio del motor | PRO-B3 | 17/10/2026 |
| Origen de la regurgitación de la prótesis **mitral** | **no se registraba** | selector propio y una oración; **ningún corte movido** | ASE 2024 T13 folio 30 | PRO-B4 | 17/10/2026 |

⚠️ **LA MITRAL NO OFRECE EXTENSIÓN CIRCUNFERENCIAL, Y ES DE LA FUENTE:** la **Tabla 13 no publica
ese parámetro** —censada entera—, a diferencia de la Tabla 8 de la aórtica. Las dos guías que sí
lo publican (ASE 2019 y VARC-3) son también de la aórtica.
⚠️ **EL ANCHO DE VENA CONTRACTA DIFIERE ENTRE LA ASE 2024 Y LA VARC-3**: el borde leve/moderada
está en **3 mm** en la primera y en **4 mm** en la segunda. Manda la ASE 2024, que es la más
nueva, y es el que el motor aplica.

---

## La tanda PRO-C (2026-10-17) — las prótesis TRICÚSPIDE y PULMONAR se gradúan

**El detalle completo, tabla por tabla y fila por fila, está en
`docs/fuentes/FUENTES-protesis.md`.** Acá, lo verificado y la tabla de cambios.

**`aseProt2024` — Zoghbi et al., JASE 2024;37(1):2-63. Folio = hoja del PDF + 1**, comprobado en
el pie impreso de las cuatro páginas usadas.
⚠️ **El texto extraído de ese PDF codifica `≥` como `$` y `≤` como `#`**: quien lo lea sin saberlo
invierte TODOS los operadores.

- **Tabla 19, folio 36 (hoja 35)** — «Doppler parameters suggestive of prosthetic TV stenosis».
  Umbral único por tipo, **sin graduar**: velocidad pico de E `≥2,1 / ≥1,9` m/s · gradiente medio
  `≥9 / ≥6` mmHg · PHT `≥200 / ≥130` ms · EOA `<1,5 / <2,0` cm² · DVI `≥3,3 / ≥2,1`
  (bioprotésica / mecánica). **El AEO es el único con operador `<`.** Nota * verificada: «Assessed
  in the absence of AR or TR».
- **Tabla 15, folio 33 (hoja 32)** — «Parameters for prosthetic pulmonary valve stenosis». ⚠️ **Dos
  columnas y NINGUNA es «severa»**: «Normal» y «Possible obstruction». Velocidad pico `≥3,2` m/s
  en bioprótesis y `≥2,5` en homoinjerto; gradiente medio `≥20` y `≥15` mmHg. **No publica columna
  para una prótesis mecánica ni percutánea** —la Tabla 22 del mismo documento enumera las
  percutáneas pulmonares como una familia aparte—.
- **Tabla 21, folio 39 (hoja 38)** — «Echocardiographic grading of TR after TVR or TV repair».
  ⚠️ **Tres de sus cuatro cuantitativos coinciden DÍGITO POR DÍGITO con `IT_CRIT`**, que la app ya
  aplica desde la ASE 2017 (Tabla 14, folio 350): VC `<0,3 / 0,3-0,69 / ≥0,7` cm · EROA
  `<0,20 / 0,20-0,39 / ≥0,40` cm² · RVol `<30 / 30-44 / ≥45` mL. **Por eso esta tanda no movió un
  corte de la insuficiencia tricuspídea.** El radio de PISA y el flujo de vena hepática quedan
  declarados y no inventados.
- **Tabla 16, folio 34 (hoja 33)** y **prosa del folio 35 (hoja 34)** — la regurgitación pulmonar
  protésica. Lo que publican con cortes la app ya lo aplica (`ip_ancho`, `ip_senal`,
  `ip_reversion`, `IP_PHT_SEVERA`); la **fracción regurgitante** (`<30 %` leve, `>50 %` severa)
  **no tiene campo** y queda declarada. ⚠️ Esa tabla **no trae THP ni fracción regurgitante**, y su
  nota dice «Cutoff values for regurgitant volume and fraction are not well validated».

**`asePercVR2019` — Zoghbi et al., JASE 2019;32(4), hoja 33, folio impreso 463.** Folio = hoja +
430, comprobado en el pie. Literal: «a **pressure half-time of <100 ms** has been shown to have
good sensitivity and specificity for predicting severe PR». ✅ **Eso le da fuente verificada al
`IP_PHT_SEVERA = 100` que la app ya aplicaba**; el corte **no se movió**, y la regla de
integración «el peor de los signos cargados» sigue siendo criterio de la app, declarado como tal.

### Cambios de evidencia — tanda PRO-C (commits 1 a 4)

| dato | valor antes | valor ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| Obstrucción de la prótesis **tricúspide** | **no se graduaba** | cinco criterios por tipo, veredicto binario «hallazgos sugestivos de estenosis» | ASE 2024 T19 folio 36 | PRO-C2 | 17/10/2026 |
| Compuerta del **DVI** tricuspídeo | no existía | se **retira** con IT o IAo moderada o mayor | nota * de la T19 | PRO-C2 | 17/10/2026 |
| Obstrucción de la prótesis **pulmonar** | **no se graduaba** | dos criterios por tipo, veredicto único «posible obstrucción» —**nunca «severa»**— | ASE 2024 T15 folio 33 | PRO-C3 | 17/10/2026 |
| Prótesis pulmonar **mecánica**, **percutánea** y **tipo sin elegir** | `PROT_SIN_GRADO_TXT` genérico | tres motivos propios, cada uno nombrando por qué la guía no da columna | T15 folio 33 + T22 folio 39 | PRO-C3 | 17/10/2026 |
| Fuente del `IP_PHT_SEVERA = 100` | el comentario declaraba que **ninguna guía** lo publicaba | **verificada**; el corte **no se movió** | ASE 2019 folio 463 | PRO-C3 | 17/10/2026 |

⚠️ **LA TABLA 15 NO TIENE COLUMNA DE SEVERA, Y LA APP NO PUEDE AFIRMARLA POR ESE CAMINO**: el
motor pulmonar devuelve un único veredicto positivo (`'posible'`) y no hay un segundo nivel al
que escalar. Medido con la escena más extrema que la app admite: los cinco nodos que publican un
veredicto y las dos superficies firmadas no dicen «severa».
⚠️ **LA TABLA 19 NO GRADÚA**: es un umbral único por tipo y la app no inventa leve, moderada ni
severa para la obstrucción tricuspídea protésica.

---

## La tanda «CORTOS» (2026-10-17) — cuatro fuentes leídas y una que NO existe

### `aseProtesis2024` — lo que esta tanda le volvió a leer

`05_Protesis_valvulares/ASE protesis 2024.pdf`. **Folio = hoja + 1.** ⚠️ El texto extraído de ese
PDF codifica `≥` como **`$`** y `≤` como **`#`**: quien lo lea sin saberlo invierte TODOS los
operadores.

- **Tabla 19 — «Doppler parameters suggestive of prosthetic TV stenosis», folio 36 (hoja 35).**
  Transcrita entera, con sus dos columnas (bioprostética / mecánica):

  | parámetro | bio | mec |
  |---|---|---|
  | Peak E velocity, m/sec | ≥2.1 | ≥1.9 |
  | Mean gradient, mm Hg | ≥9 | ≥6 |
  | PHT, msec | ≥200 | ≥130 |
  | EOA, cm² | <1.5 | <2.0 |
  | **DVI (VTI_PrTV / VTI_LVOT)*** | ≥3.3 | ≥2.1 |

  Pie, literal: «VTI_PrTV, VTI through the prosthetic TV. *Assessed in the absence of AR or TR.
  Upper limits of normal DVI vary by valve size and type.»
  - ⚠️ **EL ASTERISCO ESTÁ SÓLO EN LA FILA DEL DVI**, así que la nota `*` alcanza **sólo** al DVI:
    la app retira ese y nada más, y eso queda **confirmado** (era lo que `PRO-C` había implementado).
  - ⚠️ **EL DENOMINADOR DEL DVI ES EL TRACTO DE SALIDA IZQUIERDO**, con todas las letras:
    `VTI_LVOT`. El rótulo de la app —«DVI — VTI prótesis / VTI TSVI»— **coincide con la fuente**.
    Sorprende y es lo que dice la tabla.
  - ⚠️ **LA APP NO CALCULA EL DVI:** `vt_dvi` es un campo que tipea el médico. No hay fórmula detrás
    y por eso no hay dos copias de ninguna.
  - El **título** dice «suggestive of» y **no dice cuántos parámetros hacen falta**: la regla de
    integración es de la casa. Desde el CORTOS4 son **dos o más**, el mismo umbral que la Tabla 11
    de la mitral ya tenía (`VM_PROT_OBSTR_MIN`).
- **Tabla 16 — «Echocardiographic evaluation of severity of prosthetic pulmonary valve
  regurgitation», folio 34 (hoja 33).** Dos filas re-leídas para el CORTOS5:
  - «Jet size by color Doppler (central jets)‡: Thin with a narrow origin; jet width **≤25% of
    pulmonary annulus** / Intermediate; jet width **26%-50% of pulmonary annulus** / Usually large,
    with a wide origin; jet width **>50% of pulmonary annulus**».
  - «**Diastolic flow reversal in the distal main PA**: None / Present / Present».
  - O sea **anillo pulmonar** y **tronco pulmonar distal**: los dos rótulos de la app decían «del
    TSVD» y «en las ramas». **Sólo el rótulo cambió**; ni un corte, ni un operador, ni un voto.

### `aseDiast2025` — la nota de suplementarios de la Figura 3

`02_Diastolica/Nagueh_2025_Diastolica.pdf`. **Folio = hoja + 536.**

- **Nota de suplementarios de la Figura 3, folio 554 (hoja 18), literal:** «PR end-diastolic
  velocity $ 2m/s, PA diastolic pressure $ 16 mm Hg, mitral inflow L-wave velocity $ 50 cm/s,
  **Ar-A duration > 30 ms**, and/or a decrease in mitral E/A ratio of $50% with Valsalva maneuver.»
  → el operador del Ar−A es **`>` ESTRICTO**.
- **Prosa del folio 555 (hoja 19):** «(>35 cm/s) and long duration of pulmonary vein Ar velocity,
  along with an Ar-A duration >30 ms» → mismo operador, **más** una condición de amplitud.
- **Tabla 7, folio 557 (hoja 21):** «Ar-A (**$30 ms**)» → o sea **`≥`**.
- ⚠️ **TRES TEXTOS DEL MISMO DOCUMENTO Y DOS OPERADORES.** Manda la **figura del algoritmo que la
  app ejecuta**, que es la regla de la casa: `>` estricto, y el valor no se movió. La condición de
  amplitud de la prosa **se retiró** (decisión de Maicol, CORTOS6); su corte queda declarado en
  `ASE_ARVEL_SUPL` y nombrado en el rótulo de la fila.

### `aseCoronarias2020` — ENTRADA NUEVA (anomalías coronarias congénitas)

- **Documento:** Frommelt P, Lopez L, Dimas VV, et al. «Recommendations for Multimodality
  Assessment of Congenital Coronary Anomalies: A Guide from the American Society of
  Echocardiography». *J Am Soc Echocardiogr* 2020;33(3):259-294.
  **DOI 10.1016/j.echo.2019.10.011.** Archivo:
  `08_Cardiopatias_congenitas/ConCoronary_March2020.pdf`.
- **Regla de folio: folio = hoja del PDF + 258**, comprobada en el **pie impreso** de cuatro
  páginas (hoja 1 → 259, hoja 6 → 264, hoja 8 → 266, hoja 9 → 267).
- **Verificado en texto completo, folio 266 (hoja 8), literal:** «anomalous CA can arise from the
  opposite sinus and course anterior to the pulmonary artery (PA), posterior to the aorta
  (**retro-aortic**), or between them (**interarterial**) (Figure 3). AAOCA with an **interarterial**
  course is associated with **increased risk** for cardiac [events]».
- **Qué publica la app con eso:** la ficha «Anomalías coronarias congénitas — trayecto» de la
  pestaña Referencias y el globo ⓘ de la circunfleja retroaórtica, con los **tres trayectos** y
  **cuál es el de riesgo aumentado**. Nada más: la ficha **no gradúa**, no recomienda conducta y
  **no dice que el trayecto retroaórtico sea «benigno»**.
- ⚠️ **ESE PDF NO SALE CON `pdftotext` DE FORMA COMPLETA EN LA PRIMERA PÁGINA** y la palabra
  «retroaortic» está escrita **con guión** («retro-aortic»): buscarla sin el guión da cero.

### `icmPocus2026` — ENTRADA NUEVA (la fórmula de Balik, con su alcance)

- **Documento:** Volpicelli G, Gargani L, Zieleskiewicz L, et al. «International evidence-based
  recommendations for point-of-care lung ultrasound — 2025 focused update of the 2012
  recommendations». *Intensive Care Med* 2026. **DOI 10.1007/s00134-026-08487-2.** Archivo:
  `19_Pulmon_POCUS/ICM_26_Internationalevidence-basedrecommendationsforpoint-of-carelungultrasound.pdf`.
- ⚠️ **ES *ONLINE FIRST* Y NO TIENE FOLIO IMPRESO**, así que se cita por **enunciado** y por **hoja
  del PDF**. No se le inventa un número de página.
- **Verificado en texto completo, enunciado `D6_11`, hoja 19, literal:** «A practical
  semi-quantification method involves performing a lateral transverse view over the costophrenic
  angle in the supine patient. Once the maximum space occupied by the effusion is visualized, the
  maximal distance (D) between parietal and visceral pleura should be measured (Fig. 4F). The
  following formula can be used to estimate the approximate volume (V): **V (ml) = D (mm) × 20**.
  **This formula has been validated in critically ill patients in intensive care units undergoing
  invasive ventilation.** In other settings where the patient can be examined in a sitting position,
  other methods based on multiplanar acquisition may offer greater accuracy. However, there is
  currently no strong evidence to support their recommendation.» Su referencia [154] es
  **Balik M, et al. Intensive Care Med 2006** — el artículo original, que **no** está en la
  biblioteca.
- ✅ **ESO LE DA FUENTE VERIFICADA A LA FÓRMULA QUE LA APP YA APLICABA** (`_balikVol`, ml = mm × 20):
  el número **no se movió**, y el **alcance** —validada en pacientes críticos bajo ventilación
  invasiva— va en el globo ⓘ de su campo. Cierra `Y3b-5`.

### ❌ Las dos separaciones de LÍNEAS B (≈3 mm y ≈7 mm): NO HAY FUENTE EN LA BIBLIOTECA

- Barrido de los **seis** PDF de `19_Pulmon_POCUS` por `B7`, `B3`, `7 mm`, `3 mm`, `interlobular` y
  `septal thick`, y barrido **global** de la biblioteca por `B7` y `7 mm apart`: **cero**. Los
  únicos aciertos globales son `B7` dentro de un DOI.
- El único documento que nombra «B3 lines» es el **protocolo BLUE** (Lichtenstein, *Chest*
  2008;134(1):117-125, hoja 3): «Several B lines in a single view … are called lung rockets, or B 1
  lines (featuring here, B3 lines)». **No da ninguna separación en milímetros.**
- El `Resumen_Evidencia_Pulmon_POCUS_2026-10-16.md` de la propia biblioteca lo dice: «Ninguna guía
  leída recomienda ni desaconseja la fórmula de Balik ni otra».
- **Por eso el selector de separación es DESCRIPTIVO**: dice la separación que el médico midió, **no
  la interpreta** —ni «septal» ni «vidrio deslustrado»—, **no lleva cita** y el dato **no tiene
  globo**. Las dos separaciones las dicta Maicol.

### Cambios de evidencia — tanda CORTOS

| dato | valor antes | valor ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| Velocidad pico de E tricuspídea protésica | `≥2,1` / `≥1,9` **m/s** | `≥210` / `≥190` **cm/s** (el mismo valor, convertido) | ASE 2024 T19 folio 36 | CORTOS3 | 17/10/2026 |
| Banda de plausibilidad de ese campo | `[0,2 – 4]` m/s | `[20 – 400]` cm/s | criterio EcoSmart | CORTOS3 | 17/10/2026 |
| Regla de integración de la obstrucción tricuspídea protésica | **OR**: basta UNO | **dos o más** positivos; con UNO, hallazgo aislado que no sube al papel | criterio EcoSmart (la T19 no publica regla) | CORTOS4 | 17/10/2026 |
| Denominador del ancho del jet de la IP | «del **TSVD**» | «del **anillo pulmonar**» | ASE 2024 T16 folio 34 | CORTOS5 | 17/10/2026 |
| Territorio del reverso diastólico de la IP | «en las **ramas**» | «en el **tronco pulmonar distal**» | ASE 2024 T16 folio 34 | CORTOS5 | 17/10/2026 |
| Suplementario **Ar−A** de la ASE 2025 | `> 30 ms` **Y** amplitud de la Ar `> 35 cm/s` | `> 30 ms` **solo** | nota de la Figura 3, folio 554 | CORTOS6 | 17/10/2026 |
| Banda del filtro de cohorte de FEVI | tres, con un **40** escrito a mano | las **cuatro** categorías de `FEVI_CATS` | dueño de la app | CORTOS7 | 17/10/2026 |
| Subgrupos del PPT | `FEVI < 40` contra `≥ 40` | reducida (moderada o severa) contra el resto | dueño de la app | CORTOS7 | 17/10/2026 |
| Rango de advertencia del importador para el diámetro AP | techo del **varón** para los dos sexos | se resuelve con el **sexo de la fila** | `aiDiamNormalMax` (Lang 2015, Tabla supl. 9) | CORTOS8 | 17/10/2026 |
| Volumen del derrame pleural (Balik) | fórmula **sin fuente verificada** | **verificada**, con su alcance; el número no se movió | ICM 2026, enunciado D6_11, hoja 19 | CORTOS13 | 17/10/2026 |
| Anomalías coronarias | **sin entrada** | ficha con los tres trayectos y el de riesgo aumentado | ASE 2020 folio 266 | CORTOS12 | 17/10/2026 |
| Separación de las líneas B | no existía | selector **descriptivo**, sin cita | **ninguna** (declarado) | CORTOS13 | 17/10/2026 |

⚠️ **NINGÚN OTRO CORTE SE MOVIÓ**, y está medido: los cuatro criterios y la regla de la prótesis
mitral, la fuga paravalvular, la TAVI, el PPM, los cuatro de la estenosis tricuspídea nativa, los
de la pulmonar, `IT_CRIT`, los cuatro signos de la IP, los ocho del HFA-PEFF, el Wilkins y los
umbrales nativos de la AI, el VI y la FEVI.

---

## La tanda «Q» — las fuentes que MUESTRAN las tarjetas ⓘ (2026-10-17)

⚠️ **ESTA TANDA NO VERIFICÓ NINGUNA FUENTE NUEVA Y NO MOVIÓ NINGÚN CORTE.** Es solo presentación:
lo que hace es **publicar en pantalla** citas que ya estaban verificadas por las tandas que
implementaron cada corte. Lo único nuevo es que **tres de ellas pasaron de ser un COMENTARIO a ser
un DATO**, con el patrón de `IT_CRIT_FUENTE`: la cita vive al lado del corte, así que los dos se
mueven juntos y un consumidor nuevo puede leerla en vez de retipearla.

### Tarjeta → de dónde lee / fuente que publica

| Tarjeta | Dueño de los cortes | Fuente que la tarjeta publica |
|---|---|---|
| Insuficiencia mitral | `IM_CORTES` (`vc`, `eroa`, `volr`, `fr`, `jet_nat`/`jet_prot`) | ASE 2017 (Zoghbi) folios 311-312, Tabla 8 folio 332 · el jet: ACC/AHA 2020 Tabla 17 folio e121 · prótesis: ASE 2024 Tabla 13 pág. 30 |
| Estenosis mitral | `EM_GMEDIO_ELEVADO_MIN`, `EM_GMEDIO_SIGNIF_MIN`, `AVM_SEVERA_MAX` | EAE/ASE 2009 (Baumgartner) folios 12 y 13 · los cortes: ASE 2023 (Pandian) Tabla 1 folio 8 |
| Insuficiencia aórtica | `calcIA_ESC` (literales) + `EA_PROT_CRIT` para la fuga | ASE 2017 folios 311-312, Tabla 14 folio 339 · la fuga: ASE 2024 Tabla 8 folio 23 |
| Estenosis aórtica nativa | `EA_BANDAS`, `AVA_SEVERA_MAX`, `AVA_MOD_MAX`, `EA_AVAI_*`, `EA_DVI_*` | EAE/ASE 2009 Tabla 3 pág. 10 y folios 6-7 · ESC/EACTS 2025 |
| Estenosis aórtica protésica y TAVI | `EA_PROT_CRIT` (`savr_gmed_*`, `savr_dvi_*`) | ASE 2024 Tabla 5 pág. 19 · el PPM, Tabla 7 pág. 20 |
| Prótesis mitral | `VM_PROT_T11`, `VM_PROT_EOA_*`, `VM_PROT_DVI_*` | ASE 2024 Tabla 11 pág. 27 y texto de la pág. 24 |
| Insuficiencia tricuspídea | `IT_CRIT` | ASE 2017 (Zoghbi) folio 312, Tabla 14 folio 350 |
| Estenosis tricuspídea nativa | `ET_CRIT` | EAE/ASE 2009 Tabla 10 folio 19 · ASE 2023 folio 16 · ESC/EACTS 2025 §12.2 folio 4688 |
| Prótesis tricúspide | `VT_PROT_T19` | ASE 2024 Tabla 19 folio 36 |
| Insuficiencia pulmonar | `IP_PHT_SEVERA` | **`IP_CRIT_FUENTE`** (dato nuevo): ASE 2019 (Zoghbi), JASE 2019;32(4), folio 463 |
| Estenosis pulmonar nativa | `EP_GMAX_NORMAL_MAX`, `EP_GMAX_LEVE_MAX`, `EP_GMAX_MOD_MAX` | **SIN LÍNEA DE FUENTE** (ver abajo) |
| Prótesis pulmonar | `VP_PROT_T15` | **`VP_PROT_FUENTE`** (dato nuevo): ASE 2024 Tabla 15 folio 33 |
| Función diastólica | `diast*Evaluar` de la guía elegida | **`DIAST_ALGO_FUENTE`** (dato nuevo): ASE 2025 Figura 3 folio 554 y Figura 8 folio 563 · BSE 2024 Figuras 17-19 págs. 35-40 · ASE/EACVI 2016 Figura 8 folio 290 y folio 281 |
| Fuga paravalvular aórtica | `EA_PROT_CRIT` y la Tabla 8 | ASE 2024 (Zoghbi) Tabla 8 folio 23 |

### ⚠️ Dos lesiones NO publican línea de fuente, y los dos motivos son distintos

- **La ESTENOSIS PULMONAR NATIVA.** El comentario de sus tres cortes (9, 36 y 64 mmHg) dice
  «(ESC/ASE)» **sin folio**, así que en este repo no están verificados al estándar de la casa:
  texto completo leído, con documento, año, tabla y página. Inventarle una cita sería respaldar un
  corte con una fuente que nadie abrió, que es exactamente lo que la regla de la casa prohíbe. La
  tarjeta muestra los cortes —que son los que la app aplica— y **no cita a nadie**.
  `docs/PENDIENTES.md` → **Q-2**.
  ⚠️ **Y el piso de 9 mmHg es criterio propio de la app:** la tarjeta lo muestra como corte y
  **no escribe ningún «por qué»** (orden expresa: ese texto está sin aprobar).
- **Los TRES parámetros de la INSUFICIENCIA AÓRTICA sin barra** —THP (500/200), reverso
  telediastólico (20 cm/s) y VTI de la aorta descendente (15/25)—. Sus cortes **sí** tienen fuente
  (ASE 2017 Tabla 14 folio 339 y ESC/EACTS 2025), y lo que falta es otra cosa: viven como
  **literal dentro de `calcIA_ESC`** y no en una constante, así que dibujarles una barra obligaría
  a copiar el corte. Sus filas salen como TEXTO y publican el corte igual, porque el badge que la
  app escribe ya lo lleva adentro. `docs/PENDIENTES.md` → **Q-1**.

### ⚠️ La frase de integración NO es de ninguna guía, y lo dice en voz alta

`QV_INTEGRA_TXT`, con las palabras que fijó Maicol el 17/10/2026:

> «La guía sugiere integrar varios parámetros y no fija una regla numérica de decisión. Para
> facilitar la clasificación, EcoSmart considera sugestivos de estenosis dos o más criterios
> positivos. La decisión final queda a criterio del médico.»

La usan la prótesis **TRICÚSPIDE** (Tabla 19) y la **MITRAL** (Tabla 11), que aplican la MISMA
regla y cuya tabla publica la MISMA columna, «Suggests significant stenosis». Que la ASE 2024 **no
publica** una regla de integración para ninguna de las dos está censado en las entradas **Z1** y
**PRO-C2** de `docs/PENDIENTES.md`: la nota `*` de la Tabla 11 habla de CONFIANZA diagnóstica, la
prosa del folio 24 enumera los criterios sin decir cuántos hacen falta, no hay figura de
algoritmo y los Key Points del folio 29 no agregan ninguna.

### ⚠️ El reverso diastólico se cita SIN número, y es deliberado

La nota de la tarjeta de la insuficiencia aórtica dice que hay **dos fuentes** y **cuántos
niveles** tiene cada una —un solo nivel en la nativa y en la prótesis quirúrgica por la ESC/EACTS
2025; **dos** en la TAVI por la VARC-3, Tabla 16, folio 1846— y **no escribe ningún corte**: los
dos de la TAVI viven como constante LOCAL dentro de `eteTaviRPV` y copiarlos a la tarjeta sería un
segundo dueño. El corte que se aplica lo publica la propia fila.

### Cambios de evidencia — tanda Q

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| **ningún corte, operador ni regla** | — | — | — | — | — |

⚠️ **CERO CAMBIOS DE EVIDENCIA, Y ESTÁ MEDIDO:** A/B contra el inicio de la tanda en los siete
commits, con el PDF en sus seis plantillas, el PPT y el PDF de auditoría **generados de verdad**,
el informe en los tres estilos, el EN SUMA, el Excel en 440 columnas CLAVE POR CLAVE, los ocho
grados con sus ocho pastillas y el Laboratorio: **cero diferencias**.

---

## La tanda ARR (2026-10-18) — tres verificaciones y una ausencia confirmada

### `aseDiast2025` — el operador del Ar−A, re-leído en el original

`02_Diastolica/Left-Ventricular-Diastolic-Function.pdf`. **Folio = hoja + 536**, comprobado en el
**pie impreso** de las tres páginas (18 → «554», 19 → «555», 21 → «557»).

| Folio (hoja) | Dónde | Literal |
|---|---|---|
| **554** (18) | pie de la **Figura 3** | «Ar-A **duration > 30 ms**, and/or a decrease in mitral E/A ratio of ≥50% with Valsalva maneuver.» |
| **555** (19) | prosa | «… along with an **Ar-A duration >30 ms**.» |
| **557** (21) | **Tabla 7** | «Ar-A (**$30 ms**)» → o sea **`≥`** |

⚠️ **TRES TEXTOS DEL MISMO DOCUMENTO Y DOS OPERADORES.** Manda la **figura del algoritmo que la
app ejecuta**, que es la regla de la casa: **`>` ESTRICTO**, valor **30**.
⚠️ **El `$` es la codificación de `≥` en el texto extraído de esa fuente** —y `#` la de `≤`—:
quien la lea sin saberlo invierte todos los operadores.

### `aseDiast2016` — el mismo parámetro, con OTRO operador, y se mueve con esto

`02_Diastolica/LV-Diastolic-Function-ASE-EACVI-2016.pdf`, **hoja 13** («…velocity (**Ar-A duration
$ 30 msec**), and peak velocity of TR jet by CW Doppler») y **hoja 20**, tabla («Ar-A (**$30
msec**)»): o sea **`≥`**.

⚠️ **EL `>=` DE LA FILA DE LA VENA PULMONAR ERA CORRECTO PARA SU PROPIA FUENTE.** Unificar con el
operador de la ASE 2025 —decisión de Maicol del 18/10/2026, con la fuente nombrada— hace que un
Ar−A de **30,0 exactos deje de alertar** en esa fila. Es el lado que **no sobre-afirma**, y la
alternativa era dejar dos constantes que se contradicen en la misma pantalla.

### `aseProtesis2024` — el DVI de la prótesis tricúspide, Tabla 19

`05_Protesis_valvulares/Zoghbi_2024_Protesis.pdf`. **Folio = hoja + 1**, y el de esta tabla está
comprobado en el **pie impreso**: hoja 35 → «36».

**Tabla 19, folio 36 (hoja 35) — «Doppler parameters suggestive of prosthetic TV stenosis»**

| Parámetro | Bioprotésica | Mecánica |
|---|---|---|
| Peak E velocity, m/sec | ≥2.1 | ≥1.9 |
| Mean gradient, mm Hg | ≥9 | ≥6 |
| PHT, msec | ≥200 | ≥130 |
| EOA, cm² | <1.5 | <2.0 |
| **DVI (VTI_PrTV / VTI_LVOT)\*** | **≥3.3** | **≥2.1** |

Al pie: «VTI_PrTV, VTI through the prosthetic TV.» y la nota **`*`**: «**Assessed in the absence
of AR or TR.** Upper limits of normal DVI vary by valve size and type.»

**Qué publica la app con eso:** el DVI lo **calcula** desde el 18/10/2026, con la fórmula que la
propia tabla escribe en el nombre del parámetro (`et_vti_diast` / `itv_tsvi`). **Los dos cortes,
su operador y la regla de integración no se movieron**, y el retiro del DVI con IT o IAo moderada
o mayor —la nota `*`— tampoco.
⚠️ **LA SEGUNDA MITAD DE LA NOTA QUEDA DECLARADA Y NO IMPLEMENTADA:** «vary by valve size and
type». La app aplica los dos cortes de la tabla y **no tiene el tamaño de la prótesis**.

### La escala del TEST DE BURBUJA — AUSENCIA CONFIRMADA, re-censada la biblioteca entera

⚠️ **NINGUNA FUENTE DE LA BIBLIOTECA GRADÚA EL PASO DE BURBUJAS CON UN RANGO NUMÉRICO.** Barrido
de **todos** los PDF por `bubble`, `microbubble`, `agitated saline`, `contrast study`,
`right-to-left shunt` y `patent foramen`, con una ventana de 480 caracteres alrededor de cada
coincidencia buscando cualquier rango, «grade», «mild», «moderate», «severe», «small» o «large»:
las coincidencias son **contraste de perfusión**, **microburbujas espontáneas de prótesis
mecánicas**, **artefactos de ecografía pulmonar** y referencias bibliográficas.

Lo más cerca está en `14- ETE/ASE ETE .pdf`, **hoja 59**, y es **cualitativo**: «Positive agitated
saline contrast study with **dense opacification** of RA and RV, and **clear early passage** of
microbubbles to the LA (arrow) in a case of PFO.» — **sin conteo**.

**Qué hizo la app con eso:** se aplicó la regla de conservar la escala que los estudios guardados
ya usan. Queda la del módulo FOP (**Pocas <5 / Moderado 5-20 / Abundante >20**), porque el
**Laboratorio** cuenta su barra leyendo `fop_burbujas`, porque es la única con nombres de grado y
porque es la antigua; la de la pestaña Otros (`<10 / 10-30 / >30`, del CORTOS13, con **un día** de
vida) se adapta, con sus tres `value` viejos como `<option hidden>`. **Ninguna de las dos lleva
cita, y el dato no se atribuye a ninguna guía.**

### La indicación de cierre del FOP según la edad — DOCUMENTADA Y NO ESCRITA EN LA APP

Por decisión de Maicol (18/10/2026) el informe y el EN SUMA **omiten** el aviso «falta la edad del
paciente, de la que depende la indicación: el cierre percutáneo es Clase IIa por debajo de los 60
años» y el «sin edad cargada». El contenido de esa indicación queda acá y en `PENDIENTES.md` para
llevarlo a **Referencias**; `fopConclusion` lo conserva en su `txt`, que consumen el PDF de CC
frecuentes y la hoja de `ccHoja`.
⚠️ **ESTA ENTRADA NO VERIFICA ESA INDICACIÓN**: la recoge como la tenía la app, y antes de
publicarla en Referencias hay que leerla en la guía de la ESC con su folio.

### Cambios de evidencia — tanda ARR

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| **Ar−A, operador** de la fila de la vena pulmonar | `≥ 30 ms` (ASE/EACVI 2016, hojas 13 y 20) | **`> 30 ms`** | ASE 2025, **Figura 3, folio 554** | ARR5 | 18/10/2026 |
| **Ar−A, rótulo** de la celda del PDF | «(>=30 ms)» | **«(>30 ms)»** | ídem | ARR5 | 18/10/2026 |
| **DVI de la prótesis tricúspide** | lo tipeaba el médico | **lo calcula la app**, `VTI_PrTV / VTI_LVOT` | ASE 2024, **Tabla 19, folio 36** | ARR6 | 18/10/2026 |
| **escala del test de burbuja** en Otros | `<10 / 10-30 / >30` | **`Pocas <5 / Moderado 5-20 / Abundante >20`** | **sin fuente**: se conserva la que usan los estudios guardados | ARR8 | 18/10/2026 |
| separación de las líneas B | `≈7 mm` / `≈3 mm` | **retirada** | **sin fuente**, censada la biblioteca | ARR7 | 18/10/2026 |
| **ningún otro corte, operador ni regla** | — | — | — | — | — |

⚠️ **EL VALOR DEL Ar−A NO SE MOVIÓ: 30 ms en las tres guías.** Lo que cambió es el operador, y
sólo en la fila de la vena pulmonar: los dos pasos suplementarios ya usaban `>`.

---

## La tanda «P» (2026-10-18) — los UMBRALES DE CIRUGÍA de la aorta torácica

### La guía, y lo que la biblioteca NO tiene

**Censada entera:** el único PDF de aorta es `06_Aorta/Mazzolai_2024_Aorta.pdf` —la **ESC 2024**
sobre el diagnóstico y el tratamiento de la enfermedad arterial periférica y aórtica, 199 hojas,
duplicado con el nombre `iyfY3N-Final-Guía_2024_Enfermedad_aórtica_y_periférica.pdf` (md5 distinto,
mismo contenido: mismas 199 hojas, mismo encabezado)—. Barrido de los nombres de PDF de las 24
carpetas: **no hay ACC/AHA 2022** (Isselbacher), que la orden admitía «si está».

⚠️ **ES LA TRADUCCIÓN DE LA SEC** («SEC: 2025-B», en español). El original inglés **no está en la
biblioteca**, y se declara. Lo que se leyó son **números y operadores**, inequívocos y verificados
en la imagen; es el mismo precedente que la ESC 2021 de insuficiencia cardíaca ya dejó escrito en
este repo. Una traducción no cierra un hallazgo de *wording*.

**REGLA DE FOLIO: folio = hoja del PDF − 1**, comprobada en el **encabezado impreso** de las hojas
10, 50 y 100 (folios 9, 49 y 99). No se dedujo por aritmética.

⚠️ **Sus TABLAS van de 1 a 18 y sus TABLAS DE RECOMENDACIONES de 1 a 70**, numeradas aparte y
rotuladas «Recomendaciones - tabla N». La «Tabla 68» que los comentarios de la app citan es una
**tabla de recomendaciones**, y existe: folio 119, hoja 120.

### Lo verificado, tabla por tabla, RENDERIZANDO el original a 3x

⚠️ **Los operadores se leyeron en la IMAGEN y no del texto extraído**: en este documento conviven
«≥ 55 mm» y «> 52 mm» en tablas vecinas, así que un operador mal leído mueve el umbral de un lado
al otro.

#### Recomendaciones - tabla 38 · folio 80 · hoja 81 — válvula aórtica TRICÚSPIDE
«Recomendaciones sobre la cirugía de la dilatación de raíz aórtica y de la aorta ascendente con
válvula aórtica tricúspide»

| recomendación | umbral | clase | nivel |
|---|---|---|---|
| raíz o ascendente, diámetro máximo | **≥ 55 mm** | I | B |
| ascendente tubular, riesgo quirúrgico bajo^c | **> 52 mm** | IIa | B |
| cirugía por enfermedad de la válvula aórtica + dilatación concomitante, riesgo bajo | **≥ 45 mm**, «o en otros casos ≥ 50 mm» | IIa | B |
| cirugía cardíaca NO valvular aórtica + dilatación concomitante | **≥ 50 mm** | IIa | C |
| dilatación de la aorta proximal, riesgo bajo, con cualquiera de ocho factores | **≥ 50 mm** | IIb | B |

Nota ^c: riesgo individual del paciente **< 3 %**.
Sus **OCHO** factores: crecimiento ≥ 3 mm/año · hipertensión resistente^d · **baja estatura
< 1,69 m** · **fenotipo de raíz aórtica** · **longitud aórtica > 11 cm**^e · edad < 50 años · deseo
de embarazo · coartación aórtica.

#### Recomendaciones - tabla 62 · folio 114 · hoja 115 — síndrome de MARFAN

| recomendación | umbral | clase | nivel |
|---|---|---|---|
| raíz aórtica, diámetro máximo de los senos | **≥ 50 mm** | I | B |
| raíz + factores de riesgo adicionales^c | **≥ 45 mm** | IIa | C |
| ascendente, arco, torácica descendente o abdominal | **≥ 50 mm** | IIa | C |

Nota ^c: historia familiar de disección aórtica con dimensiones pequeñas (< 50 mm) · hipertensión
refractaria (tres o más antihipertensivos) · crecimiento anual **≥ 3 mm** en adultos.

#### Recomendaciones - tabla 68 · folio 119 · hoja 120 — válvula aórtica BICÚSPIDE
«Recomendaciones sobre el tratamiento de la aortopatía asociada a válvula aórtica bicúspide»

| recomendación | umbral | clase | nivel |
|---|---|---|---|
| diámetro aórtico máximo | **≥ 55 mm** | I | B |
| **fenotipo de raíz**^c | **≥ 50 mm** | I | B |
| **fenotipo ascendente**^d, riesgo quirúrgico bajo | **> 52 mm** | IIa | B |
| fenotipo ascendente, riesgo bajo, con **alguna** de nueve condiciones | **≥ 50 mm** | IIa | C |
| cirugía de válvula aórtica, diámetro de raíz **o** de ascendente | **≥ 45 mm** | IIa | C |

Sus **NUEVE** condiciones, literales: Edad **< 50** años · **Baja estatura**^e · Longitud de la
aorta ascendente **≥ 11 cm**^f · Tasa de crecimiento del diámetro aórtico **≥ 3 mm al año**^g ·
Historia familiar de síndrome aórtico agudo · Coartación aórtica · Hipertensión resistente^h ·
Cirugía cardiaca concomitante no relacionada con la válvula aórtica · Deseo de embarazo.

Notas: ^c fenotipo de raíz = senos mayores que el tubular · ^d ascendente = tubular mayor que los
senos · ^e **altura entre 1,50 y 1,69 m (con CSA/h > 13 cm²/m)** · ^f distancia curvilínea en la
línea aórtica central entre la unión ventrículo-aórtica y el origen de la innominada · ^g
reevaluación lado a lado con la misma modalidad · ^h refractaria a **tres o más** antihipertensivos,
incluidos diuréticos.

#### Recomendaciones - tabla 39 · folio 81 · hoja 82 — ARCO aórtico
Aneurisma aislado del arco, sintomático, con riesgo operatorio bajo: **≥ 55 mm**, IIa · B.

### ⚠️ TRES LISTAS DE FACTORES DE RIESGO EN EL MISMO DOCUMENTO, Y NO DICEN LO MISMO

| | nº | estatura | longitud | hipertensión | otras |
|---|---|---|---|---|---|
| **Tabla 68** (bicúspide) | 9 | **entre 1,50 y 1,69 m** | **≥ 11 cm** | **resistente** | + historia familiar, + cirugía concomitante |
| **Tabla 38** (tricúspide) | 8 | **< 1,69 m** | **> 11 cm** | **resistente** | + fenotipo de raíz, sin historia familiar ni cirugía concomitante |
| **Figura 24**, folio 76 | 6 | **< 1,69 m** | **> 11 cm** | **incontrolada** | sólo para VAB: coartación e historia familiar |

**Cada fila de la tabla de la app publica la lista de SU tabla y no una fusión de las tres.** La app
aplica la de la **Tabla 68**, que es la que lleva clase y nivel y la que corresponde a la pestaña de
válvula aórtica bicúspide. La Figura 24 además publica un tramo (50-52 mm, fenotipo ascendente, sin
características de riesgo alto, **Clase IIb**) que la tabla de recomendaciones no publica y que la
app no aplica: queda declarado y **no se escribió**.

### Lo que la app APLICA, sondeado a su dueño

Los umbrales de `vabConclusion` son literales dentro de esa función. La tabla de Referencias los
**sondea por sus dos lados** y publica si el dueño separa en el borde que ella escribe. Medido:

| escena | abajo | en el umbral |
|---|---|---|
| diámetro máximo | 54 → no indica | **55 → `cx_55`** |
| fenotipo de raíz | 49 → vigilancia | **50 → `cx_raiz_50`** |
| fenotipo ascendente, riesgo bajo | 52 → vigilancia | **53 → `cx_52`** |
| ascendente 50, riesgo bajo | sin factores → vigilancia | **con un factor → `cx_50_fr`** |
| cirugía valvular prevista | 44 → control | **45 → `concomitante_45`** |

**Los cinco coinciden dígito por dígito con la Tabla 68.** No se movió ningún corte ni se tocó una
línea de `vabConclusion`.

### Lo que se dejó de afirmar

El renglón «Dilatación aórtica — cirugía (ESC 2024)» de la entrada de ateroma decía «Ao ascendente
≥55mm · ≥50mm con bicúspide/Marfan · ≥45mm Marfan + factores · crecimiento >3mm/año». **Tres de
esas cuatro afirmaciones no las sostiene la guía que el mismo renglón citaba**: el «≥50 con
bicúspide» no distingue el fenotipo (ahí el ≥50 Clase I es **sólo el de raíz**), faltaba el ≥45 de
la cirugía valvular concomitante, y el crecimiento iba con `>` donde las **tres** listas escriben
`≥ 3 mm al año`. Se retiró y lo reemplaza la tabla, con su folio por fila.

### Cambios de evidencia — tanda P

| qué | antes | ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| Umbrales de cirugía de la aorta torácica en Referencias | un renglón de cuatro afirmaciones, tres de ellas sin respaldo | **tabla de doce filas** con tabla, folio y hoja por fila | ESC 2024 · T38 f80, T39 f81, T62 f114, T68 f119 | P5 | 18/10/2026 |
| Entrada del VD en Referencias | «ASE 2015» con cinco filas tipeadas (S′ «≥10», área AD «≤18») | se **retira**; queda `ref-vd2`, derivada de `ase25Rango` | ASE 2025, Tabla 1, folio 145 (tanda VS) | P6 | 18/10/2026 |

**NINGUNA fuente nueva se verificó para el resto de la tanda**: las subpestañas, el buscador y el
botón «Ver referencia» son navegación y no publican un solo dato clínico nuevo.

---

## La tanda Y3e (2026-10-20)

### La vista TRANSGÁSTRICA — VERIFICADA, y ya no es criterio de Maicol

**ASE/SCA 2013** — Hahn RT y col., *Guidelines for Performing a Comprehensive Transesophageal
Echocardiographic Examination*, **JASE 2013;26(9):921-964**.
Archivo: `14- ETE/PIIS0894731713005622.pdf` (44 hojas).
**Regla de folio = hoja + 920**, comprobada en el **pie impreso** de la hoja 19: «*Journal of the
American Society of Echocardiography Volume 26 Number 9 Hahn et al 939*».

**Hoja 19, folio 939**, sección «16. TG Basal SAX View», leída en texto completo tras
**des-hifenar** (el extractor parte las palabras en el fin de línea, que es la trampa que este
repo ya tiene escrita):

> «This view demonstrates the typical SAX view or ''fish mouth'' appearance of the MV in the TG
> imaging plane with the **anterior leaflet on the left of the display and the posterior leaflet
> on the right**. The **medial commissure is in the near field, with the lateral commissure in
> the far field**.»

El dibujo de la app aplica esa orientación desde el **Y3e2**: es la vista del cirujano girada
**90° antihorario y sin espejo**, y las **cuatro** afirmaciones de la guía se verificaron una por
una sobre el lienzo renderizado. **Cierra `PENDIENTES.md` → Y3d-1.**

⚠️ **LA VISTA ETT SIGUE SIENDO CRITERIO DE MAICOL, SIN FUENTE.** Censadas las nueve guías de ETE
de la biblioteca, **ninguna publica de qué lado quedan las comisuras en el eje corto paraesternal
mitral**. Se muestra como espejo de la del cirujano y la app **no lo atribuye a ninguna guía**.

### La SIMETRÍA DE LAS CÚSPIDES de la válvula aórtica bicúspide — VERIFICADA

**Consenso internacional VAB** — traducción del resumen en español, *Arch Cardiol Mex* 2024.
Archivo: `08_Cardiopatias_congenitas/VAB resumen consenso Mx.pdf` (21 hojas).
**Regla de folio = hoja + 218**, comprobada en el **número impreso** de SEIS hojas: 1→219, 7→225,
9→227, 12→230, 13→231 y 21→239.

- **folio 225, hoja 7:** «Simétrico o asimétrico se refiere al **ángulo de las comisuras de la
  cúspide no fusionada** (Fig. 9).»
- **pie de la Figura 9, folio 230, hoja 12:** «… la figura demuestra diferentes ángulos
  comisurales de la cúspide no fusionados (**aplicables a los tres fenotipos de la VAB
  fusionados**, aunque solo se muestra la fusión de la cúspide derecha-izquierda) que definen la
  simetría. Panel izquierdo: VAB de fusión **simétrica (ángulo 160-180°)** … el ángulo comisural
  de la cúspide no fusionada es de aproximadamente **170°**. Panel central: VAB de fusión
  **asimétrica (ángulo 140-159°)** … aproximadamente **150°**. Panel derecho: VAB de fusión
  derecha-izquierda **muy asimétrica (ángulo 120-139°)** … aproximadamente **130°**.»
- **folio 231, hoja 13:** «siempre que esa única línea de coaptación sea **recta o casi recta**
  (Figs. 8 y 9-simétrica), la reparación de la VAB insuficiente es simple y reproducible. A
  medida que el ángulo entre las comisuras de la cúspide no fusionada disminuye **< 160°**, la VAB
  se vuelve menos simétrica … (especialmente **< 140°**)».
- **folio 229, hoja 11** (Figura 8), que es lo que separa el ÁNGULO del TAMAÑO del velo y conviene
  tener a mano antes de releer el dibujo: «ángulo de **180°** de las comisuras de la cúspide no
  fusionada, **sin embargo los tamaños y formas de las dos cúspides funcionales son diferentes**,
  la cúspide unida es más pequeña que la cúspide no coronaria (N) no fusionada».

⚠️ **LA FIGURA 9 ES SÓLO DE LOS TIPOS FUSIONADOS**, y lo dice su propio pie. El **2-sinus** no
tiene cúspide no fusionada ni rafe, así que la categoría **no le aplica** y su dibujo no cambia
con ella. **Cierra `PENDIENTES.md` → Y3d-5**, que decía que «senos asimétricos» no estaba definido
en ninguna fuente: lo que no estaba definido eran los **senos**; la **simetría de las cúspides**
sí, y con tres categorías.

⚠️ **ES LA TRADUCCIÓN DEL RESUMEN Y EL ORIGINAL INGLÉS NO ESTÁ EN LA BIBLIOTECA**, igual que para
la Figura 7 del Y3d6. Se declara.

### Cambios de evidencia — tanda Y3e

| dato | antes | ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| Orientación de la vista transgástrica del dibujo de la mitral | giro de **180°** (criterio de Maicol, declarado como discrepante con la guía en Y3d-1) | giro de **90° antihorario**: anterior a la izquierda, posterior a la derecha, medial arriba, lateral abajo | ASE/SCA 2013, hoja 19, **folio 939** | Y3e2 | 20/10/2026 |
| Nombre de lo que la simetría de la VAB clasifica | «senos» | **«cúspides»** | consenso VAB, **folio 225** | Y3e3 | 20/10/2026 |
| Categorías de simetría de la VAB | **dos** (simétrica / asimétrica) | **tres** (simétrica 160-180°, asimétrica 140-159°, muy asimétrica 120-139°) | consenso VAB, pie de la Figura 9, **folio 230** | Y3e3 | 20/10/2026 |
| Cómo representa el dibujo la simetría | variando la **curvatura** de los tres senos | el **ángulo entre las comisuras de la cúspide no fusionada**, con el punto medio de cada categoría (170° / 150° / 130°) | la misma | Y3e3 | 20/10/2026 |
| La categoría aplicada al tipo **2-sinus** | «asimétrica» le cambiaba los radios del dibujo | **no la clasifica**: el dibujo es el mismo con las cuatro opciones | pie de la Figura 9 («aplicables a los tres fenotipos **fusionados**») | Y3e3 | 20/10/2026 |

**NINGUNA fuente nueva se verificó para el commit 1**: el espejo de la FEVI y el DSFVI del TEER
es cableado, no contenido clínico, y los cortes COAPT (20-50 % y ≤70 mm) no se movieron.

---

## La tanda Y3f (2026-10-20)

### `consensoVabMx2024` — los DOS fenotipos de DOS SENOS y la FUSIÓN PARCIAL · **VERIFICADAS**

Misma fuente y misma ruta que la entrada de la Figura 7 (`consensoVabMx2024`, más arriba):
**Consenso internacional para la nomenclatura y clasificación de la válvula aórtica bicúspide
congénita y su aortopatía** — Michelena HI y col., **traducción al español del resumen**,
*Arch Cardiol Mex. 2024;94(2)*, `10_Material_de_apoyo/Consenso_MX_Valvula_Bicuspide_resumen.pdf`.
**Regla de folio = hoja del PDF + 218**, re-comprobada en el número impreso al tope de las hojas
**14 (232)** y **16 (234)**, que son las dos que esta tanda leyó.

⚠️ **LAS DOS FIGURAS SE LEYERON RENDERIZANDO LA PÁGINA**, no del texto extraído: el dibujo es un
bitmap y lo único que `pdftotext` devuelve es el **pie**. El pie alcanza para los ángulos y para
qué cúspide es cuál; **de dónde queda cada seno en la pantalla sale de MIRAR la imagen**.

#### Folio 232, hoja 14 — pie de la Figura 11, literal

> «**1: VAB de tipo dos senos latero-lateral** con solo dos senos aórticos distinguibles en
> diástole y dos cúspides de aproximadamente el mismo tamaño y forma, cada una ocupando **180° de
> la circunferencia, con un ángulo de 180° de las comisuras**. Nótese que aunque es posible
> sospechar fusión derecha-no coronaria, las referencias anatómicas no están claras porque tanto
> las cúspides «izquierda» como «no coronaria» ocupan porciones de la ubicación anatómica normal
> de la cúspide «no coronaria», y **la línea comisural posterior está casi alineada con el septum
> interauricular**, dividiendo la ubicación anatómica de la cúspide no coronariana normal.
> La VAB de tipo dos senos fenotipo latero-lateral tiene **una arteria coronaria que surge de cada
> seno**. **2A: una VAB de tipo dos senos fenotipo antero-posterior** con solo dos senos aórticos
> distinguibles en diástole y dos cúspides de aproximadamente el mismo tamaño y forma, cada uno
> ocupando 180° de la circunferencia, con un ángulo de 180° de las comisuras. Nótese que aunque es
> posible sospechar fusión derecha-izquierda, las referencias anatómicas no están claras porque
> **la línea comisural en realidad divide la ubicación anatómica normal de la cúspide izquierda**,
> de modo que tanto la cúspide funcional **anterior** como la **posterior** parecen tener una
> «parte» de la cúspide izquierda normal. **2B:** … se asemeja a una fusión derecha-izquierda
> fusionada **pero sin rafé** … La VAB antero-posterior de dos senos puede tener arterias
> coronarias que surgen de cada cúspide (2A) o desde la cúspide funcional anterior (2B).»

Y el cuerpo del **mismo folio 232** es el que nombra los dos fenotipos como categoría:

> «generalmente es evidente si las cúspides son **latero-laterales (de lado a lado)** o
> **antero-posteriores (adelante y atrás)** dentro del plano de la base del corazón de eje corto
> (Figs. 11 y 12); por lo tanto, estos son los dos fenotipos específicos de la categoría de la VAB
> de dos senos.»

⚠️ **ESO ES LO QUE DIO VUELTA EL DIBUJO DE LA APP, Y EL DEFECTO ERA REAL.** «De lado a lado»
describe dónde están las **cúspides**, no dónde están las **comisuras**: si las dos cúspides son
laterales entre sí, la línea comisural que las separa es **vertical** —y el pie lo confirma por el
otro lado, porque sitúa la comisural posterior «casi alineada con el septum interauricular», que en
el eje corto paraesternal queda abajo—. La app dibujaba el látero-lateral con las comisuras a los
**costados**, que es exactamente el antero-posterior. **Medido en el A/B: el `data URL` del dibujo
nuevo de `dos_senos_ap` tiene el hash que `dos_senos_ll` tenía en HEAD** (`-657166111`), o sea que
lo que había era el otro fenotipo con el nombre equivocado.

#### Folio 234, hoja 16 — pie de la Figura 13, literal

> «Esquema del fenotipo de la válvula aórtica bicúspide de **fusión parcial** visto en la
> proyección del eje corto paraesternal del ecocardiograma transtorácico. **Panel izquierdo.** La
> apariencia **en diástole** de la válvula aórtica bicúspide de fusión parcial o forme fruste
> (forma frustrada) **es la de una válvula aórtica tricúspide**. **Panel derecho.** El diagnóstico
> por imágenes generalmente se realiza **en sístole**. Aunque la apertura parece **triangular**,
> hay una **pequeña fusión de las cúspides derecha e izquierda con un «minirafé»**. Estos pueden
> sospecharse mediante ecocardiograma transtorácico o transesofágico, y confirmarse mediante un
> ecocardiograma transesofágico tridimensional, resonancia magnética cardiaca o tomografía
> computarizada cardiaca.»

⚠️ **ESE PIE ES LO QUE DECIDE QUE EL DIBUJO DE LA FUSIÓN PARCIAL SEA EL DE TRES SENOS CON UN
MINIRAFÉ Y NO UNA BICÚSPIDE**, y es lo contrario de lo que el Y3d6 había declarado: ahí la app lo
dejaba «con el contorno y su rótulo, sin líneas de cierre» porque «es una trivalva en diástole».
Sigue siendo cierto en diástole y la figura lo dice; lo que faltaba es que **la vista de imagen es
la de SÍSTOLE**, y ahí el fenotipo sí tiene una forma propia. **Cierra `PENDIENTES.md` → Y3e-2.**

⚠️ **EL «MINIRAFÉ» ES DE LAS CÚSPIDES DERECHA E IZQUIERDA Y NO DE OTRO PAR**, y eso también está
impreso: el dibujo no elige el par, lo lee de la figura.

⚠️ **ES LA TRADUCCIÓN DEL RESUMEN Y EL ORIGINAL INGLÉS NO ESTÁ EN LA BIBLIOTECA**, igual que para
las Figuras 7 y 9. Se declara, por tercera vez, porque es la misma fuente.

### Lo que esta tanda NO verificó, y por qué

- **El commit 1 (FEVI y DSFVI en los dos sentidos)** es cableado: los cortes COAPT (FEVI 20-50 %,
  DSFVI ≤70 mm) **no se movieron** y están medidos por sus cuatro bordes. Ninguna fuente nueva.
- **El commit 2 (las columnas del Doppler mitral)** es maquetación: ni un corte, ni un operador.
- **El commit 3 (la función valvular de la VAB se DERIVA)** no introduce ningún criterio: lee los
  grados que `calcEA_*` y `calcIA_ESC` ya publican. Lo que se retira es un **segundo** lugar donde
  el médico declaraba a mano lo que la app ya sabía.
- **El commit 4 (la conclusión esquemática)** **no toca `vabConclusion`**: su texto se publica
  igual, y lo único que cambia es **dónde**. La cita de su fila es la que ese motor ya tenía
  (`esc2024ao` — ESC/EACTS 2024, Tabla 68, folio 119), y no se agregó ninguna.
- **Los commits 5 y 6** son redacción y rótulos del informe firmado, decididos por Maicol.
- **El commit 8 (la animación)** es un dibujo: no publica un número ni gradúa nada.

### Cambios de evidencia — tanda Y3f

| dato | antes | ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| Orientación del dibujo del **2-sinus látero-lateral** | comisuras a los **costados** (o sea el fenotipo antero-posterior con el nombre del otro) | comisuras **arriba y abajo**: las dos cúspides quedan lateral a lateral | consenso VAB, Figura 11 y cuerpo del **folio 232** | Y3f7 | 20/10/2026 |
| El dibujo del **2-sinus antero-posterior** | **no existía** | comisuras a los costados, las dos cúspides adelante y atrás | la misma | Y3f7 | 20/10/2026 |
| El dibujo de la **fusión parcial** | **no existía** (salía el contorno sin líneas de cierre, declarado en Y3d6 como «trivalva en diástole») | tres senos con **minirafé derecha-izquierda** y apertura **triangular**, que es la vista de sístole con que se diagnostica | consenso VAB, Figura 13, **folio 234** | Y3f7 | 20/10/2026 |
| Dónde se publica el texto de `vabConclusion` | fila «Según la guía» de la **pestaña Válvula aórtica bicúspide** y párrafo del **informe** | fila «Según la guía» del **panel de Evidencia**, con su corchete numerado; la pestaña publica un **resumen esquemático** y el informe ya no lleva el párrafo | **ninguna**: el motor y su cita no se tocaron | Y3f4, Y3f5 | 20/10/2026 |
| La **función valvular** de la VAB | `<select>` que el médico declaraba a mano | **derivada** de los grados de EA y de IAo de Válvulas | **ninguna**: son los mismos grados ya publicados | Y3f3 | 20/10/2026 |

---

## La tanda «R» — referencias y fuentes (2026-10-20)

Ocho commits de TEXTOS, RÓTULOS, CITAS y CORTES. Todo lo que dice «verificado» abajo se leyó en el
PDF original de `~/Desktop/EcoSmart_Biblioteca_Fuentes`; lo que no se pudo abrir lo dice.

### Lang 2005 — el área de la aurícula izquierda · **VERIFICADO**

Lang RM y col., *Recommendations for Chamber Quantification*, ASE y Asociación Europea de
Ecocardiografía, **J Am Soc Echocardiogr 2005;18:1440-1463**. DOI `10.1016/j.echo.2005.10.005`
(leído en la hoja 1 del PDF). Archivo: `01_VI_y_camaras/Chamber-Quantification.pdf`, 24 hojas.

⚠️ **Regla de folio: folio = hoja + 1439**, comprobada en el pie IMPRESO de tres hojas —la 16
imprime «1455», la 17 «1456» y la 18 «1457»—, no por aritmética.

**Tabla 9, folio 1456 (hoja 17)**, fila «LA area, cm2»:

| | mujeres | hombres |
|---|---|---|
| normal | **≤ 20** | **≤ 20** |
| leve | 20–30 | 20–30 |
| moderada | 30–40 | 30–40 |
| severa | **> 40** | **> 40** |

⚠️ **LEÍDA DE LA IMAGEN, y no por el texto extraído.** Los operadores son **glifos de la fuente**:
`pdftotext` devuelve `\x06` donde va `≤` y `\x08` donde va `>`, así que quien la lea sin saberlo se
queda sin los dos bordes de la fila. Se leyó por las coordenadas de los *spans* de la página.

⚠️ **LAS DOS COLUMNAS IMPRIMEN LOS MISMOS VALORES**: el área de la AI **no se separa por sexo**, a
diferencia del diámetro AP y del diámetro del VI, que sí.

⚠️ **LOS TRES BORDES ESTÁN COMPARTIDOS EN EL ORIGINAL** —«20–30» y «30–40» a la vez— igual que en
la Tabla 1 de la ASE 2025. Se resuelven a favor de la banda **menos grave**, que es la convención de
esta app y la lectura que no sobre-afirma: 20 normal, 30 leve, 40 moderada.

⚠️ **SE APLICA LA GUÍA ANTERIOR, Y ES LA REGLA DE LA CASA.** La de 2015 —la más nueva— **no gradúa
el área**: su folio 25 recomienda informar el volumen y su Tabla suplementaria 9 (folio 39.e14) no
trae una fila de área. Cuando la más nueva no trae el dato, manda la anterior.

### ESC 2025 de miocarditis y pericarditis — el derrame y el taponamiento · **VERIFICADO**

**DOI `10.1093/eurheartj/ehaf192`**. Archivo: `07_Pericardio/___25_Myocarditis_and_Pericarditis.pdf`,
**90 hojas**, con su suplemento (`ehaf192_supplementary_data.pdf`).

⚠️ **ES LA PUBLICACIÓN ANTICIPADA Y SE CITA SIN NÚMERO DE PÁGINA DE REVISTA**: el PDF está paginado
1 a 90 y el pie impreso coincide con la hoja, así que acá «página» = hoja = pie impreso.

⚠️ **NO CONFUNDIRLA CON LA ESC/EACTS 2025 DE VALVULOPATÍAS** (DOI `10.1093/eurheartj/ehaf194`): son
dos guías distintas del mismo año, y esta tanda cita las dos en zonas distintas.

**Tabla 10, página 31 — «Classification of pericardial effusion»**, literal:

> Size^a — Mild: **<10 mm** · Moderate: **10–20 mm** · Large: **>20 mm**
> ^a Maximal end-diastolic diameter.

O sea: **tres grados**, medidos como diámetro **diastólico final máximo**, y **ningún grado
«mínimo»** ni piso para el leve.

**Tabla 17, página 62 — «Echocardiographic signs of cardiac tamponade»**. La prosa que la
introduce, literal:

> The diagnosis is based on a combination of a suggestive history, symptoms, signs, and **imaging
> confirmation by echocardiography** (Table 17).

Los signos que la tabla publica, con su sensibilidad y especificidad:

| signo | sens. | espec. |
|---|---|---|
| Large pericardial effusion with swinging heart | n.a. | n.a. |
| Diastolic collapse of the RA | 50–100 % | 33–100 % |
| Duration of diastolic collapse of the RA as a ratio of the cardiac cycle length **>0.34** | >90 % | 100 % |
| Diastolic collapse of the RV | 48–100 % | 72–100 % |
| Respiratory changes of the mitral E velocity **>25 %–30 %**, tricuspid E velocity **>40 %–60 %** | n.a. | n.a. |
| Inferior vena cava plethora (dilatation **>20 mm** and **<50 %** reduction of diameter…) | — | — |

⚠️ **NINGUNA GUÍA FIJA UN NÚMERO DE SIGNOS QUE DEFINA EL TAPONAMIENTO**, y por eso la regla de «tres
criterios» de la app se retiró: el diagnóstico es clínico y el eco lo confirma.

**Recommendation Table 12, página 43**, literal:

> Pericardiocentesis (echocardiography-, CT-, or fluoroscopy-guided) is **recommended** for cardiac
> tamponade, or suspected bacterial or neoplastic pericarditis, or **symptomatic moderate to large
> pericardial effusion despite medical therapy.** — **I**, **C**

⚠️ **LA «VENTANA ECO MÍNIMA ≥10 mm SUBCOSTAL» NO FIGURA** en la guía ni en su suplemento, censados
los dos: se retiró de la ficha.

### Lo que esta tanda cita sin releer, y por qué

| dato | fuente que trae el prompt | por qué no se pudo releer |
|---|---|---|
| Profundidad de coaptación del TEER, **<11 mm** | Tamburino 2010, *Eur Heart J*, Tabla 1, **folio 1386** | ~~ese artículo **no está en la biblioteca** (censadas las carpetas de valvulopatías y ETE)~~ ⚠️ **CORREGIDO EL 2026-11-16 (B5): SÍ ESTÁ EN LA BIBLIOTECA Y SE LEYÓ EN IMAGEN.** Tabla 1, **folio 1386**, confirmado. Este renglón era falso y además se contradecía con la tabla de reglas de folio de más abajo, que ya traía su archivo —`14- ETE/Percutaneos Mitral Valve repair withe the mitraclip system.pdf`— y su regla, **folio = hoja + 1381** (o sea que el folio 1386 es la hoja 5). Antes de declarar que una fuente falta, mirar esa tabla. |
| PSAP **≤70 mmHg** y LVESD **≤70 mm** | ESC/EACTS 2025 de valvulopatías, **Tabla 7, folio 4678** | el PDF está en la biblioteca; **no se abrió en esta tanda** — el valor no se movió, sólo se citó |
| ESC 2021 de insuficiencia cardíaca, Figura 17, folio 3664, «<70» | ídem | ídem |
| Velo posterior graduado, **tabla suplementaria S2, hoja 5** | ESC/EACTS 2025 de valvulopatías, suplemento | **no se abrió**; lo que la tanda hace es DECLARAR que el velo anterior no tiene corte publicado |
| **DOI `10.1016/j.recesp.2021.11.027`** de la ESC 2021 de IC | verificación de Cowork, 20/10/2026 | la biblioteca tiene la edición **INGLESA** (*Eur Heart J*, DOI `10.1093/eurheartj/ehab368`, **leído en la hoja 1** de `11_Miocardiopatias/ESC insuficiencia Cardiaca 2021.pdf`), y las dos fichas que lo citan usan el folio de la **traducción** (523.e11) |
| **VD/VI ≥1,0** en el eco de TEP | ESC 2019 de TEP, **folio e17** | el PDF está en `13_Tromboembolia_pulmonar`; **no se abrió en esta tanda** |
| **TAPSE/PSAP <0,55** y **VD/VI >1,0** de la probabilidad de HTP | ESC/ERS 2022, **Tabla 10, folio 28** | **ya estaba verificado** en este archivo, en la entrada `escErs2022` de la tanda G1 |
| Estenosis tricúspide: los tres folios | **ya estaban verificados** en este archivo (tandas VAL y ARR) | — |
| Test de burbuja, **>20**: Pristipino 2019 (supl., Tabla 1) y Kleindorfer, AHA/ASA 2021, **folio e413** | verificación de Cowork | **no se abrieron en esta tanda** |
| Estenosis pulmonar, **36 y 64 mmHg** | EAE/ASE 2009 folio 20 · ESC 2020 de congénitas folio 436.e46 · ACC/AHA 2025 folio e177 | **ya estaban verificados** en este archivo |
| «Fusión indeterminada» | consenso VAB, Michelena 2021, **folio 457**; Figura 4, **folio 455** | la biblioteca tiene la **traducción del resumen** (Arch Cardiol Mex 2024), ya declarada en la tanda Y3d6; el folio viene de la verificación de Cowork |

⚠️ **Kleindorfer (>20 microburbujas) y Pristipino (>10, en otra página) NO coinciden** sobre cómo el
RESPECT definió el shunt grande. La app publica el **>20** y lo cita con las dos fuentes; la
discrepancia queda acá y en `docs/PENDIENTES.md`.

### Lo que esta tanda DECLARA como criterio de EcoSmart

Ninguno tiene corte publicado en la biblioteca. Los cinco se **declaran en la propia pantalla**, con
el chip «CRITERIO DE ECOSMART» en el marcado estático o con el prefijo `QV_ECOSMART` en las notas de
las tarjetas ⓘ.

| criterio | valor que aplica la app | dónde se declara |
|---|---|---|
| Longitud del **velo anterior** del TEER | ≥20 mm | pie del cuadro de criterios TEER |
| Longitud del **velo posterior** del TEER | ≥7 mm (y el «idealmente ≥10 mm» de su rótulo) | ídem |
| La **profundidad de coaptación** contra el protocolo EXPAND | `<11` donde el EXPAND admite `≤11`, así que 11,0 mm exactos quedan fuera | ídem |
| **Plétora de VCI** del taponamiento | >21 mm con colapso <50 %, donde la Tabla 17 publica >20 mm con reducción <50 % | pie del módulo de derrame y taponamiento |
| **Variación respiratoria** de la onda E | >25 % mitral y >40 % tricuspídea, el **límite inferior** de los rangos >25-30 % y >40-60 % de la Tabla 17 | ídem |
| El **piso de 9 mmHg** de la estenosis pulmonar | por debajo de 9 mmHg de gradiente máximo no se informa estenosis | nota de la tarjeta ⓘ de la estenosis pulmonar |
| El corte de **5 burbujas** | separa el shunt pequeño del moderado | ficha de Referencias del test de burbuja |

### Cambios de evidencia — tanda «R»

| dato | antes | ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| La sección **VAB** con una lesión aórtica marcada **sin grado** | no mostraba nada: leía el GRADO, no la lesión | «Estenosis presente» / «Insuficiencia presente» / «Estenosis e insuficiencia presentes», con el MISMO dueño que el informe de Válvulas | **ninguna**: es la regla de «botón prendido = hay valvulopatía» que el informe ya aplicaba desde el 2026-10-03 | R1 | 20/10/2026 |
| El tipo de fusión `no_clasif` | «No clasificable» | «**Fusión indeterminada**» en el selector, el informe, el EN SUMA, el PDF y las dos tablas de agregación; el EXCEL conserva «No clasificable» | consenso VAB, Michelena 2021, folio 457; Figura 4, folio 455 | R1 | 20/10/2026 |
| Los fenotipos **R–N** y **L–N** | «no coronaria» en el informe y «no coronariana» en el selector | «**no coronariana**» en las seis superficies | **ninguna**: es ortografía, decisión de Maicol | R1 | 20/10/2026 |
| **Profundidad de coaptación** del TEER | `≤ 10 mm` | `< 11 mm`, así que 10,5 mm pasa a cumplir | Tamburino 2010, *Eur Heart J*, Tabla 1, folio 1386 (excluye ≥11 mm) | R2 | 20/10/2026 |
| **PSAP** y **DSFVI** del TEER | ≤70 mmHg y ≤70 mm **sin cita** | los MISMOS valores, citados como regla de guía, y el rótulo dice **telesistólico** | ESC/EACTS 2025 de valvulopatías, Tabla 7, folio 4678 | R2 | 20/10/2026 |
| El encabezado del cuadro TEER | «CRITERIOS ANATÓMICOS **ESC 2021**» | «CRITERIOS ANATÓMICOS», con el pie diciendo de dónde viene cada corte | **ninguna**: esa guía no cubría cuatro de los criterios de la lista | R2 | 20/10/2026 |
| La **disfunción sistólica del VD** en el informe y en el EN SUMA | «disfunción sistólica», sin grado | «disfunción sistólica **leve / moderada / severa**», y el **rango** («leve-moderada») con los dos parámetros en bandas distintas o en un borde solapado | ASE 2025, Tabla 1, folio 145 — el MISMO dueño que ya pintaba las referencias del VD | R3 | 20/10/2026 |
| El **área de la AI** | binaria: >20 cm² dilatada, **sin grado** | **cuatro grados**: ≤20 normal · 20–30 leve · 30–40 moderada · >40 severa, los mismos en los dos sexos | Lang 2005, Tabla 9, folio 1456 (la de 2015 no gradúa el área) | R4 | 20/10/2026 |
| Quién gradúa el tamaño de la AI | el volumen indexado; sin él, binario | **igual**: el volumen indexado manda y el grado del área se usa **sólo** cuando no hay volumen | **ninguna**: la jerarquía no cambia | R4 | 20/10/2026 |
| El **derrame pericárdico** | mínimo 0–5 · leve 5–10 · moderado 10–20 · severo >20 mm | **leve <10** · moderado 10–20 · severo >20; se retira el «mínimo» y el leve pierde su piso | ESC 2025 de miocarditis y pericarditis, Tabla 10, página 31 | R5 | 20/10/2026 |
| La ficha de Referencias del derrame | volúmenes en mL y título «ESC 2015» | sin mL —la Tabla 10 clasifica por el diámetro— y «ESC 2025 de miocarditis y pericarditis» | ídem | R5 | 20/10/2026 |
| El **taponamiento** | «tres criterios positivos = taponamiento», con seis frases de conclusión en el informe firmado | el módulo **LISTA** los signos presentes y **no concluye**; el médico decide con «con o sin compromiso hemodinámico» | ESC 2025 de miocarditis y pericarditis, Tabla 17, página 62: el diagnóstico es clínico con confirmación por eco | R6 | 20/10/2026 |
| La **pericardiocentesis** en el derrame sintomático | «Clase IIa» | **Clase I · nivel C** (derrame moderado a grande sintomático pese al tratamiento) | ídem, Recommendation Table 12, página 43 | R6 | 20/10/2026 |
| La «**ventana subcostal ≥10 mm**» de la ficha | publicada como requisito | **retirada** | no figura en la guía ni en su suplemento, censados los dos | R6 | 20/10/2026 |
| **VD/VI** en el algoritmo de **TEP** | `≥ 0,9` | `≥ 1,0`, así que 0,9 y 0,99 dejan de ser dilatación | ESC 2019 de TEP, folio e17 (el 0,9 es un corte de **tomografía**) | R7 | 20/10/2026 |
| Las dos **fórmulas de HTP** de Referencias | TAPSE/PSAP «>0.32» y VD/VI «<0.9» | **≥0,55** y **≤1,0**, con el corte de la guía al lado | ESC/ERS 2022, Tabla 10, folio 28 (Humbert 2022) | R7 | 20/10/2026 |
| El **DOI** de la ESC 2021 de insuficiencia cardíaca | `10.1016/j.recesp.2021.11.012` (un «contenido relacionado») | `10.1016/j.recesp.2021.11.027` | verificación de Cowork; **sin releer** (ver arriba) | R8 | 20/10/2026 |
| La cita de la **estenosis tricúspide** | «EAE/ASE 2009 · ASE 2023 · ESC/EACTS 2025», sin decir dónde | las tres **con su tabla y su folio** | ya verificadas en este archivo | R8 | 20/10/2026 |
| La regla de la **prótesis mitral** en Referencias | no estaba | declarada en el mismo texto de integración de la sección | ASE 2024, Tabla 11 (la regla de conteo es criterio de EcoSmart, ya declarado) | R8 | 20/10/2026 |
| El **ancho del jet** de la IP protésica | «>50–65 % del anillo pulmonar» | «**>50 %** del anillo pulmonar» | ASE 2024, Tabla 16, folio 34 | R8 | 20/10/2026 |
| La **escala del test de burbuja** en Referencias | <10 / 10–30 / >30 | **<5 / 5–20 / >20**, la del módulo, que no se toca | Pristipino 2019 (supl., Tabla 1) y Kleindorfer, AHA/ASA 2021, folio e413, para el >20; el 5 es criterio de EcoSmart | R8 | 20/10/2026 |
| El **piso de 9 mmHg** de la estenosis pulmonar | aplicado y sin declarar | **declarado** en la nota de su tarjeta; los cortes de 36 y 64 citados | criterio de EcoSmart (los otros dos sí verificados) | R8 | 20/10/2026 |

---

## La tanda «R2» — las correcciones del 21/10/2026

Tanda de ALINEACIÓN: no agrega criterios clínicos nuevos. Alinea a las guías lo que ya estaba,
retira lo que no tenía fuente y cierra los dos defectos que el R dejó.

### Las fuentes leídas, con su regla de folio comprobada en el pie impreso

| documento | archivo | regla de folio | comprobada en |
|---|---|---|---|
| **ESC/ERS 2022** de hipertensión pulmonar (Humbert) — traducción de la SEC | `Humbert_2022_HTP.pdf` | folio = hoja **− 1** | el encabezado impreso de las hojas 11, 29 y 42 |
| **García-Pavía 2021**, documento de posición del Grupo de Trabajo de la ESC sobre Enfermedades Miocárdicas y Pericárdicas (*Eur Heart J* 2021;42:1554-1568) | `Garcia-Pavia_2021_Amiloidosis.pdf` | folio = hoja **+ 1553** | el pie impreso de las hojas 3, 5 y 6 |
| **ESC 2022** de cardio-oncología (Lyon) | `Lyon_2022_CardioOnco.pdf` | folio = hoja **+ 4228** | el pie impreso de las hojas 31 y 33 |
| **ICM 2026** (Volpicelli, eco pulmonar) | `Volpicelli_2026_EcoPulmonar.pdf` | se cita por **enunciado + hoja** (no lleva folio corrido) | — |

⚠️ **EL CONSENSO SAC 2024 NO ESTÁ EN LA BIBLIOTECA.** Censada entera buscando «SAC», «Sociedad
Argentina de Cardiología» y «consenso»: cero. Por eso el «índice cardiaco bajo ≤ 2,2» **no se cita**
y se declara como el corte que la app ya aplicaba. El rango normal 2,5-4,0 **sí** está verificado
(ESC/ERS 2022, Tabla 10, folio 28).

### Lo verificado, dato por dato

**ESC/ERS 2022 de HTP — Tabla 10 y Figura 5, folio 28.** La Figura 5 escribe las tres bandas de
velocidad de regurgitación tricuspídea como **`≤ 2.8`**, **`2.9–3.4`** y **`> 3.4`** m/s: el 2,8
exacto es de la banda BAJA, y con la VRT **no medible** y sin signos la probabilidad es **baja**.
La Tabla 10 reparte los signos en tres columnas y **ahí se leyó por COORDENADAS**, no por el orden
en que el extractor devuelve el texto —leído de corrido, las tres columnas se mezclan—:
- **A: Ventrículos** → relación VD/VI `> 1,0` y **cociente TAPSE/PAPs `< 0,55`** (x0 = 316).
  El «VD basal > 41 mm» **no está** en esa columna, así que sale del conteo.
- **B: Arteria pulmonar** → **«AP > aorta»** y **«diámetro de la AP > 25 mm»**, que son **DOS**
  renglones distintos (x0 = 389), más el tiempo de aceleración y la muesca.
- **C: Vena cava y aurícula derecha** → VCI `> 21 mm` con **colapso < 50 % en inspiración profunda
  o < 20 % en inspiración tranquila**, y área de la AD `> 18 cm²`.

**García-Pavía 2021 — Tabla 2, folio 1558.** El espesor relativo de pared se define como
**(septo + pared posterior) / DDVI**. Y el criterio por eco es, literal:
«Unexplained LV thickness (>=12 mm) **plus 1 or 2**», donde **1** son los criterios cualitativos
(«>=2 of a, b, and c have to be present») y **2** el score multiparamétrico («>=8 points»): o sea
que alcanza **UN** camino, no los dos. La HVI ≥ 12 mm es condición de las dos vías.
**Folio 1556:** los grados 2 y 3 de la gammagrafía tienen **«especificidad cercana al 100 %»** con
proteínas monoclonales negativas —no «VPP 100 %»—, y el score **«not yet externally validated»**.

**ESC 2022 de cardio-oncología (Lyon) — folio 4259.** La caída relativa del strain global
longitudinal que define disfunción es de **más del 15 %** (`> 15 %`, no `>= 15 %`). Con
antraciclinas el eco va **basal + cada 2 ciclos + a los 3 y 12 meses de terminar** en riesgo alto y
muy alto, y los **biomarcadores antes de CADA ciclo**. La dosis de alto riesgo es **≥ 250 mg/m²** de
doxorrubicina o equivalente.

⚠️ **LA CALCULADORA DE RIESGO BASAL DE LA APP NO ES EL HFA-ICOS**, y se declara en los tres lugares
donde se nombra. Sus pesos y sus cortes **no se tocaron**: lo que cambia es que ya no se atribuye a
un marco que no implementa.

**ICM 2026 (Volpicelli) — eco pulmonar.** El síndrome intersticial **difuso** pide **dos o más
zonas positivas por hemitórax**, o sea en CADA uno: dos zonas de un lado solo es unilateral. Y de
las líneas B **coalescentes** lo que el documento publica es la **descripción** y su grado de
pérdida de aireación, no el rótulo «edema alveolar». El **punto pulmón** figura como signo de
neumotórax.

### Cambios de evidencia — tanda «R2»

| dato | antes | ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| El desplegable del **derrame pericárdico** | siete opciones: las cinco vivas más «Derrame mínimo» y «Derrame leve (5-10mm)» como `<option hidden>` | **cinco**: las dos viejas salen del marcado; el token se traduce en los tres bordes y no se migra nada en disco | **ninguna**: es la decisión del R (Tabla 10 de la ESC 2025) aplicada de verdad — un `<option hidden>` lo PINTA WebKit y en los dos motores la búsqueda por letra lo alcanza | E1 | 21/10/2026 |
| El filtro de cohorte del derrame | ofrecía «mínimo» | los **tres** grados vivos | ídem | E1 | 21/10/2026 |
| La **sección VAB** con el gesto de la pastilla aórtica | se quedaba con el estado del gesto anterior | se repinta, desde la cola de `toggleValvPill` | **ninguna**: es el defecto del Y3f3, que colgaba el repintado de un `input`/`change` que ese gesto no dispara | E2 | 21/10/2026 |
| El borde de la **VRT** en la probabilidad de HTP | `< 2.8` → el **2,8 exacto** caía en banda media | **`≤ 2.8`** → cae en banda **baja** | ESC/ERS 2022, Figura 5, folio 28 | E3 | 21/10/2026 |
| La **VRT no medible** sin signos | «INDETERMINADA» | **«BAJA»** | ídem | E3 | 21/10/2026 |
| «**VD basal > 41 mm**» | contaba como signo de categoría A | **sale del conteo** | ESC/ERS 2022, Tabla 10, folio 28: en la A van la relación VD/VI y el TAPSE/PSAP | E3 | 21/10/2026 |
| El cociente **TAPSE/PSAP < 0,55** | no contaba | entra en la **categoría A** | ídem, columna «A: Ventrículos», leída por coordenadas | E3 | 21/10/2026 |
| El **colapso de la VCI < 20 % con inspiración tranquila** | no existía | entra en la **categoría C**, con la VCI dilatada como condición | ídem, columna «C: Vena cava y aurícula derecha» | E3 | 21/10/2026 |
| «**AP > aorta**» y «**AP > 25 mm**» | un solo signo | **DOS** signos independientes, con modo automático y manual | ídem, columna «B: Arteria pulmonar»: son dos renglones distintos | E3 | 21/10/2026 |
| El **e′ medial** de constricción/restricción | dos tramos: `> 8` constricción y el resto restricción | **TRES**: `> 8` constricción · **6 a 8 ninguno** · `< 6` restricción | ESC/ERS 2022 y la bibliografía de la sección: entre 6 y 8 ninguna de las dos se afirma | E4 | 21/10/2026 |
| El **espesor relativo** de amiloidosis | `(2 × pared posterior) / DDVI` | **`(septo + pared posterior) / DDVI`**, con el septo como condición | García-Pavía 2021, Tabla 2, folio 1558 | E5 | 21/10/2026 |
| El **criterio por eco** de amiloidosis | exigía score ≥8 **Y** ≥2 criterios cualitativos | alcanza **UNO** de los dos, con HVI ≥12 mm en las dos vías | ídem, literal «plus **1 or 2**» | E5 | 21/10/2026 |
| El rótulo del criterio alcanzado por la vía cualitativa | «Score ALTO (3/10)» | «**Criterio por eco ALCANZADO** (score 3/10)» | **ninguna**: por esa vía el score puede ser bajo y el rótulo se contradecía | E5 | 21/10/2026 |
| «**VPP 100 %**» de la gammagrafía | así | «**especificidad cercana al 100 %**», con proteínas monoclonales negativas | García-Pavía 2021, folio 1556 | E5 | 21/10/2026 |
| La atribución del **algoritmo** | «Gillmore 2016 adaptado» | «Documento de posición del Grupo de Trabajo de la ESC… (García-Pavía, 2021)»; Gillmore 2016 se conserva como fuente de la **gammagrafía** | ídem | E5 | 21/10/2026 |
| La atribución del **score por ETT**, en las diez superficies | «ESC 2021» | «**García-Pavía 2021**» en pantalla, informe, PDF y PPT | **ninguna**: «ESC 2021» atribuía a una guía de práctica clínica lo que es un documento de posición. Cambio de ROTULO: ni un corte ni una frase clínica se mueven | E5 + commit 10 | 21/10/2026 |
| La **validación externa** del score | no se decía | el ⓘ declara que **no tiene validación externa** | García-Pavía 2021, folio 1556 | E5 | 21/10/2026 |
| El **SGL** alterado en cardio-oncología | `>= 15 %` de caída relativa → el **15 exacto** votaba | **`> 15 %`** | ESC 2022 (Lyon), folio 4259 | E6 | 21/10/2026 |
| La **dosis de alto riesgo** de antraciclinas | 400 mg/m² | **250 mg/m²** | ídem | E6 | 21/10/2026 |
| El **seguimiento** con antraciclinas | eco cada 3 ciclos | eco **cada 2 ciclos** + a los 3 y 12 meses de terminar; **biomarcadores cada ciclo** | ídem | E6 | 21/10/2026 |
| El nombre de la **calculadora de riesgo basal** | «HFA-ICOS» | «calculadora propia de EcoSmart, **no es el HFA-ICOS**»; sus pesos y cortes no se tocan | **ninguna**: la app no implementa ese marco | E6 | 21/10/2026 |
| La columna «**Acción**» de la Referencia rápida | existía | **sale entera** | **ninguna**: criterio de producto — la pantalla describe, no indica conducta | E6 | 21/10/2026 |
| El **síndrome intersticial difuso** | no miraba las zonas | **dos o más zonas positivas por hemitórax, en CADA uno** | ICM 2026 (Volpicelli) | E7 | 21/10/2026 |
| «**Edema alveolar**» en las líneas B coalescentes | así se rotulaba | «**Líneas B coalescentes**» | ídem: lo que publica es la descripción y el grado de aireación | E7 | 21/10/2026 |
| El **punto pulmón** | no existía | entra como signo, con sus tres ramas de neumotórax | ídem | E7 | 21/10/2026 |
| El **pulso pulmonar** | no existía | **sigue sin existir**, por orden expresa | — | E7 | 21/10/2026 |
| Los rótulos de la **PCP** y la **RVP** | «PCP (Nagueh)» y «RVP (Abbas)» | «**PCP estimada por eco** (Nagueh)» y «**RVP estimada por eco** (Abbas)», y lo mismo en la clasificación pre/postcapilar y en Forrester | **ninguna**: las dos se calculan igual; lo que cambia es que la pantalla declara que son estimaciones | E8 | 21/10/2026 |
| El **índice cardiaco** | tres bandas, con un «límite» de 2,2 a 2,49 | **DOS**: `≤ 2.2` bajo · `2,21–4,0` normal · `> 4,0` elevado. El 2,2 exacto pasa de «límite» a **«bajo»** | rango normal 2,5-4,0 de la ESC/ERS 2022, Tabla 10, folio 28; el «bajo ≤ 2,2» es el corte que la app ya aplicaba (consenso SAC 2024, **que no está en la biblioteca**) | E8 | 21/10/2026 |
| La **RVS** | número + rótulo de banda (800 / 1200 / 1400) y color | **el número solo**: se van el rótulo **y** el color | **ninguna**: esas bandas no están verificadas en la biblioteca. `_rvsBanda` **no se toca** — de ella cuelga la vasoplejia del POP | E8 | 21/10/2026 |
| «**Posiblemente apto — evaluar Heart Team**» en la oclusión de orejuela | así | «**Ostium dentro del rango de los dispositivos (17-32 mm)**» | **ninguna**: criterio de producto — era una conducta y una afirmación de elegibilidad | E9 | 21/10/2026 |

---

## El trabajo «B» — LA REORGANIZACIÓN DE PESTAÑAS (2026-10-21)

**No verificó ninguna fuente nueva y no movió ningún corte**, así que no tiene nada que citar.
Lo que hizo es mover pantallas. Queda registrado acá porque la tabla de «Cambios de evidencia»
tiene que poder leerse de corrido, y porque **una de sus dos tablas sí interesa a quien audita**:
la de **qué se movió**, que es lo que contesta «¿dónde está ahora este dato?».

### Tabla «qué se movió»

| elemento | antes | ahora | comprobado en pantalla |
|---|---|---|---|
| Pericardio y masas (11 campos) | sección de «Otros» | pestaña propia `#tab-pericardio` | Chrome y WebKit, 11/11 con caja |
| Eco pulmonar básico (8 campos) | sección de «Otros» | `#tab-pulmonar` | Chrome, 8/8 en la pestaña |
| Eco pulmonar avanzado | botón de la fila de arriba | botón del **rail**, misma pestaña | los dos motores, **1 sola puerta** |
| ASIA + 6 variantes + RAC | dentro de «Pericardio y masas» | sub-pestaña «Variantes anatómicas» | los dos motores, 8/8 en su panel |
| Test de burbuja | sección suelta de «Otros» | sub-pestaña «Test de burbuja» | los dos motores |
| Fonocardiograma | botón + `#tab-fono` | `docs/para-cardiosalud/fonocardiograma/` | ausente en las 4 superficies |
| Calculadoras | botón de la fila de arriba | **1.ª** sub-pestaña de Referencias | los dos motores, 6 subpestañas |
| CC frecuentes / complejas | **dos** botones | **un** botón «C. Congénitas» + barra | los dos motores, clics reales |
| Columna izquierda | 10 botones | **12**, en el orden pedido | los dos motores, 12/12 visibles |
| Fila de arriba | **10** botones | **6** | los dos motores |

⚠️ **El conteo de la fila de arriba es 10 → 6 y no 9 → 5**, como decía el prompt: **Amiloidosis
también vive ahí y no se mueve**. La corrección del médico lo confirmó. Y `.tabs-lab-wrap` tiene
CSS pero **no existe en el marcado**: el botón del Laboratorio está en `.foot-actions`, al pie.

### Lo único que cambió de palabras: la frase de Balik

| dato | antes | ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| El **volumen del derrame pleural** | «Balik 25 mm, aproximadamente 500 ml» | «**aproximadamente 500 ml, según fórmula de Balik**» | **ninguna nueva**: la fórmula y su rango son los de la ICM 2026 (Volpicelli, enunciado D6_11, hoja 19) que el CORTOS ya dejó verificados, y **no se movió un número** — `_balikVol` sigue siendo mm × 20 con su rango 1-120 | B-E3 | 21/10/2026 |
| El **valor implausible** | «Balik 200 mm — valor fuera de rango, verificar» | «**separación pleural de 200 mm, fuera del rango plausible: no se estima el volumen**» | ídem | B-E3 | 21/10/2026 |
| El **texto del eco pulmonar avanzado** | hoja aparte del PDF | **cuerpo del informe narrativo**, tras pericardio y masas | **ninguna**: criterio de producto. El médico que integraba el módulo no lo veía en el texto que firma | B-E3 | 21/10/2026 |

**Dos decisiones menores, declaradas:**
- **El lado y el tamaño del derrame se CONSERVAN.** La orden escribe la frase como «Derrame
  pleural de aproximadamente N mL (según fórmula de Balik)»; publicada así, el informe firmado
  perdería de qué hemitórax es y de qué tamaño. La oración los mantiene y contiene esa frase.
- **La unidad queda en «ml»** y no en «mL»: la app usa «ml» en sus otras 21 apariciones, y abrir
  una segunda notación en el papel firmado se lee como un cambio de unidad.

### Cambios de evidencia

| dato | antes | ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| — | — | **ninguno** | el trabajo B no verificó ninguna fuente ni movió un corte, un operador o una regla de integración | B-E1 a B-E7 | 21/10/2026 |

---

## La tanda «C» — el TEP (2026-10-21)

### Los dos documentos, con su regla de folio comprobada en el pie impreso

**`escTep2019`** — Konstantinides SV, Meyer G, Becattini C, et al. *Guía ESC 2019 para el
diagnóstico y tratamiento de la embolia pulmonar aguda.* Rev Esp Cardiol. 2020;73(6):497.e1-497.e58.
doi:10.1016/j.recesp.2019.12.030.
Archivo: `13_Tromboembolia_pulmonar/Konstantinides_2019_TEP.pdf`.
**Regla de folio: folio = «497.e» + número de página del PDF**, comprobada en el pie impreso de
las páginas 11, 15, 17 y 20 (`497e11`, `497e15`, `497e17`, `497e20`). No es aritmética: se leyó
el pie de cada una.
⚠️ **ES LA TRADUCCIÓN DE LA SEC, y se declara.** Lo que se cita son **números, operadores y la
estructura de una tabla**, que son inequívocos; **no se cita el wording de ninguna
recomendación**. El original inglés (Eur Heart J 2020;41(4):543-603) **no está en la biblioteca**.

**`aseVd2025`** (entrada ya existente) — ASE 2025 de cámaras derechas, Tabla 1, **folio 145**.
Regla de folio = hoja + 140, ya comprobada en el pie impreso en la tanda VS.

**`escErs2022`** (entrada ya existente) — ESC/ERS 2022 de hipertensión pulmonar. Regla de folio =
hoja − 1, **re-comprobada en el encabezado impreso**: PDF p. 29 → folio **28**.

### Lo verificado, dato por dato

| dato | lo que dice la fuente | dónde, y cómo se leyó |
|---|---|---|
| **TAPSE del score de TEP** | «un cociente de los diámetros del VD/VI **≥ 1,0** y una **TAPSE < 16 mm** son los hallazgos que se asocian más frecuentemente con un pronóstico desfavorable» | ESC 2019, §5.2.1, **folio 497.e17**. ⚠️ **LEÍDO RENDERIZANDO la página a 400 dpi**: la extracción de texto devuelve un hueco donde va el `≥` |
| **TAPSE, segunda aparición** | panel **G**: «TAPSE disminuido medido en modo M (**< 16 mm**)» | ESC 2019, **Figura 3, folio 497.e15**. ⚠️ **LA FIGURA ES UN BITMAP**: sus rótulos no están en el texto extraído. Leída renderizando a 260 dpi |
| **VD/VI** | panel **B**: «VD dilatado con un cociente basal **VD/VI > 1,0** y signo de McConnell» | ídem. ⚠️ **LA GUÍA SE CONTRADICE**: el cuerpo del folio 497.e17 escribe `≥ 1,0` y la figura `> 1,0`. La app aplica el del cuerpo |
| **Signo 60/60** | panel **E**: «coexistencia de un tiempo de aceleración de eyección pulmonar **< 60 ms** y “notch” en mesosístole con gradiente pico sistólico ligeramente elevado (**< 60 mmHg**) en la válvula tricúspide» | ídem, y la prosa del **folio 497.e14** (§4.9) lo define igual |
| **Signo de McConnell** | «contractilidad disminuida de la pared libre del VD, comparada con el vértice “ecocardiográfico” del VD» | ESC 2019, **§4.9, folio 497.e14**, y Figura 3 B |
| **Tabique en D** | panel **C**: «Septo intraventricular aplanado (flecha), plano corto del eje paraesternal» | ESC 2019, **Figura 3, folio 497.e15** |
| **La limitación de McConnell** | «la detección de signos ecocardiográficos de sobrecarga por presión del VD ayuda a distinguir la TEP aguda de la hipocinesia o acinesia de la pared libre del VD debido a infarto del VD, **que puede semejar el signo de McConnell**» | ESC 2019, **§4.9, folio 497.e14** |
| **La ausencia de signos en el inestable** | «en la sospecha de TEP de riesgo alto … la ausencia de signos ecocardiográficos de sobrecarga o disfunción del VD prácticamente excluye la TEP como causa de la inestabilidad hemodinámica» | ESC 2019, **folio 497.e15** |
| **PSAP** | `RVSP, mm Hg`: normal **≤ 34**; leve **≥ 35 a ≤ 49**; moderada ≥ 50 a ≤ 69; severa ≥ 70 | ASE 2025, **Tabla 1, folio 145**. ⚠️ **LEÍDO EN LA IMAGEN**: esa fuente codifica `≥` como `$` y `≤` como `#` en el texto extraído, así que quien la lea sin saberlo **invierte todos los operadores** |
| **Área de la AD** | «**Área de la AD (telesistólica) > 18 cm²**», en la columna C | ESC/ERS 2022, **Tabla 10, folio 28**, leída en la imagen, y **Figura 4, folio 27** («AD > 18 cm²» / «Área auricular derecha agrandada (> 18 cm2); plano de las cuatro cámaras») |

### La Tabla 8 — VERIFICADA EN IMAGEN, folio 497.e20

⚠️ **ES UN BITMAP.** La extracción de texto devuelve las celdas sueltas y en desorden; se
renderizó la página a 320 dpi.

| Riesgo de muerte precoz | Inestabilidad hemodinámica ᵃ | PESI III-V o sPESI ≥ 1 | Disfunción del VD en ETT o angio-TC ᵇ | Troponinas elevadas ᶜ |
|---|---|---|---|---|
| **Alto** | + | (+) ᵈ | + | (+) |
| **Intermedio-alto** | − | + ᵉ | + | + |
| **Intermedio-bajo** | − | + ᵉ | uno positivo o ninguno | |
| **Bajo** | − | − | − | evaluación opcional; si se realiza, es negativa |

- **ᵃ** parada cardíaca, shock obstructivo (PAS < 90 mmHg o necesidad de vasopresores para
  alcanzar PA ≥ 90 mmHg pese a un estado adecuado de llenado, con hipoperfusión sistémica) o
  hipotensión persistente (PAS < 90 mmHg o caída de la PAS ≥ 40 mmHg durante > 15 min, no causada
  por arritmia de nueva aparición, hipovolemia o sepsis).
- **ᵇ** los hallazgos de imagen con relevancia pronóstica están en la **figura 3**.
- **ᶜ** otros biomarcadores: NT-proBNP ≥ 600 ng/l, PUAG-C ≥ 6 ng/ml, copeptina ≥ 24 pmol/l.
- **ᵈ** la inestabilidad hemodinámica combinada con TEP confirmada en angio-TC **y/o** evidencia
  de disfunción del VD en la ETT **es suficiente** para clasificar como riesgo alto: no hacen
  falta el PESI ni las troponinas.
- **ᵉ** puede haber signos de disfunción del VD pese a una clase PESI I-II o un sPESI de 0; hasta
  que se conozcan sus implicaciones, **esos pacientes se clasifican en riesgo INTERMEDIO**.

### Lo que NO está en la fuente y se retiró

| afirmación retirada | dónde estaba | por qué |
|---|---|---|
| «desacoplamiento — mal pronóstico **independiente**» del cociente TAPSE/PSAP | ficha `ref-tep` | **ningún estudio de la biblioteca lo respalda.** El más cercano, Mostafa 2024, no predijo mortalidad |
| el corte **0,32** del cociente aplicado a TEP | `calcTEP`, el informe, la hoja del PDF y la ficha | es el umbral de **bajo riesgo en hipertensión arterial pulmonar** (ESC/ERS 2022, **Tabla 16, folio 41**), no un corte de TEP. **Censada la biblioteca: ningún documento publica un corte del cociente para TEP AGUDO** |
| «especificidad **~94 %**» del signo de McConnell | ficha `ref-tep` | no está publicada en la fuente. Lo que la guía dice es que esos hallazgos tienen **valor predictivo positivo alto** y aparecen en cerca del 12 % y el 20 % de los pacientes no seleccionados (§4.9, folio 497.e14) |

### Lo que se MANTIENE con su fuente, y lo que queda declarado

- **El área de la AD en «> 18 cm²»** se conserva, con la fuente de arriba, y **no suma al conteo**.
  ⚠️ **La ASE 2025 pone el límite normal del área de la AD en «< 19 cm²»** (Tabla 1, folio 145), y
  ése es el que la app usa para **graduar** esa cámara en la pestaña del VD (`adAreaCat`). **Son
  dos documentos y dos preguntas distintas; no se unificaron.** Está declarado en la propia ficha.
- **Los cortes 2 y 4 del conteo no tienen fuente** y llevan el chip **«CRITERIO DE ECOSMART»**:
  ninguna de las fuentes publica un puntaje construido con estos seis criterios, y la nota ᵇ de la
  Tabla 8 remite a la Figura 3 sin decir cuántos hallazgos hacen falta.

### Cambios de evidencia

| dato | antes | ahora | fuente | commit | fecha |
|---|---|---|---|---|---|
| **TAPSE del score de TEP** | `< 17 mm` (`UMBRAL_TAPSE_NORMAL`, ASE 2025) | **`< 16 mm`** (`TEP_TAPSE_BAJO_MAX`) | ESC 2019 de TEP, folio 497.e17 y Figura 3 G, folio 497.e15 | C-E1 | 21/10/2026 |
| **PSAP del score de TEP** | `> 35 mmHg` | **`>= 35 mmHg`** (misma constante, sólo el operador y sólo ahí) | ASE 2025, Tabla 1, folio 145 (normal `<= 34`) | C-E1 | 21/10/2026 |
| **Cociente TAPSE/PSAP en TEP** | corte `> 0,32`, con veredicto «acoplamiento conservado / desacoplamiento» y decidiendo el renglón de riesgo | **número, sin corte y sin veredicto** | ninguna: ningún documento de la biblioteca publica un corte del cociente para TEP agudo. El 0,32 es de la ESC/ERS 2022, Tabla 16, folio 41 (HAP) | C-E1 | 21/10/2026 |
| **Rótulo del campo VD/VI** | «Patológico: ≥0.9» | **«Patológico: ≥1,0»** | ESC 2019 de TEP, folio 497.e17. El corte aplicado ya era 1,0 desde el R7; el rótulo era un resto del corte de tomografía | C-E2 | 21/10/2026 |
| **Clases de riesgo en la pantalla y en la hoja del PDF** | «Riesgo INTERMEDIO-ALTO / INTERMEDIO-BAJO», decididas con el eco solo | **retiradas**; la estratificación va a Evidencia | ESC 2019, Tabla 8, folio 497.e20: clasifica con cuatro indicadores y el eco aporta uno | C-E2 | 21/10/2026 |
| **Ficha de Referencias del TEP** | TAPSE `<17mm`, PSAP `>35`, «mal pronóstico independiente», «especificidad ~94 %» | **cada criterio con su corte y su folio**; las cuatro afirmaciones sin fuente, retiradas | arriba, dato por dato | C-E3 | 21/10/2026 |
| **Estratificación del riesgo** | no existía | **sección nueva del panel de Evidencia**, con cuestionario y las siete ramas de la Tabla 8 | ESC 2019, Tabla 8 y sus notas ᵃ ᵇ ᵈ ᵉ, folio 497.e20 | C-E4 | 21/10/2026 |

---

## El trabajo «B2» — LAS CORRECCIONES DE LA REORGANIZACIÓN (2026-10-22)

**Ninguna fuente nueva, y ningún corte, operador, fórmula ni texto clínico se movió.** Este
trabajo mueve pantallas, unifica dos módulos en uno y cambia un formato. Las dos frases nuevas del
informe se **componen** con las que ya existían: el tamaño del derrame y la nota de la
consolidación, que venían del módulo pulmonar básico, se insertan en las oraciones del avanzado
sin cambiar una palabra de ninguna de las dos.

**La fórmula de Balik no se tocó** (`_balikVol`, ml = mm × 20) y su fuente sigue siendo la del
CORTOS13: Volpicelli y col., *Intensive Care Med* 2026, enunciado **D6_11, hoja 19**, con su
alcance —pacientes críticos en ventilación invasiva—. ⚠️ **Y el globo ⓘ que publica ese alcance
estuvo a punto de perderse**: vivía en el campo `pul_balik` del módulo básico y se iba con él. Lo
destapó TC-502, que cuenta las tarjetas registradas sin botón (once → diez), y se repuso en
`pua_balik`.

### Tabla «qué se movió»

| elemento | dónde estaba | dónde está | comprobado |
|---|---|---|---|
| **Botón «Pericardio y masas»** | columna izquierda, botón propio | **fusionado**: un botón «Pericardio y pulmón», en el lugar de los dos | Chrome y WebKit, 5 anchos × 2 temas |
| **Botón «Eco pulmonar»** | columna izquierda, con `data-mod="pulmonar"` | **retirado**; su pantalla vive apilada bajo el botón nuevo | ídem |
| **Pantalla del eco pulmonar** | `#tab-pulmonar` | **`#tab-pericardio`**, segunda barra apilada | ídem |
| **`#tab-pulmonar`** | panel propio | **no existe**: medido, su id tenía UNA aparición en todo el archivo | grep |
| **Clave `pulmonar` de `EE_MODULES`** | con su casilla en Config | **retirada** (el botón ya no lleva `data-mod`) | TC-144, TC-511 (A2) |
| **Módulo pulmonar «básico»** (8 campos `pul_*`) | sección propia dentro de `#tab-pulmonar` | **unificado** con el avanzado: 6 campos traducidos, 2 conservados con su id | TC-511 (C1, C2, D1) |
| **Tamaño del derrame** `pul_derrame_tam` | módulo básico | **pantalla unificada**, mismo id, dentro de la oración del derrame | TC-511 (C5) |
| **Nota de la consolidación** `pul_consol_nota` | módulo básico | **pantalla unificada**, mismo id, en la misma oración, entre paréntesis | TC-511 (C5) |
| **Globo ⓘ del Balik** | campo `pul_balik` del básico | **campo `pua_balik`** de la pantalla unificada | TC-502, TC-511 (C8) |
| **Texto pulmonar del informe** | dos listas de frases (básico y avanzado) con exclusión mutua | **UN párrafo**, un solo emisor | TC-511 (C4) |
| **Texto pulmonar del EN SUMA** | hasta dos bloques | **UNA línea** | TC-511 (C6) |
| **Palabra «avanzado» de la pantalla pulmonar** | barra, tarjeta de integración, título de la sección del PDF y manual | **retirada**: cero apariciones | TC-511 (C3), dos motores |
| **Sub-pestañas de «Otros»** | dos botones `otr-subbar` + dos paneles excluyentes | **retiradas**: dos barras apiladas, visibles las dos | TC-511 (E1), captura a 360 px |
| **`otrSubTab` / `OTR_SUB_ORDEN` / CSS de la barra** | módulo propio | **retirados**, con sus `window.*` | grep y TC-511 (E1) |
| **Botones de CC** | `tab-btn` dentro de `.cc-subbar` | **`tab-btn tab-special`**, la clase de la fila de arriba (cero cambio de píxel) | TC-511 (F1, F2) |
| **Aviso de la pantalla pulmonar** | «Al integrar este módulo, la sección básica … se omite del informe» | **«Si no se completa nada, no aparece en el informe.»** (la frase del módulo básico, literal) | captura a 390 px |
| **Diapositiva del PPT** | título «Ecografía Pulmonar» | **igual**: nunca dijo «avanzado»; se conserva | fuente y PPT generado |

### Lo medido, y lo que la medición desmintió

- **El Modo Básico:** en HEAD mostraba **11** botones y **no** el eco pulmonar. Con un botón
  único las dos opciones eran incompatibles; se eligió la que no le quita nada a nadie. Ver
  `docs/PENDIENTES.md` → **B2-1**.
- **Los botones de C. Congénitas YA coincidían** con los de la fila de arriba en las siete
  propiedades, en reposo y en activo, en los dos temas y los dos motores. Ver **B2-6**.
- **Las barras de la app**, medidas contra la de Hemodinámica: `background rgb(35,40,64)` ·
  `color rgb(126,200,227)` · 11 px / 700 · uppercase · `letter-spacing 0.88px` ·
  `padding 8px 14px` · borde inferior `1px rgb(42,48,80)`. Las cuatro barras nuevas —dos de
  «Pericardio y pulmón» y dos de «Otros»— dan **exactamente** esos valores.

### Cambios de evidencia

**NINGUNO.** No se movió un corte, un operador, una fórmula ni una frase clínica. Las dos
oraciones que cambian de forma —el párrafo del informe y la línea del EN SUMA— llevan **las mismas
palabras**, unidas con un espacio en vez de un salto de línea; verificado además en el **PDF
generado de verdad**: el texto de las seis plantillas es idéntico carácter por carácter
normalizando el blanco (3037 a 3175 caracteres según la plantilla).

## El trabajo «H» — LA AORTA: las citas por aortopatía, la coartación y el motor de Evidencia (2026-10-21)

### La guía y su regla de folio, RE-COMPROBADA en ONCE hojas

**ESC 2024** sobre el diagnóstico y el tratamiento de la enfermedad arterial periférica y aórtica
(Mazzolai), `06_Aorta/Mazzolai_2024_Aorta.pdf`, **edición española de la SEC** — el original
inglés **no está en la biblioteca** y se declara; lo que se leyó son **números, operadores, clases
y niveles**. Es la misma guía que la tanda «P» ya registró; lo que esta tanda agrega es todo lo que
está debajo.

**REGLA DE FOLIO: folio = hoja del PDF − 1**, comprobada en el **encabezado impreso** de las hojas
**72, 77, 81, 112, 113, 114, 115, 117, 120, 121 y 122** (folios 71, 76, 80, 111, 112, 113, 114,
116, 119, 120 y 121). No se dedujo por aritmética.

⚠️ **EL TÍTULO IMPRESO DE UNA TABLA DE RECOMENDACIONES ES «Recomendaciones - tabla N»**, verificado
en las hojas 81, 115 y 120. ⚠️ **Y ESE DOCUMENTO TIENE TRES SERIES DE TABLAS**: «Recomendaciones -
tabla» **1 a 70**, «Tabla» **1 a 18** y «tabla de evidencia» (su pie de la hoja 81 remite a la
«tabla de evidencia 11»). **Medido sobre el PDF completo: las dos primeras se pisan en 1 a 18.**
La app las cita en **forma corta** («Tabla 62 · folio 114») y eso es inequívoco acá porque las
doce que usa —38, 57, 58, 59, 60, 62, 63, 65, 66, 67, 68, 69— están **por encima de 18**. Quien
cite una de 1 a 18 de este documento tiene que decir de qué serie es.

### La definición de DILATACIÓN, y la guía se contradice consigo misma

⚠️ **LOS DOS TEXTOS ESTÁN IMPRESOS Y LOS DOS SE LEYERON.**

- **Cuerpo, folio 71** (literal): «se puede sospechar de dilatación de la raíz aórtica cuando el
  diámetro aórtico es **> 40 mm en hombres adultos y > 36 mm en mujeres** […] o con un diámetro
  indexado/ASC (iDA) > 22 mm/m²». O sea **ESTRICTO**.
- **Figura 24, folio 76**: su primera banda es **«40-44 mm»** y su nota `a` dice **«36-44 mm en
  mujeres»**. O sea **INCLUSIVO** en los dos sexos.

**La app aplica el INCLUSIVO (`>= 40` y `>= 36`)**, con tres razones medidas y escritas al lado de
la constante: la Figura 24 es el algoritmo que la sección reproduce; el cuadro descriptivo de la
app ya trata **40,0 mm exactos como dilatado** desde el VS5, así que el estricto haría que el panel
contradijera a la pantalla en ese valor exacto; y es el lado que **no deja de avisar**.

⚠️ **LA NOTA `b` DE LA FIGURA 24 ES UNA TERCERA LISTA DE FACTORES DE RIESGO, Y TIENE SEIS**: «edad
< 50 años; altura < 1,69 m; longitud ascendente > 11 cm; hipertensión incontrolada; y, para la VAB:
coartación; historia familiar de eventos aórticos agudos». La **Tabla 68** publica nueve y la
**Tabla 38** ocho. Es el mismo desacuerdo interno que la tanda «P» ya registró; cada superficie
publica la lista de SU tabla.

### Lo verificado, tabla por tabla

#### Recomendaciones - tabla 62 · folio 114 · hoja 115 — síndrome de MARFAN
Cirugía de la enfermedad de la raíz aórtica con el diámetro máximo de los senos **≥ 50 mm**:
**Clase I · Nivel B**. Con **≥ 45 mm** y factores de riesgo: **Clase IIa · Nivel C**.

#### Recomendaciones - tabla 63 · folio 114 · hoja 115 — MARFAN y EMBARAZO
Cirugía profiláctica de la raíz aórtica en la mujer que desea quedar embarazada con un diámetro de
**40 a 45 mm**: **Clase IIb · Nivel C**. **Es una recomendación POR DEBAJO de 45 mm**, y es la que
el arranque del motor en 45 escondía.

#### Recomendaciones - tabla 60 · folio 113 · hoja 114 — seguimiento del MARFAN
Tres filas, las tres **Clase I · Nivel C**: ETT al menos anual con la raíz por debajo de 45 mm y
sin factores —y al menos cada 6 meses si los hay—, y cada 6 a 12 meses con la raíz de 45 mm o más
sin factores; imagen de toda la vasculatura periférica y de la aorta toracoabdominal en la primera
evaluación y después cada 3 a 5 años si está estable; y, tras el reemplazo de la raíz, seguimiento
de la aorta torácica al menos cada 3 años.

#### Recomendaciones - tabla 66 · folio 116 · hoja 117 — LOEYS-DIETZ
**DOS filas, y las dos lecturas del pedido son ciertas en filas distintas:**
- reemplazo de la raíz con el diámetro **por encima de 45 mm** → **Clase IIa · Nivel C**;
- **adaptar el umbral al gen** subyacente con las características de riesgo alto (variantes
  patogénicas específicas, mujer con variante del *TGFBR2* y tamaño corporal pequeño, rasgos
  extraaórticos graves, historia familiar de disección, crecimiento ≥ 3 mm/año) → el umbral baja a
  **40 mm o más**, **Clase IIb · Nivel C**.

⚠️ **LO QUE LA APP DECÍA —«Clase I desde 45 mm»— NO ESTÁ EN ESA TABLA**, ni la clase ni el
operador: 45 mm exactos **no** cruzan la fila de arriba.

#### Recomendaciones - tabla 65 · folio 116 · hoja 117 — seguimiento del LOEYS-DIETZ
ETT basal y después cada 6 a 12 meses según diámetro y crecimiento, con imagen más frecuente si la
raíz o la ascendente pasan de 42 mm y el crecimiento es ≥ 3 mm/año; e imagen arterial de la cabeza
a la pelvis en la fase inicial y después cada 1 a 3 años. **Clase I · Nivel C** las dos.

#### Recomendaciones - tabla 67 · folio 116 · hoja 117 — ACTA2 y otras hereditarias
Cirugía profiláctica de la raíz con **≥ 45 mm**, **o con un diámetro MENOR** si hay otros factores
de riesgo (historia familiar de disección sin dilatación, con dilatación mínima o a edad joven, o
crecimiento ≥ 3 mm/año): **Clase IIa · Nivel C**. Más monitorización anual por ETT y seguimiento
por imagen cada 3 a 5 años, **Clase I · Nivel C**. **La fila de arriba también vive por debajo de
45 mm.**

#### Recomendaciones - tabla 57 y tabla 58 · folio 111 · hoja 112 — síndrome de TURNER
La **57** manda medir la dilatación y el riesgo de disección **por el índice** —índice de dimensión
aórtica, índice de altura aórtica o puntuación Z— **y no por el diámetro absoluto**, porque la
talla menor hace que un diámetro absoluto normal pueda ser patológico (**I · C**). La **58** da la
cirugía electiva del aneurisma de la raíz o de la ascendente desde los 15 años con **iDA > 23
mm/m²**, **iAA > 23 mm/m** o **Z > 3,5** y factores de riesgo asociados de disección o embarazo
planificado (**IIa · C**).

#### Figura 40 · folio 111 · hoja 112 — intervalos de Turner
Por riesgo estimado de disección: iDA < 20 mm/m² cada 5 a 10 años; 20 a < 23 cada 3 a 5 años; 23 a
25 anual; > 25 cada 2 a 3 años. Con coartación, válvula bicúspide, hipertensión no controlada o
crecimiento ≥ 3 mm/año los intervalos **se acortan**.

#### Recomendaciones - tabla 59 y apartado 10.1.2.4 · folio 112 · hoja 113 — EHLERS-DANLOS VASCULAR
Seguimiento vascular regular de la aorta y de las arterias periféricas (**I · C**) y tratamiento
con **celiprolol** (**IIa · B**).
⚠️ **LA GUÍA NO PUBLICA NINGÚN DIÁMETRO AL QUE INTERVENIR EN ESTA ENFERMEDAD**: las decisiones se
toman caso a caso y los procedimientos quedan limitados a las situaciones de riesgo vital. Por eso
esa opción de la app tiene su propia clave (`sin_umbral`) y **no hereda** el 55/50 de la aorta no
sindrómica.

#### Recomendaciones - tabla 38 · folio 80 · hoja 81 — aorta NO sindrómica
Ya transcrita en la tanda «P» de este mismo archivo, fila por fila. Lo que esta tanda agrega es que
**las cuatro filas que la app publica llevan su clase Y SU NIVEL**: I · B el ≥ 55 mm; IIa · B el
tubular > 52 mm con riesgo bajo; IIa · B el ≥ 45 mm (o ≥ 50 en los demás casos) con cirugía
valvular aórtica; y **IIb · B** —no IIa— el ≥ 50 mm con uno de los ocho factores.

#### Figura 44 · folio 120 · hoja 121 — COARTACIÓN significativa
Su lista de «Sospecha de (re)coartación: **cualquiera de los siguientes**» incluye, literal:
**«Gradiente medio > 20 mmHg a través de la región de CoA en la ecografía Doppler»** —ESTRICTO—,
gradiente no invasivo de presión brazo derecho-pierna > 20 mmHg, estrechamiento > 50 % en cualquier
modalidad de imagen, flujo diastólico abdominal anterógrado, flujo diastólico retrógrado en la
aorta torácica descendente y flujo colateral > 30 % en RMC con contraste de fase.
⚠️ **EL GRADIENTE MÁXIMO NO ESTÁ EN ESA LISTA.** Los «Gradiente pico > 35 mmHg» y «> 20 mmHg» que
aparecen en la misma página son rótulos de los paneles de trazado Doppler de la figura, no sus
criterios.
**La INDICACIÓN sale del cateterismo**: «gradiente invasivo **pico a pico** ≥ 20 mmHg», folio 120,
y las tres filas de intervención del folio 121.

#### Recomendaciones - tabla 69 · folio 121 · hoja 122 — intervención de la coartación
La app la cita en su texto de indicación. La fila de **Clase IIb** que sólo publica la **ESC 2020
de cardiopatías congénitas del adulto** (folio e42) **conserva esa cita**.

#### Recomendaciones - tabla 68 · folio 119 · hoja 120 — VÁLVULA AÓRTICA BICÚSPIDE
La tanda «P» ya la transcribió. Lo que esta tanda usa: el **intervalo de imagen** —al año y, si
está estable, cada 2 a 3 años— y el **reemplazo de la aorta en el mismo acto** (**IIa · C**; la
ESC/EACTS 2025 de valvulopatías lo publica en su folio 4660). **Verificado en el folio 119** que la
coartación se asocia a válvula aórtica bicúspide en el **50 al 85 %** de los casos.
⚠️ **«VIGILANCIA ESTRECHA» Y «HEART TEAM» NO ESTÁN EN NINGUNA FUENTE**, censado: se retiran de
toda la app.

### Cambios de evidencia

| qué | antes | ahora | fuente |
|---|---|---|---|
| cita de los umbrales de Turner | Tabla 62 | **Tabla 58** | folio 111 |
| cita de los umbrales de Loeys-Dietz | Tabla 62 | **Tabla 66** | folio 116 |
| cita de la aorta no sindrómica | Tabla 62 | **Tabla 38** | folio 80 |
| guía citada en el EN SUMA | **ESC 2020** | ESC 2024 con su tabla y su folio | — |
| Loeys-Dietz con 46 mm | Clase I | **Clase IIa · Nivel C** | Tabla 66 |
| Loeys-Dietz con 41 mm y riesgo alto | sin indicación | **Clase IIb · Nivel C** | Tabla 66 |
| no sindrómica, 50 mm con factores | Clase IIa | **Clase IIb · Nivel B** | Tabla 38 |
| nivel de evidencia del 55 mm | sin nivel | **Nivel B** | Tabla 38 |
| coartación: criterio de sospecha | gradiente **máximo** | gradiente **MEDIO > 20 mmHg** | Figura 44, folio 120 |
| VAB: intervalo de imagen | «control anual» | al año y, si está estable, **cada 2-3 años**, en Evidencia | Tabla 68, folio 119 |
| VAB: «vigilancia estrecha» y «Heart Team» | en pantalla, informe y PDF | **retirados de toda la app** | sin fuente |
| VAB: «mismo acto» | en el informe | **sólo en Evidencia**, IIa · C | Tabla 68 · ESC/EACTS 2025 folio 4660 |
| coartación y VAB: el 50-85 % | en el informe y el EN SUMA | **sólo en Evidencia** | folio 119 |
| Ehlers-Danlos vascular | no existía como opción | opción propia **sin umbral** | Tabla 59 y 10.1.2.4, folio 112 |
| arranque del motor de Evidencia de aorta | 45 mm | **40 mm, 36 en la mujer** | folio 71 y Figura 24, folio 76 |

**Nada de lo anterior se escribió de memoria**: las trece tablas y las tres figuras se leyeron en el
PDF original, con el folio comprobado en el encabezado impreso.

---

## El trabajo «D» — el FORAMEN OVAL PERMEABLE (2026-10-22)

### Las tres reglas de folio, comprobadas en el pie o el encabezado IMPRESO

| Documento | Regla | Comprobada en |
|---|---|---|
| Silvestry FE y cols., **ASE/SCAI 2015** — CIA y FOP. *J Am Soc Echocardiogr* 2015;**28**:910-958. `21_Otros_hallazgos/Silvestry_2015_ASE_CIA_FOP.pdf` | folio = **hoja + 909** | hojas 7 (916), 8 (917), 22 (931) y 23 (932) |
| Pristipino C y cols., **posición europea 2019** sobre el manejo intervencionista del FOP. *EuroIntervention* 2019;**14**:1389-1402, doi 10.4244/EIJ-D-18-00622. `21_Otros_hallazgos/Pristipino_2019_EuroIntervention_FOP.pdf` | folio = **hoja + 1388** | encabezado de la hoja 8 (1396) |
| Kleindorfer DO y cols., **AHA/ASA 2021** — prevención del ACV. *Stroke* 2021;**52**:e364-e467, doi 10.1161/STR.0000000000000375. `21_Otros_hallazgos/kleindorfer-et-al-2021-…pdf` | folio = **e(hoja + 363)** | hojas 48 (e411), 49 (e412) y 50 (e413) |

⚠️ **EL ARTÍCULO DE PRISTIPINO SE CO-PUBLICÓ CON PAGINACIÓN DISTINTA.** La entrada `fop2019` del
registro del panel citaba la edición de *Eur Heart J* 2019;40:3182, y los folios que esta zona usa
—1395, 1396 y 1399— son los de *EuroIntervention*, que es el PDF de la biblioteca. Citar una
revista al lado del folio de la otra manda al lector a otra página. **Corregido en el D-E4.**
⚠️ **SU MATERIAL SUPLEMENTARIO NO LLEVA FOLIO DE REVISTA:** la paginación impresa termina en 1402.
Lo que sale de ahí se cita por **hoja del PDF**, no por folio.

### Lo verificado, dato por dato

| Dato | Texto leído | Dónde |
|---|---|---|
| **Aneurisma del septum (ASIA)** | «ASA is defined as excursion of the septal tissue (typically the fossa ovalis) of **greater than 10 mm** from the plane of the atrial septum into the RA or LA **or a combined total excursion right and left of 15 mm**» | Silvestry, **folio 916** (hoja 7) |
| ASIA, segunda redacción | «an excursion **of** 10 mm … **or** a combined excursion right and left **of** 15 mm» — **sin** «greater than» en ninguno de los dos | Silvestry, **folio 938** (hoja 29) |
| Prevalencia del ASIA | 2 %–3 % | Silvestry, folio 916 |
| Prevalencia del FOP | «Up to **20%–25%** of the normal population has a PFO present in adulthood» | Silvestry, **folio 912** (hoja 3) |
| **Latidos del pasaje** | «The appearance of microbubbles in the LA **within 3–6 cardiac beats** after opacification of the RA is considered positive for the presence of an intracardiac shunt such as a PFO» | Silvestry, **folio 931** (hoja 22) |
| Latidos, segunda redacción | «If the bubbles cross **within the first three cardiac cycles**, an intracardiac shunt is present. Subsequent cardiac cycles … consistent with intrapulmonary shunting» | Silvestry, **folio 933** (hoja 24), pie de la Figura 29 |
| Latidos, tercera redacción | «The appearance of microbubbles in the LA **after 3–6 beats** indicates **intrapulmonary** shunting» | Silvestry, **folio 935** (hoja 26), Key Points |
| **Cantidad de burbujas** | «**<20 bubbles** mild/moderate · **>20 bubbles** severe» | Pristipino, **Supplementary Table 1** (hoja 48; sin folio) |
| Escala por Doppler transcraneal | «3-10 HITS: mild/moderate · >10 HITS / shower/curtain: severe» — **otra** escala, otro método | Pristipino, ídem |
| **RESPECT, shunt grande** | «larger shunt size (**>20 microbubbles**)» | Kleindorfer, **folio e413** (hoja 50) |
| **RESPECT, shunt sustancial** | «presence of substantial shunting (defined as **more than 10 microbubbles** of right-to-left shunt)» | Pristipino, **apéndice suplementario 4** (hoja 35; sin folio) |
| Rasgos de alto riesgo | «In the evidence, **each study defines high-risk anatomic features in a different way**» | Kleindorfer, **folio e411**, nota al pie |
| **Cierre — COR 1 · LOE C-EO** | decisión conjunta entre el paciente, un cardiólogo y un neurólogo, pesando la probabilidad de un papel causal del foramen | Kleindorfer, **folio e411**, apartado 5.4.5 |
| **Cierre — COR 2a · LOE B-R** | 18 a 60 años, ACV no lacunar de causa indeterminada **tras una evaluación exhaustiva**, con rasgos anatómicos de alto riesgo | ídem |
| **Cierre — COR 2b · LOE C-LD** | sin rasgos de alto riesgo, el beneficio **no está bien establecido** | ídem |
| **Cierre — COR 2b · LOE C-LD** | frente a warfarina, beneficio **desconocido** | ídem |
| Mayores de 60 | «this procedure should **rarely** be performed in older patients and only in very unusual clinical circumstances» | Kleindorfer, **folio e412** |
| **Posición europea** | «perform percutaneous closure of a PFO in carefully selected patients aged **from 18 to 65 years** with a confirmed cryptogenic stroke, TIA, or systemic embolism and an estimated high probability of a causal role of the PFO» — **«Strong statement for the intervention»** | Pristipino, **Tabla 5, folio 1396** (hoja 8) |
| Fuera de esa franja | «PFO closure can **also be considered** in patients >65 or <18 years of age … case-by-case» | ídem |
| ACV lacunar | «Lacunar syndrome, with normal CT/MRI or subcortical stroke measuring **<1.5 cm**» | Kleindorfer, **folio e371** (hoja 8) |
| ESUS | «A stroke that appears nonlacunar on neuroimaging without an obvious source after a **minimum standard evaluation** (including arterial imaging, echocardiography, extended rhythm monitoring, and key laboratory studies…)» | Kleindorfer, **folio e372** (hoja 9) |
| Equivalencia | «the requirement that the stroke be cryptogenic is equivalent to nonlacunar stroke of undetermined source, or **ESUS**» | Kleindorfer, **folio e412** |
| Recurrencia | «in a meta-analysis of observational trials the recurrence rate was **5% per year**» | Pristipino, **folio 1399** (hoja 11) |
| Trombofilia | «**Routine laboratory tests for prothrombotic states (thrombophilia testing) are not warranted to indicate permanent OAC**» — **Strong · C** | Pristipino, **Tabla 4, folio 1395** (hoja 7) |
| Anticoagulación y cierre | «Patients on temporary OAC, on OAC for pulmonary embolism or those considered at high risk of recurrences despite OAC **may undergo PFO assessment for possible closure**» — **Conditional · C** | ídem |
| Vínculo causal alto | aneurisma del septum, hipermovilidad del septum, **shunt moderado/severo**, embolia pulmonar o trombosis venosa simultáneas; y los trastornos de la coagulación entre los de **alto riesgo de recurrencia** | Pristipino, **Figura 4, folio 1399** |

### Las tres contradicciones, declaradas

1. **EL OPERADOR DEL ASIA.** El folio 916 escribe el corte de un lado como «greater than 10 mm»
   —estricto— y el de la excursión total «of 15 mm», **sin operador**; el folio 938 reescribe los
   **dos** sin «greater than». La app aplica **`>=` en los dos**, que es lo que ya aplicaba antes
   del D y el lado que no deja de avisar. **No se movió ningún operador.**
2. **LOS LATIDOS.** Las **tres** redacciones de Silvestry no coinciden en el borde. La app
   consigna el **número** de latidos, de 3 a 6, que es el rango del folio 931, y **no publica la
   interpretación**. La banda indeterminada de 4 a 5 latidos de la ficha de Referencias recoge
   justamente la zona donde los tres textos se pisan.
3. **EL SHUNT GRANDE DEL RESPECT.** Kleindorfer (folio e413) le atribuye **>20 microburbujas** y
   Pristipino, describiendo el **mismo** ensayo, **más de 10**. Por eso la app **pregunta** si el
   shunt es grande en vez de deducirlo de su escala: con dos definiciones del mismo corte,
   derivarlo sería elegir una y no decirlo.

### Lo que NO tiene fuente, y se declara

- El corte de **5 burbujas** que separa el pasaje leve del moderado **no está publicado** en
  ninguna de las tres: Pristipino sólo separa en 20 («<20 mild/moderate»). Chip
  «CRITERIO DE ECOSMART» en las **dos** fichas que lo citan.
- **«Sin indicación de cierre en prevención primaria»** y **«la conducta antitrombótica la define
  hematología»**: censadas las tres guías, ninguna tiene una fila sobre prevención **primaria**
  —las dos de cierre tratan sólo la secundaria— ni dice que la conducta la defina hematología.
  Van al panel de Evidencia con el chip de criterio propio.
- **«Alto riesgo trombofílico»** no se escribe como si lo dijera una guía: lo que las fuentes
  dicen de la trombofilia son las dos líneas de la Tabla 4 y la Figura 4 del folio 1399.

### Cambios de evidencia

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| Aneurisma del septum, corte | 10 mm para **cualquier** excursión | 10 mm hacia **un lado**; **15 mm** con «ambos lados» | Silvestry 2015, folio 916 | D-E1 | 22/10/2026 |
| Latidos del pasaje | no se consignaban | selector de **3 a 6**, con 3 por defecto | Silvestry 2015, folio 931 | D-E1 | 22/10/2026 |
| Conclusión, informe y EN SUMA del FOP | con conducta y con «ESC» | **descriptivos**, sin conducta ni guía | decisión de Maicol | D-E2 | 22/10/2026 |
| ACV criptogénico | en el informe y en el EN SUMA | **sólo** en el PDF, como «Motivo del estudio» | decisión de Maicol | D-E2 | 22/10/2026 |
| PDF del FOP | sección en la hoja «Estudio avanzado» | **tabla de características** en el cuerpo | decisión de Maicol | D-E2 | 22/10/2026 |
| Cierre del FOP, atribución | «Clase IIa (**ESC**)» | **AHA/ASA 2021** (COR 1, 2a, 2b) y posición europea (declaración fuerte, GRADE) | Kleindorfer folio e411; Pristipino folio 1396 | D-E3 y D-E4 | 22/10/2026 |
| Tabla de tiempos del test de burbuja | sin fuente | folios **931, 933 y 935**, con la contradicción declarada. **Ningún corte se movió** | Silvestry 2015 | D-E3 | 22/10/2026 |
| `fop2019` del registro | *Eur Heart J* 2019;40:3182 | *EuroIntervention* 2019;**14**:1389-1402, que es el PDF del que salen los folios | — | D-E4 | 22/10/2026 |

---

## El trabajo «D2» — las cuatro correcciones del 21/10/2026

Esta tanda **no verificó ninguna fuente nueva**: lo único que leyó en el original es el corte del
aneurisma del septum, para decidir su **operador**. Todo lo demás es maquetación, compuertas y
texto, y queda abajo la tabla de «Cambios de evidencia».

### El corte del aneurisma del septum, leído literal y verificado dos veces

**Silvestry FE y col., «Guidelines for the Echocardiographic Assessment of Atrial Septal Defect
and Patent Foramen Ovale», ASE/SCAI, J Am Soc Echocardiogr 2015;28(8):910-958.**
Archivo: `21_Otros_hallazgos/Silvestry_2015_ASE_CIA_FOP.pdf`.
**Regla de folio = hoja + 909**, re-comprobada en el pie impreso de las hojas 7, 8 y 9 (folios
916, 917 y 918).

**Folio 916 (hoja 7), apartado «Atrial Septal Aneurysm», literal:**

> *«ASA is defined as excursion of the septal tissue (typically the fossa ovalis) of **greater
> than 10 mm** from the plane of the atrial septum into the RA or LA or a combined total
> excursion right and left **of 15 mm** (Figure 10).»*

**Folio 938 (hoja 29), el MISMO criterio reescrito, literal:**

> *«An ASA is defined as an excursion **of 10 mm** from the plane of the atrial septum into the RA
> or LA or a combined excursion right and left **of 15 mm**.»*

**QUÉ SOSTIENE LA FUENTE Y QUÉ NO.** Para **un solo lado** el folio 916 escribe el operador con
todas las letras —«greater than»— así que el estricto es de la guía. Para la **excursión total**
**no escribe operador** en ninguno de los dos folios, y el 938 además le saca el «greater than» al
de un lado. **Las dos redacciones están impresas y las dos quedan acá.**

**LO QUE LA APP APLICA DESDE EL D2-E1: `>` estricto en los dos.** El de un lado es la letra del
folio 916; el del total es la lectura **conservadora** de una fuente que calla —entre afirmar un
aneurisma en el valor exacto y no afirmarlo, se elige no afirmarlo—. Decisión de Maicol con los
dos textos delante. **Esto cierra `D-4` de `docs/PENDIENTES.md`**, que quedó abierta en la tanda D
pidiendo exactamente esto: «decidir el operador con la fuente delante».

**Medido por sus tripletes, con teclas reales:** hacia un lado, 9 y **10** no cumplen y 11 sí;
con «ambos lados», 14 y **15** no cumplen y 16 sí.

### El lado es condición de la regla, y por eso sin él no hay veredicto

El corte **depende** del lado —10 mm hacia uno, 15 mm en total—, así que sin consignarlo no hay
umbral contra el cual comparar. La app **no elige un umbral por omisión**: muestra los milímetros
y dice que falta el lado. Hasta esta tanda aplicaba el de 10 mm, o sea el **más bajo**, en nombre
del médico.

### Lo que esta tanda NO verificó, y se declara

- El **número de latidos** (3 a 6) sigue siendo el del **folio 931**, verificado en la tanda D, y
  **no se movió ningún valor**: lo que cambia es que el selector nace **sin consignar** en vez de
  en 3.
- La **Evidencia de la válvula aórtica bicúspide** no movió ni un corte ni una cita: lo que cambió
  es **cuándo aparece la sección**, que es una compuerta y no un criterio.

### Cambios de evidencia

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| Operador del corte del aneurisma del septum | `>=` en los dos cortes | **`>` estricto** en los dos: 10 y 15 mm NO cumplen, 11 y 16 sí | Silvestry 2015, folio 916 («greater than 10 mm»); para el total, lectura conservadora de una fuente que calla el operador | D2-E1 | 21/10/2026 |
| Aneurisma del septum SIN lado consignado | se aplicaba el corte de 10 mm | **no se publica veredicto**: la regla no se puede aplicar | la propia regla, que hace depender el corte del lado | D2-E1 | 21/10/2026 |
| Aneurisma del septum en «No» | la excursión seguía alimentando las frases | la excursión se **conserva como dato** y no se usa | regla de producto: un campo no afirma lo que otro niega | D2-E1 | 21/10/2026 |
| Frase de la excursión | cinco copias del lado, y «(excursión de 16 mm de excursión total)» | **un solo dueño** (`asiaExcFrase`) en las **siete** superficies | — | D2-E1 | 21/10/2026 |
| Selector de latidos | nacía en **3** (valor de fábrica) | nace **sin consignar**; el informe calla el número hasta que se elija | decisión de Maicol; cierra `D-6` | D2-E2 | 21/10/2026 |
| Evidencia de la VAB — aorta ascendente | se abría **sólo** por el diámetro | exige **además** que la válvula sea bicúspide | el asunto de la sección; mismo predicado que su sección hermana | D2-E3 | 21/10/2026 |

---

## El trabajo D3 (2026-10-21) — ninguna fuente nueva, y por qué

Esta corrección **no verifica ni mueve ningún dato de guía**. Lo que cambió es **por dónde se puede
cargar** la excursión del aneurisma del septum: hasta hoy su único campo (`fop_asa_mm`) vivía en el
módulo FOP de Congénitas, y la pestaña «Otros» —donde están la casilla del ASIA y el selector «Se
abomba hacia»— no tenía ninguno, así que trabajando sólo desde ahí el generador de la frase se
quedaba sin dato y las seis superficies se callaban.

**Lo que NO se tocó, medido:**

- los dos cortes del D2-E1 (`ASIA_EXC_UN_LADO_MIN = 10`, `ASIA_EXC_TOTAL_MIN = 15`) ni su operador
  estricto;
- la regla de que el corte depende del lado, ni la de que sin lado no hay veredicto;
- el texto de la frase, que sigue saliendo de `asiaExcFrase`, su dueño único desde el D2-E1;
- ninguna cita, ningún folio y ninguna atribución.

**La comprobación:** las **catorce** escenas con la excursión ya cargada en `fop_asa_mm` —seis
valores por lado, con y sin el FOP integrado, más el ASIA en «No» por sus dos gestos— salen
**idénticas** al árbol del D2 en el informe, el EN SUMA, la conclusión y la celda del PDF. Y el A/B
de control contra ese árbol, con el formulario vacío y con un escenario ajeno, da **cero
diferencias** en las seis plantillas del PDF generadas de verdad, el PPT, el PDF de auditoría, el
Laboratorio y las 440 columnas del Excel.

### Cambios de evidencia

**Ninguno.** La tabla del trabajo D2, arriba, sigue describiendo el estado vigente de esta zona.

---

## La tanda AJ1 — los siete ajustes del 22/10/2026

Lo verificado acá se **vio en el PDF original** de la biblioteca (`~/Desktop/EcoSmart_Biblioteca_Fuentes`,
sólo lectura), con su tabla o figura, su **folio impreso** y su hoja. Lo que no se pudo ver no se
cita.

### Las reglas de folio, comprobadas en el pie o el encabezado impreso

| Documento | Regla | Comprobada en |
|---|---|---|
| ASE 2025 de corazón derecho (Mukherjee) | folio = hoja **+ 140** | hojas 5 → 145, 9 → 149, 19 → 159 |
| ESC 2024 de aorta (Mazzolai) | folio = hoja **− 1** | hojas 72 → 71, 77 → 76, 122 → 121 |
| ESC/EACTS 2025 de valvulopatías | folio = hoja **+ 4634** | hojas 38 → 4672, 41 → 4675 |
| EACVI 2013 (recomendaciones de regurgitación) | folio = hoja **+ 610** | hoja 11 → 621 |
| EAE/ASE 2009 de estenosis | folio = **hoja** | hoja 10 → 10 |

### ASE 2025 del corazón derecho — LA VERSIÓN DE MAYO

Mukherjee M, Rudski LG y col., *J Am Soc Echocardiogr* 2025;38(3):141-186.
DOI `10.1016/j.echo.2025.01.006`.

⚠️ **HAY DOS PDF DEL MISMO ARTÍCULO.** El de **febrero** (creación 2025-02-28), con erratas,
archivado en `Archivo_EcoSmart/Retirados`, y el de **MAYO** (creación 2025-05-07), que es el de la
biblioteca —el mismo `md5` en `03_VD_y_corazon_derecho` y en `16- HTP`—. **La app lee el de mayo.**

⚠️ **ESA FUENTE CODIFICA `≥` COMO `$` Y `≤` COMO `#`** en el texto extraído: quien la lea sin
saberlo **invierte todos los operadores**. La Tabla 1 se leyó **renderizando la hoja 5 a 300 ppp**
en las dos versiones y comparando el diff completo, que da **ONCE** diferencias.

**Verificado, Tabla 1 (folio 145, hoja 5):**

| Fila | Febrero | **Mayo** | Qué cambia en la app |
|---|---|---|---|
| TAPSE, banda leve | `≤1.7 to ≥1.3` | `≤1.7 to >1.3` | **1,3 cm pasa a MODERADA**; desaparece el solape |
| Onda S′, banda leve | `≤9.5 to ≥7.2` | `≤9.5 to >7.2` | **7,2 cm/s pasa a MODERADA**; desaparece el solape |
| FEVD 3D, banda leve | `≤45 to <39` | `≤45 to >39` | **nada**: el 39 exacto ya caía en moderada. Se corrigió la cita del rótulo |
| RAV index (area-length) | `>39 to ≤44` | `>38 to ≤44` | **nada**: la app no tiene volumen de la AD. El hueco de 38-39 queda cerrado |
| RV E/A ratio, normal | `≥0.8 to <2.0` | `≥0.8 to ≤2.1` | **nada**: función diastólica del VD, no implementada |
| Deceleration time, severa | `≤57` | `<57` | **nada**: ídem |

Y **dos de rótulo**: los índices de área telesistólica y telediastólica del VD pasan de `cm2` a
`cm2/m2` en el encabezado de su fila, que es la unidad que siempre tuvieron.

⚠️ **EL DIÁMETRO DE LA ARTERIA PULMONAR Y EL TIEMPO DE ACELERACIÓN DEL TSVD NO SE TOCARON**: esta
app **no los gradúa** —el primero tiene una banda de plausibilidad y el segundo es un corte
binario de la probabilidad de HTP, que esta orden congela—. Reportados sin cambio.

**Verificado, strain de pared libre del VD:** Tabla 1 (**folio 145**) y texto del **folio 159** —
normal cuando es **más negativo que −20 %**, **UN SOLO CORTE PARA LOS DOS SEXOS**: ni la tabla ni
el texto abren columnas de varón y de mujer. Ficha `FUN-VD-007`.

### ESC 2024 de enfermedad arterial periférica y aórtica (Mazzolai)

Traducción de la Sociedad Española de Cardiología. DOI `10.1093/eurheartj/ehae179`, leído en el
**pie de la hoja 2** del propio PDF.

**Verificado, apartado 9.2.1.1 (folio 71, hoja 72):** la aorta se considera dilatada por encima de
**40 mm en el varón** y **36 mm en la mujer**, o con un **diámetro indexado por superficie corporal
—índice de dimensión aórtica (iDA)— mayor de 22 mm/m²**. Ficha `AOR-004`.

⚠️ **EL DOCUMENTO ESCRIBE EL CORTE DE DOS MANERAS Y LAS DOS ESTÁN IMPRESAS.** El apartado 9.2.1.1
usa `>` estricto; la **Figura 24 (folio 76, hoja 77)** bracketea su primera banda como
**«40-44 mm»**, o sea inclusivo. **La app aplica el inclusivo** —la decisión del trabajo H, que no
se movió— y el globo ⓘ de la aorta lo declara con las dos lecturas. La figura **no bracketea el
iDA**, así que ese corte queda con el `>` estricto del texto.

**Verificado, Tabla 69 (folio 121, hoja 122):** en la coartación nativa o reparada, seguimiento de
por vida con imagen aórtica periódica por **tomografía o resonancia cada 3 a 5 años**, ajustada al
estado clínico y a los hallazgos de imagen previos. **Clase I · Nivel B.**

### ESC/EACTS 2025 de valvulopatías — el corte alternativo de la IM secundaria

**Verificado, Figura 10 (folio 4672, hoja 38) y apartado 9.2.2 (folio 4675, hoja 41):** en la
insuficiencia mitral **secundaria**, un **ORE ≥ 30 mm²** —aplicable cuando el orificio es
elíptico— y un **volumen regurgitante ≥ 45 ml** —aplicable con bajo flujo— identifican una
regurgitación grave.

⚠️ **ES UN CORTE DE OTRA GUÍA Y LA APP NO GRADÚA CON ÉL.** Los cortes que gradúan siguen siendo
los de la **ACC/AHA 2020** que la app ya aplicaba; lo que entra es una frase de **pantalla** que
dice si ESTE paciente los alcanza, **nombrando la condición** que la guía pone en cada uno.

### El flujo reverso de la aorta descendente — DOS fuentes

**Verificado, EACVI 2013 (Lancellotti P y col., recomendaciones para la evaluación de la
regurgitación valvular nativa), Tabla 4, folio 621 (hoja 11):** el flujo reverso **holodiastólico
prominente** en la aorta descendente, con una **velocidad telediastólica elevada**, es un signo de
insuficiencia aórtica grave.

⚠️ **ESE PDF CODIFICA `>` COMO `.` Y `<` COMO `,`** en el texto extraído. Leído renderizando.

⚠️ **EL CORTE DE 15 cm DEL VTI NO ESTÁ EN NINGUNA GUÍA DE LA BIBLIOTECA.** Sale de la **Tabla 20-5
del libro *Ecocardiografía avanzada* (Moya Mur, capítulo 20)**: leve = ausente o reverso
protodiastólico breve; moderada = holodiastólico con **VTI < 15 cm**; grave = holodiastólico con
**VTI > 15 cm** y/o **velocidad telediastólica > 20 cm/s**. La ficha de Referencias lo rotula
**«libro de texto; no figura en las guías de la biblioteca»** y no lo presenta como recomendación.
⏸️ **La EDICIÓN y el AÑO del libro los confirma Maicol**: el ejemplar consultado no los imprime en
la página de la tabla.

⚠️ **EL OPERADOR DE LA VELOCIDAD NO SE MOVIÓ Y LAS DOS FUENTES NO COINCIDEN.**
`IA_VMAX_TD_SEVERA` sigue en **20 cm/s con `>=`**, que es lo que escribe la **ESC/EACTS 2025
(Figura 4, folio 4659)**, ya verificada en este repo y más nueva; la EACVI 2013 y la Tabla 20-5
escriben `> 20`. Mover un operador que esta orden no autoriza es cambiar contenido clínico.

### EAE/ASE 2009 de estenosis — el gradiente medio aórtico

**Verificado, Tabla 3, folio 10 (hoja 10), leída RENDERIZANDO porque sus valores son una imagen:**
la columna **AHA/ACC** publica el gradiente medio en `< 25` leve, `25-40` moderada y `> 40` grave;
la columna de la **ESC** publica `< 30` / `30-50` / `> 50`. **La app aplica 20-39 y ≥ 40, que no es
ninguna de las dos columnas**: la ficha ahora publica la fuente de la que sale la franja —la
columna AHA/ACC— y la de la ESC al lado, para que la diferencia se vea.

⚠️ **NINGÚN CORTE DEL GRADIENTE SE MOVIÓ**: la orden lo congela y lo único que entra es la línea de
fuente.

### El corte de 9 mmHg de la válvula pulmonar

**No se tocó y sigue rotulado «Criterio de EcoSmart»**: censada la biblioteca, ninguna guía publica
ese corte.

### Cambios de evidencia

| Qué | Antes | Ahora | Fuente |
|---|---|---|---|
| TAPSE de **1,3 cm** | disfunción **leve** (y rango «leve-moderada» por solape) | disfunción **MODERADA** | ASE 2025 de mayo, Tabla 1, folio 145 |
| Onda S′ de **7,2 cm/s** | disfunción **leve** (ídem) | disfunción **MODERADA** | ídem |
| Strain de pared libre del VD | corte por **sexo**; sin sexo **no clasificaba** | **−20 % para los dos**, siempre clasifica | ASE 2025 de mayo, Tabla 1 folio 145 y texto folio 159 |
| Coartación reparada | «**Seguimiento anual obligatorio**» en pantalla, informe, EN SUMA y PDF | el papel firmado **no indica controles**; la recomendación va al bloque visible de la Evidencia | ESC 2024, Tabla 69, folio 121 |
| Evidencia de aorta | abría **sólo** por diámetro absoluto | abre **también** por **iDA > 22 mm/m²**, con superficie corporal | ESC 2024, apartado 9.2.1.1, folio 71 |
| Ehlers-Danlos vascular | sin línea en el EN SUMA | frase **descriptiva**, sin umbral | ESC 2024, Tabla 59 y apartado 10.1.2.4, folio 112 |
| IM secundaria | nada | dice si alcanza el **corte alternativo** (ORE ≥ 30 mm², VR ≥ 45 ml), **sin cambiar el grado** | ESC/EACTS 2025, Figura 10 folio 4672 y §9.2.2 folio 4675 |
| Flujo reverso de la aorta descendente | **VTI ≥ 25 cm** votaba severa por su cuenta (criterio propio) | lo gradúa la **DURACIÓN**; el 25 **salió** y el corte es **VTI > 15 cm** con reverso holodiastólico | EACVI 2013 Tabla 4 folio 621 + Moya Mur Tabla 20-5 |
| Velocidad telediastólica | `≥ 20 cm/s` votaba severa **sin mirar la duración** | vota severa **sólo con reverso holodiastólico**; el corte y el operador **no se movieron** | las dos celdas de la Tabla 20-5 empiezan por «holodiastólico» |
| Gradiente medio aórtico | la franja 20-39 / ≥ 40 **sin línea de fuente** | la ficha publica su fuente y la columna de la ESC al lado | EAE/ASE 2009, Tabla 3, folio 10 |

## La tanda «E» — HTP y HF-PEFF (2026-10-22)

**Ningún corte, operador ni regla de conteo se movió en esta tanda.** Lo que se verificó es lo que
hacía falta para PUBLICAR cada corte con su folio en las dos fichas nuevas de Referencias y para
escribir los pasos de las dos secciones de Evidencia con su clase y su nivel.

### Lo re-leído de `escErs2022`, EN IMAGEN

Regla de folio ya establecida en la entrada de esa guía: **folio = página del PDF − 1**,
re-comprobada en el pie impreso de las hojas 29 y 37.

| Qué | Folio | Hoja | Cómo se leyó |
|---|---|---|---|
| **Tabla 10** — los once signos ecocardiográficos, con su categoría A/B/C y su corte | **28** | 29 | renderizada a **300 dpi** |
| **Figura 5** — el algoritmo de probabilidad y los pasos siguientes, con su **CLASE** | **28** | 29 | la misma imagen |
| **«Recomendaciones - tabla 2»** — las mismas recomendaciones con su **clase Y su nivel** | **36** | 37 | renderizada a 300 dpi |

⚠️ **LA FIGURA 5 PUBLICA CLASE Y NO PUBLICA NIVEL.** Sus cajas llevan «Clase I» y «Clase IIa» sin
letra de evidencia; el nivel sólo aparece en la «Recomendaciones - tabla 2» del folio 36. Por eso
las líneas de Evidencia que salen de la figura **no llevan nivel** y las dos que salen de la tabla
sí (`IIa · B` y `IIb · C`). Inventarle una letra a una caja de la figura sería afirmar lo que esa
página no dice.

⚠️ **SE CITA CON EL TÍTULO IMPRESO COMPLETO, «Recomendaciones - tabla 2», Y NO CON LA FORMA CORTA.**
Ese documento numera **aparte** sus «Tabla» y sus «Recomendaciones - tabla», y las dos series se
pisan en los números bajos —la «Tabla 2» de la otra serie es otra cosa—. Es la misma regla que el
trabajo H dejó escrita para la ESC 2024 de aorta, que tiene **tres** series.

⚠️ **LA FIGURA 5 PONE «O NO SE PUEDE MEDIR» EN LA MISMA FILA QUE EL ≤ 2,8**, como nota ᵃ de la
columna de probabilidad baja: o sea que con la VRT no medible y sin signos de otras categorías la
guía da probabilidad **BAJA**. Eso es lo que sostiene la línea de informe del E2.

### Lo re-leído de `hfaPeff2019`, EN IMAGEN

Regla de folio ya establecida: **folio = página del PDF + 3296**.

| Qué | Folio | Hoja | Cómo se leyó |
|---|---|---|---|
| **Figura 3** — el algoritmo de cuatro pasos y las tres bandas del puntaje | **3305** | 9 | renderizada a **250 dpi** |
| Criterios funcionales: e′ por edad, E/e′, velocidad de IT, PSAP y GLS | **3303** | 7 | renderizado a **330 dpi** |
| Criterios morfológicos, péptidos y **la regla de suma** (máximo 2 por dominio, bandas 0-1 / 2-4 / ≥5) | **3304** | 8 | renderizado a 330 dpi |

⚠️ **PIESKE NO PUBLICA CLASE NI NIVEL EN NINGÚN PASO, Y NO SE LE INVENTÓ NINGUNO.** Es un documento
de **consenso** de la HFA, no una guía con tabla de recomendaciones. Censada además la **ESC 2021 de
insuficiencia cardíaca**, que nombra el HFA-PEFF y repite en prosa los mismos pasos **también sin
clase ni nivel propios**, y que declara que el rendimiento diagnóstico de los scores ha variado
entre cohortes. Por eso las ocho líneas de `_indHFPEFF` salen sin clase y sin nivel. **Declarado.**

⚠️ **DOS CONTRADICCIONES DEL ORIGINAL, LAS DOS YA REGISTRADAS EN SU ENTRADA Y PUBLICADAS EN LA
FICHA NUEVA:** el piso de NT-proBNP en fibrilación auricular (texto 375-660 contra figura
**365**-660) y el operador del IMVI menor (texto `≥115/≥95` contra figura **`> 115/95`**). Regla de
la casa desde el 2026-10-13: **gana la Figura 3**, que es el algoritmo que la app ejecuta. La ficha
`ref-hfapeff` publica el corte aplicado **y nombra el otro texto impreso**, para que un borde no se
entienda sin el que no se eligió.

### Lo que lleva el chip «CRITERIO DE ECOSMART»

| Qué | Por qué no tiene fuente |
|---|---|
| La regla del **puntaje provisorio** —decidir si un dominio sin datos puede cambiar la categoría, con el máximo posible de cada dominio faltante— | Pieske admite calcular el score incompleto (folio 3304) y **no publica ninguna regla** sobre cómo informar un parcial. La forma de decirlo es de la app. |

### Cambios de evidencia

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| Los once signos de HTP | sin publicar en Referencias | tabla de catorce filas con su corte y su folio | ESC/ERS 2022, **Tabla 10, folio 28** | E4 | 22/10/2026 |
| Los pasos siguientes de HTP con clase y nivel | no estaban en ninguna superficie | ocho líneas en Evidencia | **Figura 5, folio 28** y **«Recomendaciones - tabla 2», folio 36** | E5 | 22/10/2026 |
| Los veinte cortes del HFA-PEFF | sin publicar en Referencias | ficha `ref-hfapeff` completa, cada uno con su folio | Pieske 2019, **folios 3303, 3304 y Figura 3 del 3305** | E4 | 22/10/2026 |
| Los pasos del algoritmo HFA-PEFF | «Se recomienda completar el score y, según resultado, ecocardiografía de esfuerzo y/o cateterismo cardíaco derecho», en la conclusión, el informe y el PDF | ocho líneas en Evidencia, con su folio y **sin clase ni nivel** | Pieske 2019, **folios 3304 y 3305** | E3 y E6 | 22/10/2026 |
| «Investigar causas alternativas de disnea» | en la conclusión del score | en Evidencia, como el paso que la guía propone con puntaje ≤ 1 | Pieske 2019, **folio 3304** | E3 y E6 | 22/10/2026 |

⚠️ **NINGÚN CORTE CAMBIÓ DE VALOR NI DE OPERADOR**, y es lo que separa esta tanda de las que mueven
evidencia: lo único que se movió son los textos que **dejaron** de afirmar una conducta en el papel
firmado, y lo que pasó a estar publicado donde el médico puede consultarlo.

---

## La tanda «I» — la ETE, la estenosis tricuspídea y la insuficiencia pulmonar en Fallot reparada (22/10/2026)

**Todo lo que entra se verificó en el PDF ORIGINAL de la biblioteca, EN IMAGEN a 300 ppp o más.**
Ningún corte se movió salvo el borde de 5 mm del ateroma, que se alinea con la escala que la app ya
citaba.

### Las reglas de folio, comprobadas en el pie o el encabezado IMPRESO

| documento | archivo | regla de folio |
|---|---|---|
| EAE/ASE 2009 de estenosis valvular | `04_Valvulopatias/2009_Echo-Assessment-of-Valve-Stenosis_note_added.pdf` | folio = hoja |
| Wilkins 1988 | `04_Valvulopatias/brheartj00082-0033.pdf` | folio = hoja + 298 |
| ASE/SCA 2013 (Hahn) | `14- ETE/PIIS0894731713005622.pdf` | folio = hoja + 920 |
| ASE 2020 ETE quirúrgica (Nicoara) | `14- ETE/TEE-Surgical-Decision-Making_June2020.pdf` | folio = hoja + 691 |
| Tamburino 2010 | `14- ETE/Percutaneos Mitral Valve repair withe the mitraclip system.pdf` | folio = hoja + 1381 |

⚠️ **Tamburino 2010 — releído en imagen el 2026-11-16 (tanda MEDIR-6, B5).** Tabla 1, hoja 5, **folio 1386**: los criterios de exclusión del estudio, profundidad de coaptación **≥11 mm**, flail gap **≥10 mm** y ancho del flail **≥15 mm**. Son criterios de **exclusión de un estudio pequeño y no de una guía**, y la aplicación los usa **por extensión** sobre las medidas del ETE — así quedó escrito en el pie del cuadro de criterios TEER. La **longitud** de coaptación de **<2 mm** del mismo trabajo es **otra medida** y no se mezcla con la profundidad.
| ESC/EACTS 2025 de valvulopatías | `04_Valvulopatias/2025 ESC:EACTS Guidelines…pdf` | folio = hoja + 4634 |
| ESC 2024 de fibrilación auricular | `22_Hemodinamica_avanzada/ehae176.pdf` | folio = hoja + 3313 |
| ESC 2024 de enfermedad arterial periférica y aórtica | `06_Aorta/Mazzolai_2024_Aorta.pdf` | folio = hoja − 1 |
| AHA/ASA 2021 del ictus (Kleindorfer) | `21_Otros_hallazgos/kleindorfer-et-al-2021-…pdf` | folio = e(hoja + 363) |
| **ACC/AHA 2025 de congénitas del adulto (Gurvitz)** | `08_Cardiopatias_congenitas/gurvitz-et-al-2025-…pdf` | **folio = hoja + 114** |
| **ESC 2020 de congénitas del adulto (Baumgartner), traducción** | `08_Cardiopatias_congenitas/Baumgartner_2020_Cardiopatias_Congenitas.pdf` | **folio = hoja** |

⚠️ **DOS DOCUMENTOS NO SE PUEDEN LEER DEL TEXTO EXTRAÍDO.** La **ESC/EACTS 2025** codifica «≥» como
«$» y «≤» como «#», así que quien la lea sin renderizar **invierte todos los operadores**. Y la
**ACC/AHA 2025** desalinea las celdas de clase y nivel respecto de su fila: leída así, la
recomendación 13 de tetralogía de Fallot sale como Clase **2b** y es **2a**, verificado renderizando
a 600 ppp.

### Lo verificado, dato por dato

| dato | fuente | folio / hoja |
|---|---|---|
| Escala de Wilkins: cuatro criterios de 1 a 4, total de 4 a 16 | EAE/ASE 2009, Tabla 5 | folio 14 |
| La salvedad: ningún score ha demostrado ser superior a otro y todos tienen valor predictivo limitado | EAE/ASE 2009, apartado B.2.1 | folio 14 |
| La serie original: 22 pacientes; > 11 suboptimo, < 9 óptimo, y entre 9 y 11 el score **no predijo** el resultado | Wilkins 1988 | folios 300 y 307 |
| Velocidad de vaciamiento de la orejuela: 20 y 40 cm/s | ASE/SCA 2013 | folio 954 |
| Escala de ateroma de la ASE: grado 3 de 3 a 5 mm, grado 4 por encima de 5 mm, grado 5 con componentes móviles o ulcerados | Nicoara 2020 | folio 716 |
| Escala de ateroma de la ESC: grado 3 de 3 a < 4 mm, grado 4 de 4 mm o más | ESC 2024, Tabla 14 | folio 71 |
| Características desfavorables para reparación mitral en IM **secundaria**: coaptación ≥ 1 cm, área de tenting «> 2,5-3 cm²», ángulo posterolateral > 45° | documento de regurgitación valvular nativa, Tabla 7 | hoja 25, **sin folio impreso** |
| Criterios anatómicos de TEER: flail width ≥ 15 mm, flail gap ≥ 10 mm, coaptation depth ≥ 11 mm y coaptation length < 2 mm **excluyen** | Tamburino 2010, Tabla 1 | folio 1386 |
| Altura de tenting < 10 mm, columna «no complejo — ideal para TEER mitral» | ESC/EACTS 2025, material suplementario, Tabla S2 | hoja 5, **sin folio de revista** |
| FEVI 20-50 %, DTSVI ≤ 70 mm y PSAP ≤ 70 mmHg | ESC/EACTS 2025, Tabla 7 | folio 4678 |
| Cardioversión con trombo: cuatro filas con su clase y su nivel | ESC 2024 FA, Recommendation Table 15 | folio 3355, hoja 42 |
| Trombo en la aurícula izquierda entre las contraindicaciones de la comisurotomía, **sin clase ni nivel**; su nota ᵇ admite considerarla con el trombo en la orejuela | ESC/EACTS 2025, Tabla 8 | folio 4682 |
| Prevención del ateroma: estatinas IIa·C, monoterapia antiagregante IIa·C, anticoagulación y doble antiagregación III·C, LDL < 55 mg/dL I·A | ESC 2024, Tabla 33 | folio 71 |
| El mismo cuadro con LDL < 70 mg/dL, Clase 1 Nivel B-R, y antiagregación Clase 1 Nivel C-LD | AHA/ASA 2021, apartado 5.1.3 | folio e398, hoja 35 |
| **Estenosis tricuspídea: dos filas I·C y sus tres notas al pie** (ᶜ habitualmente reemplazo valvular; ᵈ valvuloplastia percutánea con balón como primer abordaje si la estenosis es aislada; ᵉ si la comisurotomía mitral percutánea se puede hacer sobre la mitral) | **ESC/EACTS 2025, Recommendation Table 10** | **folio 4688, hoja 54** |
| **Fallot reparada: recomendación 9 Clase 1 · B-NR, 10 Clase 2a · B-NR, 13 Clase 2a · C-LD y 14 Clase 2b · C-LD; nota \*: IP moderada con fracción regurgitante por RMC > 25 %, o PSVD > 2/3 de la sistémica por obstrucción del tracto de salida** | **ACC/AHA 2025 (Gurvitz), apartado 4.3.5** | **folio e182, hoja 68** |
| **Fallot reparada: dos filas I·C y una IIa·C; notas ᶜ fracción regurgitante por RMC «> 30-40 %», ᵈ velocidad pico > 3 m/s, ᵉ sin tracto de salida nativo, ᶠ confirmado mediante determinaciones repetidas** | **ESC 2020 de congénitas del adulto, tabla de reintervención tras reparación de la tetralogía de Fallot** | **folio e50, hoja 50** |

⚠️ **DE LA ESC 2020 DE CONGÉNITAS SÓLO ESTÁ LA TRADUCCIÓN AL ESPAÑOL** (*Rev Esp Cardiol*
2021;74(5):436.e1), que **pagina distinto** que el original inglés (*Eur Heart J* 2021;42:563-645).
Los folios que esta zona cita son los de la traducción, y por eso tiene **entrada propia** en el
registro del panel (`escGuch2020Es`) y no se fusiona con `esc2020guch`: citar una revista al lado
del folio de la otra manda al lector a otra página — es la lección que `fop2019` ya pagó.

### Lo que NO se pudo leer, y por eso no se cita

| qué | por qué |
|---|---|
| Tabla de dimensionamiento del **WATCHMAN FLX Pro** por diámetro de ostium (IFU 51245861-01 rev. A, 2023-07) | la tabla no se pudo leer. Se publican los **seis tamaños de 20 a 40 mm** y nada más |
| La referencia 33 de la Tabla 7 (Lancellotti 2008, *Heart* 94:1497-1502) | **no está en la biblioteca** |
| El original inglés de la ESC 2020 de congénitas del adulto | **no está en la biblioteca**: sólo la traducción |

### Dos premisas de la orden que resultaron FALSAS

1. **«La anticoagulación de al menos cuatro semanas tras la cardioversión es texto de la guía SIN
   clase».** En la Recommendation Table 15 lleva **Clase I · Nivel B**, verificado en imagen. Se
   publica con su clase y su nivel.
2. **«El área de tenting de la Tabla 7 es > 2,5 cm²».** La tabla escribe un **RANGO**: «> 2,5-3 cm²».
   La app aplica el extremo **BAJO**, que es el lado que no deja de marcar, y lo declara en las
   cuatro superficies que lo publican.

### Lo que lleva el chip «CRITERIO DE ECOSMART»

| Qué | Por qué no tiene fuente |
|---|---|
| «Estasis leve» y «estasis severa» de la velocidad de vaciamiento de la orejuela | la ASE/SCA 2013 da los dos números (20 y 40 cm/s) y **no** esos nombres |
| Las cifras de reparabilidad aplicadas a la IM **primaria** | la Tabla 7 es de IM **secundaria** y ninguna fuente de la biblioteca da cifras equivalentes para la primaria |
| El extremo bajo del rango de tenting | la fuente da un rango; elegir un número es una decisión de la app |

### Cambios de evidencia

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| Score de Wilkins | «Favorable / No favorable para valvuloplastia percutánea» y «El score no predice el resultado» en cuatro superficies | el **tramo** (`≤ 8` / `9 a 11` / `> 11`) y nada más | Wilkins 1988, folios 300 y 307 (el hallazgo, en el globo) | E1 | 22/10/2026 |
| Trombo en la orejuela | «Hallazgo que contraindica cardioversión eléctrica» en el informe, el EN SUMA, el Excel y las seis plantillas del PDF | **«Confirmado»**; la conducta pasa a Evidencia con su clase y su nivel | ESC 2024 FA, Tabla 15, folio 3355 | E1 y E3 | 22/10/2026 |
| Dispositivos de cierre de orejuela | «rango de los dispositivos (17-32 mm)», que no es el rango de ninguno | **zona de anclaje del Amulet, 11 a 31 mm**, con su fabricante y su fecha de consulta | Abbott, consultado el 21/10/2026 | E1 | 22/10/2026 |
| Reparabilidad mitral | «compatible con plastia» / «evaluar TEER o reemplazo» | **«Factores desfavorables presentes: …»**, y sólo con IM secundaria | Tabla 7, hoja 25 | E1 | 22/10/2026 |
| Área de tenting | **no votaba** | **vota** como factor desfavorable, con el extremo bajo del rango | Tabla 7, hoja 25 | E1 | 22/10/2026 |
| Grado 3 y 4 de ateroma | «placas irregulares con engrosamiento < 5 mm» | **«Ateroma de 3 a 5 mm»** y **«de más de 5 mm»** | Nicoara 2020, folio 716 | E1 | 22/10/2026 |
| «Considerar antiagregación» en el ateroma grado 3, y las dos menciones de clampaje | en la pantalla y en el informe | en **Evidencia**, con su clase, su nivel y su folio | ESC 2024 Tabla 33 folio 71 · AHA/ASA 2021 folio e398 | E1 y E3 | 22/10/2026 |
| Flail gap del TEER | el comentario afirmaba que **no se podía citar** | se cita: el registro es de **Tamburino**, no el EVEREST II, y está en la biblioteca | Tamburino 2010, Tabla 1, folio 1386 | E2 | 22/10/2026 |
| **Las tres notas al pie de la tabla de estenosis tricuspídea** | **ninguna estaba publicada con su fila**; la del reemplazo valvular **no estaba en la app** | cada fila publica la suya, en el bloque visible | ESC/EACTS 2025, Table 10, folio 4688 | E4 | 22/10/2026 |
| **Insuficiencia pulmonar en Fallot reparada** | sin sección de Evidencia | **dos guías en bloques separados**, cada una con su definición, su conteo y su folio | ACC/AHA 2025 folio e182 · ESC 2020 folio e50 | E4 | 22/10/2026 |

⚠️ **NINGÚN CORTE CAMBIÓ DE VALOR NI DE OPERADOR SALVO EL BORDE DE 5 mm DEL ATEROMA**, que pasa a
coincidir con la escala que la app ya citaba. Todo lo demás que se movió son textos que **dejaron**
de afirmar un resultado o una conducta en el papel firmado, y lo que pasó a estar publicado donde el
médico puede consultarlo.

---

## La tanda «AJ2» — las correcciones de la verificación (2026-10-23)

**NINGÚN CORTE SE MOVIÓ EN ESTA TANDA.** Lo que cambió es qué se afirma y con qué palabras. Las
dos fuentes que hubo que **leer en el original** fueron para decidir si una afirmación tenía
respaldo, y las dos dijeron que no.

### Lo verificado

**Nicoara y cols., ASE/SCA 2020 — la escala de ateroma aórtico.**
Archivo: `14- ETE/TEE-Surgical-Decision-Making_June2020.pdf`, **hoja 25 · folio 716**, comprobado
en el pie impreso («716 Nicoara et al»). Publica los cinco grados por **espesor creciente** de la
placa y enumera las limitaciones de la medición por ETE —entre ellas que es «highly
subjective»—. **NO publica un riesgo embólico por grado.**
⚠️ **Y EL 23/10, MIRANDO UNA CAPTURA, APARECIERON TRES CAMINOS MÁS** que AJ2-7a no había
alcanzado y que **ninguna medición numérica veía**, porque la fila de pantalla sí estaba
escondida: con **placa móvil** el código volvía a escribir el span —y `display:none` no afecta a
`textContent`, así que la hoja del PDF lo publicaba—; la `<option>` «Móvil — alto riesgo
embólico» llevaba su ETIQUETA a esa misma hoja; y la tabla de **Referencias** conservaba su
columna de riesgo por grado. Los tres se retiraron. **La hoja del PDF es la superficie que se
firma.**

→ Por eso salen «Riesgo embólico: Moderado» de la pantalla (AJ2-7a) y «alto riesgo embólico
(Grado 4)», «muy alto riesgo embólico (Grado 5)» y la coletilla «hallazgo con implicancias en la
estratificación del riesgo embólico» del **informe firmado** (AJ2-12). El grado y su espesor se
conservan.

**Hahn y cols., ASE 2021 — el ETE de la orejuela izquierda.**
Archivo: `14- ETE/ASE ETE .pdf`, **folio 50**, comprobado en el pie impreso («50 Hahn et al»).
La profundidad y la **zona de anclaje** («landing zone») se **miden** en cuatro planos (Figura 27),
y el texto advierte que los dispositivos más nuevos son más cortos y conformables, así que «the
measurements of the usable length of the LAA may not be orthogonal to the LAA orifice».
**NO publica ningún criterio de profundidad contra ostium.**
→ Por eso sale «Profundidad 35 mm ≥ ostium — favorable» (AJ2-14) y queda la medición. Y **no se
le puso el chip «Criterio de EcoSmart»**: con el juicio retirado no queda un criterio que marcar,
queda un dato. El rango de anclaje del Amulet (11 a 31 mm) y el máximo de 32 mm siguen en las
notas, del dato del fabricante con su fecha de consulta, que es lo que el I-E1 dejó.

### Lo que esta tanda MOVIÓ a este archivo, por ser estado del proceso y no del paciente

**La discrepancia 375 / 365 del NT-proBNP en fibrilación auricular (AJ2-8d).** La ficha de
Referencias del HFA-PEFF contaba la historia; su lugar es acá. **Pieske y cols., ESC/HFA 2019**,
`02_Diastolica/HFA PEFF Pieske ESC 2019.pdf`: el **texto del folio 3304** escribe el piso del
criterio menor en **375 pg/ml** y la **Figura 3 del folio 3305** en **365**. Los dos están
impresos. **Gana la figura**, que es la regla de esta casa desde la tanda de los criterios del
HFA-PEFF (2026-10-14) y que ese mismo artículo obliga a aplicar tres veces más. **El corte
aplicado sigue siendo 365 y no se movió.** La ficha publica hoy sólo eso y por qué la VRT y la
PSAP cuentan una sola vez.

**La nota «La app decía "control anual" hasta el 21/10/2026» (AJ2-6).** Vivía en la sección de
Evidencia de la válvula aórtica bicúspide, dentro del texto que el médico lee. Lo que la **ESC
2024, Tabla 68, folio 119** publica para el diámetro máximo por encima de 40 mm sin indicación de
cirugía —o tras cirugía valvular aislada— es imagen **al año y después cada 2 o 3 años** si el
paciente sigue estable (Clase I · Nivel C), y por debajo de 40 mm **no publica ningún intervalo**.
Eso último sigue en la ficha; la historia de qué decía la app antes, acá.

### Cambios de evidencia

| qué | antes | hoy | fuente |
|---|---|---|---|
| ateroma aórtico — riesgo embólico por grado | «Riesgo embólico: Moderado» en pantalla y «alto / muy alto riesgo embólico» en el informe firmado | **retirado**; queda el grado con su espesor | Nicoara ASE/SCA 2020, folio 716: no lo publica |
| ateroma aórtico — riesgo embólico, los TRES caminos que quedaban | «Riesgo embólico \| Muy alto — placa móvil» y «Movilidad de la placa \| Móvil — **alto riesgo embólico**» en la **hoja del PDF**, y la columna «Riesgo embólico» por grado en la tabla de Referencias | **retirados los tres**; el `value` `movil` del desplegable NO se tocó | la misma: esa escala no gradúa un riesgo embólico |
| orejuela — profundidad contra ostium | «Profundidad 35 mm ≥ ostium — favorable» | **retirado**; queda «Profundidad 35 mm; ostium 23 mm» | Hahn ASE 2021, folio 50: no publica ese criterio |
| dilatación aórtica — escala de gravedad | leve / moderada / severa, de `sg.leve` y `sg.mod` | **«dilatada»**, con el diámetro | criterio propio sin fuente: `AOR-001` figura «por verificar», `ASE25_T1` no tiene fila de aorta y la ESC 2024 publica el umbral, no una escala |
| score de TEP — veredicto | «Disfunción VD severa — alta probabilidad de TEP/HTP aguda» | «Disfunción del VD significativa» | ESC 2019: no publica un grado ni una probabilidad para este recuento |
| líneas B focales | «hallazgo focal, puede ser inespecífico» | «Líneas B aisladas.» | es una interpretación, no un hallazgo |

**Ningún corte, ningún operador y ninguna banda cambiaron.** Verificado por sondeo del dueño en
los dos lados de cada borde: la aorta en 39 / 40,0 / 41 mm, el ateroma en 5 / 6 mm, el HFA-PEFF en
sus cuatro cortes, y el TEP en 0 / 1 / 2 / 4 criterios.

---

## La tanda «AJ3» — el resultado del paso 3 del HFA-PEFF (2026-10-23)

**Documento:** Pieske B, Tschöpe C, de Boer RA, Fraser AG, Anker SD, Donal E et al. *How to
diagnose heart failure with preserved ejection fraction: the HFA–PEFF diagnostic algorithm — a
consensus recommendation from the Heart Failure Association (HFA) of the European Society of
Cardiology (ESC).* Eur Heart J 2019;40(40):3297–3317.
**En disco:** `~/Desktop/EcoSmart_Biblioteca_Fuentes/02_Diastolica/HFA PEFF Pieske ESC 2019.pdf`
(21 hojas). **Clave del registro vivo:** `hfaPeff2019`.

**Regla de folio: folio = hoja + 3296.** Re-comprobada en esta tanda contra el pie impreso de
**todas** las hojas del PDF, no de una muestra: hoja 1 → «European Heart Journal (2019) 40,
3297–3317», hoja 4 → «3300 B. Pieske et al.», hoja 10 → «3306 B. Pieske et al.», hoja 11 → «How
to diagnose HFpEF 3307».

**Sin clase ni nivel, y es de la fuente:** Pieske 2019 es un documento de **consenso** y no publica
ninguno para sus pasos. La leyenda que lo dice ya existía en la sección y no se tocó.

### Lo verificado en esta tanda

| Afirmación que la app publica | Dónde está en el original | Cómo se leyó |
|---|---|---|
| Con el paso 3 positivo el diagnóstico queda **confirmado**: puntaje combinado de los pasos 2 y 3 de **5 o más** | **folio 3306, hoja 10** — «If the combined score from Step 2(E) and Step 3(F1) is >= 5 points, then the diagnosis of HFpEF can be confirmed.» | texto extraído |
| …**o** con presiones de llenado invasivas por encima de los cortes | **folio 3307, hoja 11** — «elevated LV filling pressures at rest (LVEDP >= 16 mmHg) confirms definite evidence of HFpEF»; «A resting mPCWP >= 15 mmHg confirms definite evidence of HFpEF.» | texto extraído |
| El camino «Abnormal → HFpEF confirmed → Investigate for specific aetiology» | **Figura 2, folio 3300, hoja 4** | **RENDERIZADA EN IMAGEN** |
| El paso siguiente es la **etiología (paso 4)**: miocardiopatía hipertrófica, miocarditis, enfermedades infiltrativas o de depósito como la amiloidosis, fibrosis endomiocárdica, toxicidad o radiación | **folio 3307, hoja 11** — «Step 4(F2): Final aetiology… hypertrophic cardiomyopathies, myocarditis and chronic inflammatory cardiomyopathy… non-infiltrative and infiltrative cardiomyopathies, idiopathic or acquired endomyocardial fibrosis, storage diseases… toxicity from drugs or heavy metals, radiation»; y «(99m)Tc-DPD scintigraphy to identify cardiac amyloidosis» | texto extraído |
| …y **descartar lo que imita el cuadro**: pericarditis constrictiva, valvulopatía primaria, insuficiencia cardíaca de alto gasto | **folio 3307, hoja 11** — «non-myocardial aetiologies… that may mimic HFpEF, such as constrictive pericarditis, primary valvular heart disease, or high output failure» | texto extraído |
| Con el paso 3 **normal** la Figura 2 lleva a **buscar otras causas, cardíacas o no** | **Figura 2, folio 3300, hoja 4** — step F1 → «Normal» → caja «Search for other cardiac/non-cardiac causes» | **RENDERIZADA EN IMAGEN** |
| Con medición invasiva, **por debajo de 25 mmHg en el pico** la disnea se clasifica como **no cardíaca** | **folio 3307, hoja 11** — «Patients with values < 25 mmHg during peak exercise are classified as having non-cardiac dyspnoea.» | texto extraído |
| Ante la duda, **medición hemodinámica invasiva de esfuerzo**, sobre todo si de eso depende una decisión terapéutica | **folio 3306, hoja 10** — «If the score remains < 5 points or if exercise echocardiography cannot be performed, we recommend an invasive haemodynamic stress test in any case of doubt, especially if a therapeutic decision depends on the results.» | texto extraído |
| **Figura 4A**: criterio no cumplido → «Perform invasive haemodynamic measurements (right heart catheterisation at rest or during exercise)» | **folio 3306, hoja 10** | **RENDERIZADA EN IMAGEN** |
| **Figura 2**: «Not conclusive» del test diastólico vuelve a la rama invasiva | **folio 3300, hoja 4** | **RENDERIZADA EN IMAGEN** |
| Si lo demás **no fue concluyente**, la PCP o la telediastólica invasivas son la **investigación de referencia** | **folio 3307, hoja 11** — «If other investigations have been inconclusive, invasive measurement of mPCWP or LVEDP is considered as the clinical reference investigation for diagnosing HFpEF.» | texto extraído |

### Lo verificado y NO aplicado

| Dato | Dónde | Por qué no se aplicó |
|---|---|---|
| Una presión de llenado **normal en reposo NO descarta** el diagnóstico; con presiones normales en reposo se recomienda el cateterismo derecho de esfuerzo | **folio 3307, hoja 11** — «normal LVEDP or mPCWP levels at rest do not exclude HFpEF»; «If resting filling pressures are normal, exercise right heart catheterization is recommended… (Figures 2 and 4B)». **Figura 4B, folio 3306, hoja 10, RENDERIZADA EN IMAGEN**: en reposo, «No» a LVEDP >= 16 / PCPW >= 15 → «Echo Stress Test or Invasive Stress Test» | El ítem pedía agregarlo **sólo si la pregunta no mostraba nada**, y muestra: «Con una presión de llenado normal en reposo la guía recomienda continuar la evaluación durante el ejercicio, por ecocardiografía de esfuerzo o por hemodinámica invasiva (texto folio 3305).» **Medido en Chrome.** → `PENDIENTES.md` AJ3-b |

### Lo que NO se leyó y NO se cita

- **Figura 5 (folio 3308, hoja 12)** — el detalle del paso 4. **No se renderizó en imagen**, así
  que no se cita, aunque el texto del folio 3307 la invoque. Lo que la app publica sobre la
  etiología sale del **texto** del folio 3307 y de la **Figura 2**, las dos verificadas.

### Las dos trampas de método de esta ronda

1. **La extracción de texto de este PDF viene con rellenos de puntos** (`....`) por el maquetado a
   dos columnas: hay que des-puntear antes de buscar literal, o el `grep` no encuentra frases que
   sí están.
2. **Las Figuras 2 y 4 son IMÁGENES dentro del PDF** —una sola `DCTDecode` por página—, así que el
   texto extraído trae **el epígrafe** y no el contenido del diagrama. Las tres afirmaciones que
   dependen del flujo (Normal → otras causas; Not conclusive → invasivo; Abnormal → confirmado →
   etiología) **sólo** se pueden verificar renderizando la página. Es la misma trampa que este
   archivo ya tenía escrita para Baumgartner 2009 y Wilkins 1988.

---

## La tanda AJ4 — el criterio único de dilatación de la raíz aórtica (2026-10-23)

**Documento:** ESC 2024 de enfermedad arterial periférica y aórtica (Mazzolai L y cols.), edición
en español de la Sociedad Española de Cardiología.
**Ruta:** `~/Desktop/EcoSmart_Biblioteca_Fuentes/06_Aorta/Mazzolai_2024_Aorta.pdf`, 199 páginas.
**Regla de folio, ya comprobada en once encabezados impresos:** folio = hoja del PDF **− 1**.

⚠️ **ES LA TRADUCCIÓN DE LA SEC Y ES LA ÚNICA QUE HAY EN LA BIBLIOTECA PARA ESTE DOCUMENTO.**
Censada la carpeta `06_Aorta` entera: no hay original inglés. Este archivo ya tiene escrito que la
traducción de la SEC de la ESC/EACTS 2025 **se comió una palabra** de una nota al pie y dio vuelta
un hallazgo entero. Lo que se cita acá está leído de la española; cuando aparezca el inglés hay que
re-comprobar los tres números de abajo antes de moverlos.

### Lo verificado y APLICADO

| Dato | Dónde | Cómo se leyó |
|---|---|---|
| «se puede sospechar de dilatación de la raíz aórtica cuando el diámetro aórtico es **> 40 mm en hombres adultos y > 36 mm en mujeres** o con un diámetro indexado/ASC [índice de dimensión aórtica (iDA)] **> 22 mm/m2**» | **apartado 9.2.1.1, folio 71** (hoja 72) | texto extraído, literal |
| La dilatación se define, antes que eso, como un diámetro **mayor a 2 desviaciones estándar** del previsto por edad, sexo y tamaño corporal (puntuación z > 2); «en valores extremos de ASC o edad se recomienda el uso de la escala Z» | **mismo apartado y folio** | texto extraído |
| El primer escalón de la Figura 24 bracketea la banda con el valor **INCLUIDO**: «40-44 mm», nota ^a «36-44 mm en mujeres» | **Figura 24, folio 76** (hoja 77) | verificado en el trabajo «H» |
| **Tabla 38** (aorta con válvula tricúspide): 55 mm o más → **Clase I · Nivel B**; tubular por encima de 52 mm con riesgo bajo → **IIa · B**; **45 mm o más** en quien se opera de la válvula aórtica, **con riesgo quirúrgico bajo** → **IIa · B**; 50 mm o más con cirugía cardíaca no valvular aórtica → **IIa · C**; 50 mm o más con riesgo bajo y uno de **ocho** factores → **IIb · B** | **folio 80** (hoja 81) | texto extraído, releída entera en esta tanda |
| **Tabla 68** (aortopatía de la válvula bicúspide), sus **diez** filas: ETT al diagnosticar la VAB (I·B); cirugía con 55 mm o más (I·B); cirugía del fenotipo de raíz con 50 mm o más (I·B); TC o RM de toda la aorta torácica al inicio, ante discrepancias o por encima de 45 mm (I·C); cribado de familiares de primer grado con fenotipo de raíz o IAo aislada (I·C); seguimiento por ETT al año y después cada 2-3 años con el diámetro máximo **> 40 mm** sin indicación de cirugía o tras cirugía valvular aislada (I·C); cribado de familiares de **todos** los pacientes con VAB (IIa·B); fenotipo ascendente por encima de 52 mm con riesgo bajo (IIa·B); fenotipo ascendente con 50 mm o más, riesgo bajo y uno de **nueve** factores (IIa·C); **reemplazo de la aorta en el mismo acto** con raíz o ascendente de 45 mm o más en quien se opera de la válvula aórtica (IIa·C) | **folio 119** (hoja 120) | texto extraído, releída entera en esta tanda |
| **Turner INDEXA y lo recomienda con Clase I**: «se recomienda el uso del **iDA ascendente** […], el **iAA** […] o la **escala Z** aórtica para definir el grado de dilatación aórtica», y fijar los intervalos de seguimiento por el riesgo estimado basado en el iDA ascendente | **Recomendaciones-tabla 57, folio 111** (hoja 112) | texto extraído |
| **Marfan NO indexa**: sus tres cortes de la Tabla 62 son diámetros absolutos (50 mm, 45 mm con factores, 50 mm en los otros segmentos), y los de la Tabla 63 del embarazo también (más de 45 mm, y 40-45 mm) | **folio 114** (hoja 115) | texto extraído |
| **Loeys-Dietz NO indexa**: la Tabla 66 da «superior a 45 mm» (IIa·C) y «adaptar el umbral al gen» (IIb·C), y el cuerpo del apartado escribe «un umbral de diámetro aórtico de 45 mm (≥ 40 mm en caso de características de riesgo alto asociadas)». El **tamaño corporal pequeño** entra como una característica de riesgo alto **cualitativa** —nota ^c: «mujeres con variantes del TGFBR2 y pequeño tamaño corporal»—, no como un índice | **folio 116** (hoja 117) | texto extraído |

### ⚠️ LA MISMA GUÍA DA OTRO NÚMERO PARA LA MUJER, Y NO SE APLICA

**Figura 5, folio 28 (hoja 29)** — «Anatomía y segmentos aórticos y **valores en el límite superior
de la normalidad** de las dimensiones aórticas». Su recuadro imprime, por sexo:

| Segmento | Varón | Mujer |
|---|---|---|
| **Seno de Valsalva** (con «**< 22 mm/m²**» al lado) | **40 mm** | **34 mm** |
| Unión sinotubular | 38 mm | 33 mm |
| Aorta ascendente | 40 mm | 36 mm |
| Arco aórtico proximal | 37 mm | 34 mm |
| Aorta descendente proximal | 29 mm | 26 mm |
| Aorta descendente distal | 23 mm | 20 mm |
| Aorta abdominal | 23 mm | 19 mm |

**RENDERIZADA EN IMAGEN a 300 y a 500 ppp.** El texto extraído de esa página trae los dieciséis
números y las once etiquetas **mezclados**, sin el emparejamiento: por texto es imposible saber
qué número va con qué segmento. Es la misma trampa que este archivo ya tiene escrita para
Baumgartner 2009 y Wilkins 1988.

**Para el seno de Valsalva la guía se contradice consigo misma**: 36 mm en el apartado 9.2.1.1 y en
la Figura 24, **34 mm** en la Figura 5. La aplicación usa **36**, que es lo que la orden de Maicol
fija citando las dos primeras. La discrepancia queda acá, en la ficha `AOR-004` y en
`docs/PENDIENTES.md` → **AJ4-b**.

**El «< 22 mm/m²» impreso pegado al seno de Valsalva** es lo que respalda que el índice se aplique
al segmento RAÍZ y se calcule con el diámetro de la raíz, que es la decisión del AJ4-1.

### Lo verificado que DESMIENTE a la aplicación — reportado y NO corregido

- **Los cuatro cortes de los segmentos distintos de la raíz no tienen el respaldo que la app les
  atribuía.** La nota del Laboratorio decía «el mismo corte **(ESC 2021)** que marca el informe», y
  **en la biblioteca no hay ninguna guía de aorta de 2021**: censada entera, las tres de ese año
  son de insuficiencia cardíaca, de amiloidosis y de prevención del ictus. La atribución se retiró
  (AJ4-1). Contra la Figura 5, que es el único sitio de la biblioteca que publica límites por
  segmento: la **unión sinotubular** coincide con el varón (38) y no con la mujer (33); la
  **ascendente** coincide con el varón (40) y no con la mujer (36); el **cayado** de la app (> 40)
  **no coincide** con el arco proximal de la figura (37 / 34); y la **descendente** de la app
  (> 35) **no coincide** con ninguno de los dos tramos que la figura publica (29/26 proximal y
  23/20 distal). **No se movió ni un número**: son contenido clínico. → `PENDIENTES.md` **AJ4-c**.

### Dónde quedó la historia que salió de la pantalla

- **La nota de las «dos maneras»** del globo de la aorta —que el apartado 9.2.1.1 escribe «más de»
  y la Figura 24 bracketea el valor, y que la app aplica el inclusivo— salió de la tarjeta ⓘ en el
  **AJ4-2** y vive en la primera tabla de esta sección y en el `valor` de la ficha `AOR-004`.
- **La comparación entre ediciones** de la ESC —que los dos umbrales de 50 mm con factores y de
  45 mm con recambio valvular programado eran Clase I en la edición de 2014 y hoy son **IIa · C**—
  salió de las notas del panel en el **AJ4-5** y vive acá. Lo que el panel publica es lo que la
  **edición vigente** clasifica, con su clase, su nivel y su folio. **La edición de 2014 NO está en
  la biblioteca**, así que lo de «eran Clase I en 2014» queda registrado como lo que la app decía y
  **no se cita**: lo verificado es la clasificación de hoy, en la Tabla 68 del folio 119.

---

## La tanda AJ5 — la clasificación de Carpentier, y qué tiene la biblioteca del strain del VD (2026-10-24)

### Lo que se VERIFICÓ en texto completo, abriendo los PDF

El texto del globo ⓘ del Carpentier **salió de memoria** en la orden y se verificó **antes** de
publicarlo, así que la tarjeta cita fuente y **no** lleva el marcador `ecosmart` de criterio
propio. Dos documentos, los dos abiertos y leídos en la página:

| documento | ruta | folio | qué dice, verificado |
|---|---|---|---|
| **EACVI 2013** · Lancellotti P y col., *Eur Heart J Cardiovasc Imaging* 2013;14(7):611-644 | `~/Desktop/EcoSmart_Biblioteca_Fuentes/04_Valvulopatias/ehjcimaging_14_7_611.pdf` | **625** (PDF p. 15) | la clasificación de Carpentier del movimiento de las valvas, con el tipo III **PARTIDO**: tipo I movimiento normal, tipo II movimiento excesivo, tipo III movimiento restrictivo «(A: systolic/diastolic and B: systolic)», con remisión a su Figura 14 |
| idem | idem | **626** (PDF p. 16) | atribuye cada mitad: el **IIIb** a la IM secundaria isquémica por tracción, con la restricción ocurriendo esencialmente en sístole y el patrón asimétrico tras un infarto posterior; el **IIIa** a la reumática, por la rigidez y el movimiento reducido del velo posterior **en diástole** |
| **ASE 2017** · Zoghbi WA y col., *JASE* 2017;30:303-371 | `~/Desktop/EcoSmart_Biblioteca_Fuentes/04_Valvulopatias/Zoghbi_2017_Regurgitacion_Valvular.pdf` | **319** (PDF p. 17) y **Figura 10 del folio 320** | los **tres** tipos con sus causas: el I con movimiento normal que puede asociarse a IM por dilatación anular (secundaria) o perforación; el II excesivo, lo más común prolapso o velo flail; el III restrictivo, habitual con dilatación del VI (secundaria), enfermedad reumática u otras condiciones posinflamatorias. **NO parte el III** |

**El offset de folio de cada uno, comprobado contra el pie impreso:**

- **EACVI 2013 (`ehjcimaging_14_7_611.pdf`)** — folio = página del PDF **+ 610**. Verificado en
  tres páginas: PDF 7 → 617, PDF 15 → 625, PDF 16 → 626, leyendo el número del pie.
- **ASE 2017 (`Zoghbi_2017_Regurgitacion_Valvular.pdf`)** — folio = página del PDF **+ 302**, que
  es el offset que este registro ya tenía asentado y que se reconfirmó.

**La EACVI 2013 es la ÚNICA de la biblioteca que parte el tipo III.** Se censaron todos los PDF de
`04_Valvulopatias`, `14- ETE`, `00_CONSOLIDADO`, `10_Material_de_apoyo` y
`17- Doppler tisular y strain` buscando «IIIa» y «IIIb» juntos: aparecen en cuatro documentos, y de
ésos el único que los define para la **mitral** es éste (en los otros tres el par IIIa/IIIb es de la
aórtica o de la tabla de la ETE). Por eso hay que citarlo para poder ofrecer IIIa y IIIb.

**Las palabras de la tarjeta son propias.** Ninguna frase se copia literal, que es la regla de
derechos de autor de este repo.

### Lo que la biblioteca NO tiene — el strain de pared libre del VD

La orden de la AJ5-5 daba por aplicados en el AJ1 dos cortes y pedía que moderada y severa salieran
«de los que ya tiene la app». Censado, campo por campo:

| corte | ¿está en la app? | ¿está en la fuente? |
|---|---|---|
| **normal, más de 20 % en valor absoluto** | **sí** — `VD_STRAIN_NORMAL = -20`, aplicado en el AJ1 | **sí** — ASE 2025 de mayo (Mukherjee/Rudski, *JASE* 2025;38(3):141-186), **Tabla 1, folio 145** («>20» en valor absoluto, con la nota al pie «Absolute values and ranges for strain are shown») y el **texto del folio 159** («strain values more negative than 20% to 25% … are generally considered as normal»). **Sin columnas de varón y de mujer** |
| **leve, de 15 a 20 % inclusive** | **NO lo tenía** | **NO** — la Tabla 1 no bandea el strain y el folio 159 tampoco. Se aplica porque **la orden fija el número**, igual que el 36 mm de la AJ4-1. Queda sin cita: un corchete sobre un corte que la fuente no publica respaldaría lo que esa fuente no dice |
| **moderada y severa** | **NO los tiene** | **NO** — censado: ni `ASE25_T1` (que no tiene entrada de strain), ni el folio 145, ni el 159, ni ninguna ficha de `IND_REFS`. **No se inventó ninguno** |

La ficha `FUN-VD-007` ya lo declaraba textual antes de esta tanda: «el dueño no gradúa… es un corte
**BINARIO** —normal o por debajo de lo normal— y **no** las tres bandas de la Tabla 1».

⚠️ **La banda `[-60, 60] %` que la AJ5-6 agregó NO es un corte y va SIN CITA**, por la regla de este
repo: una banda de plausibilidad es un rango de lo medible, no un criterio. Es el mismo número que
los dos strain de la AI (`DIAST_STRAIN_BANDA`) y existe para cazar el dedazo de un orden de
magnitud, no para graduar.

### Dos premisas de la orden que la medición dio vuelta, y se reportan sin tocar nada

1. **«Los cuatro estilos de informe (Conciso, Estándar, Narrativo, CC)».** `estiloPick(c, e, n)`
   tiene **TRES** brazos. «CC» no es un estilo: es la sub-pestaña «CC / Genéticas» del Laboratorio
   y el bloque integrable de C. Congénitas, que no reescribe la oración de la mitral. El paréntesis
   se aplicó en los tres que existen.
2. **«Carpentier vive en ETE».** Vivía en **DOS** lugares: `ete_carpentier` en el ETE y
   `vm_carpentier` en el cajón de prolapso de Válvulas, con **otro vocabulario** (tres opciones, sin
   partir el III), sin sincronía entre ellos, y el segundo alimentando la frase de prolapso del
   informe firmado. Ver `docs/mapa/aj5-mitral-tipoim-carpentier.md` §2.

---

## La tanda AJ6 — NO se verificó ni se citó una fuente nueva (2026-10-24)

**Esta entrada existe para decir que no hay nada nuevo, que es un dato y no un hueco.** La tanda
AJ6 fue de **forma y redacción**: el cuerpo del informe de la tetralogía de Fallot reparada en
esquema y sin conducta, la Evidencia de esa misma sección reordenada, la pantalla de ecografía
pulmonar en cuatro columnas y dos cosas de Referencias y Config. **Ni un corte, ni un umbral, ni un
rótulo de grado, ni un folio se tocó**, así que no hubo nada que abrir.

### Lo que la tanda MOVIÓ de lugar, y de dónde venía cada cosa

| Lo que se movió | Qué fuente lo sostiene | Dónde estaba verificada |
|---|---|---|
| Los dos bloques de recomendación de la Evidencia de Fallot, que pasan **arriba** de las filas | ACC/AHA 2025 de cardiopatías congénitas del adulto, apartado 4.3.5, **folio e182** (recomendaciones 9, 10, 13 y 14) · ESC 2020 GUCH, tabla de reintervención tras reparación de la TdF, **folio e50** | La tanda «I» (22/10/2026), leídas en texto completo contra el pie impreso. **No se reabrieron.** |
| Las once notas de fila que pasan al ⓘ | las mismas dos, más los umbrales `TDF_VTDVDI_MIN` / `TDF_VTSVDI_MIN` (Baumgartner, EHJ 2021;42:563) | ídem. El texto de cada nota **no cambió una letra**: cambió dónde se lee. |
| La frase del gradiente del tracto de salida, que pasó de «(obstrucción al menos moderada: velocidad pico >3 m/s)» a «; obstrucción al menos moderada (velocidad pico >3 m/s)» | nota ᵈ de la tabla de la ESC 2020, folio e50 (`TDF_IP_ESC.vmax_min = 3`) | ídem. **El número no cambió**: cambió la puntuación. |
| El método de los volúmenes, que pasa delante de los dos valores | la regla de método de la propia app: los umbrales están validados sobre **resonancia** y la ecocardiografía 3D subestima | Ya documentada en `tdfConclusion` y en el manual (`docs/mapa/aj6-fallot-pulmon-refs.md` §AJ6-1) |
| Los cuatro grupos de la pantalla pulmonar | ICM 2026 (Volpicelli y col.) para el punto pulmón y la fórmula de Balik; los rótulos y las opciones son los del B2-E2 | La tanda R2 y el trabajo B2. **Ni un rótulo se movió**, sólo la columna donde vive. |

### Lo que se RETIRÓ del papel firmado, y qué fuente lo respalda donde sigue estando

Las tres frases de conducta que salieron del informe —«sin síntomas ni otros criterios de
reintervención por los datos cargados — seguimiento», «los volúmenes … están por debajo del umbral
de la ESC 2020» y «No consta la situación clínica, que es lo que define la indicación Clase I»—
**no se borraron de la app**: las dos primeras las dice la Evidencia con su folio (la fila de
volúmenes indexados y los dos bloques por guía) y la tercera es el renglón «Falta consignar si el
paciente está sintomático» del bloque «Lo que falta contestar». **Verificado en pantalla**, no
deducido: los dos bloques, la leyenda de que no se combinan y el bloque de faltantes están
presentes en los tres anchos medidos.

⚠️ **Y una nota que era FALSA hasta esta tanda pasó a ser cierta.** El bloque estadounidense dice
desde que nació: «El informe y la conclusión de la aplicación son DESCRIPTIVOS: estas
recomendaciones se publican acá y no en el papel firmado». El propio comentario de `_indTdFIP`
declaraba que eso no era verdad —«el módulo de Fallot reparada sigue publicando su conclusión y su
conducta en el informe firmado … queda declarado en PENDIENTES.md»—. AJ6-1 cerró ese hueco.
**Con una salvedad declarada**: la hoja del PDF de congénitas sigue imprimiendo la conducta, porque
consume `resumen`. Ver `docs/PENDIENTES.md` → **AJ6-b**.

### Lo que la biblioteca NO tiene, y por eso no se citó

Nada nuevo se buscó. Las cinco tarjetas sin entrada de Referencias que el censo de TC-502 ya
nombraba —entre ellas **`pul-balik`**, la fórmula de Balik— siguen sin entrada: crear una sería
escribir contenido clínico nuevo, que esta orden no autoriza. Sigue en PENDIENTES desde la tanda P.

---

## La tanda J — pericardio y taponamiento, constricción y VEXUS (2026-10-24)

**Tres documentos, los tres abiertos y LEÍDOS EN IMAGEN**, página por página. Ninguna cita sale de
un título, de un resumen ni de un documento de trabajo: las tablas y las figuras se renderizaron y
se miraron.

### Lo que se VERIFICÓ, con su documento, su folio y su hoja

| Documento | Dónde | Qué dice, verificado en imagen |
|---|---|---|
| **ESC 2025 de miocarditis y pericarditis** — Schulz-Menger J, Imazio M, et al., *Eur Heart J* 2025, DOI 10.1093/eurheartj/ehaf192. Original en inglés, publicación anticipada paginada 1-90: **folio impreso = hoja del PDF** | **Tabla 17, folio 62** | «Diastolic collapse of the RA» (sensibilidad 50-100 %, especificidad 33-100 %) · «Duration of diastolic collapse of the RA as a ratio of the cardiac cycle length **>0.34**» (sensibilidad >90 %, especificidad **100 %**) · «Diastolic collapse of the RV» (48-100 % / 72-100 %) · «Respiratory changes of the mitral E velocity >25 %-30 %, tricuspid E velocity >40 %-60 %» · «Inferior vena cava plethora (dilatation **>20 mm** and <50 % reduction of diameter with respiratory phases), as well as hepatic vein dilatation» (97 % / 40 %) · y «Large pericardial effusion with swinging heart». **No menciona el colapso de la aurícula izquierda ni el del ventrículo izquierdo.** |
| idem | **texto del 11.8.2, folio 62** | «The diagnosis of CTP is a clinical diagnosis based on the combination of a suggestive history, symptoms, signs, and imaging confirmation by echocardiography (Table 17)» |
| idem | **Recommendation Table 12, folio 43** | pericardiocentesis guiada por ecocardiografía, TC o fluoroscopia en el taponamiento, en la sospecha de pericarditis bacteriana o neoplásica, y en el derrame moderado a grande sintomático pese al tratamiento médico → **Clase I · Nivel C**; drenaje pericárdico quirúrgico cuando la vía percutánea no es factible o el derrame es purulento → **Clase I · Nivel C**; ventana pleuropericárdica quirúrgica en el derrame recidivante pese al tratamiento médico → **Clase I · Nivel C** |
| idem | **Recommendation Table 24, folio 64** | imagen multimodal en todo paciente con sospecha de pericarditis constrictiva → **Clase I · Nivel C**; cateterismo cardíaco para valoración hemodinámica **cuando la imagen multimodal no es concluyente** → **Clase IIa · Nivel C** |
| idem | **apartado 11.9.3, folio 63** | «Cardiac catheterization should be considered only if non-invasive multimodality imaging methods are inconclusive» · criterios de la Clínica Mayo: rebote septal o desplazamiento septal **con** e′ medial **>8 cm/s** o cociente de inversión diastólica espiratoria de la vena hepática **>0,78** (sensibilidad 87 %, especificidad 91 %; la especificidad sube al 97 % con todos los criterios y la sensibilidad baja al 64 %) · variación respirofásica mitral **>25 %** y tricuspídea **>40 %** |
| idem | **apartado 11.9.2, folio 63** | la constricción puede cursar con grosor pericárdico normal en **hasta el 20 %** de los casos |
| **Traducción de la SEC** del mismo documento, `SchulzMenger_2025_Pericardio.pdf` | **apartado 11.9.3, folio impreso 70 = hoja 71** | dice lo mismo que el original: «cociente inverso diastólico de la vena hepática en espiración **> 0,78**». **Cotejada contra la inglesa, no reemplaza a la inglesa** |
| **Material suplementario de la ESC 2025**, `ehaf192_supplementary_data.pdf` | **Figura S1, hoja 6** | el algoritmo del diferencial: «TDI mitral medial e′ >8 cm/sec» → constricción probable; «<6 cm/sec» → restricción; **nota b**: entre 6 y 8 cm/s, formas mixtas; **nota c**: annulus reversus (e′ medial > e′ lateral) y «ratio expiratory hepatic veins flow velocity/forward flow **> 0.8**»; **nota a**: la vena cava dilatada es un hallazgo de apoyo que **puede faltar con diuréticos** |
| **Beaubien-Souligny W, Rola P, Haycock K, et al.** *Quantifying systemic congestion with Point-Of-Care ultrasound: development of the venous excess ultrasound grading system.* **Ultrasound J 2020;12(1):16**, DOI 10.1186/s13089-020-00163-w. Acceso abierto, paginado 1-12 | **Figura 1, página 3** | columna **VExUS C**: grado 0 con VCI **< 2 cm**; grado 1 con VCI **≥ 2 cm** y patrones normales o leves; grado 2 con VCI **> 2 cm** y alteración severa en al menos un patrón; grado 3 con VCI **> 2 cm** y alteración severa en varios patrones. **El grado 1 usa «≥» y los grados 2 y 3 usan «>»** |
| idem | **resumen, página 1** | 145 pacientes de cirugía cardíaca, 706 valoraciones; la congestión severa así definida fue la más asociada a injuria renal aguda posterior (HR 3,69; IC 1,65-8,24; p = 0,001), asociación que se mantuvo ajustada (HR 2,82; IC 1,21-6,55; p = 0,02), con cociente de probabilidad positivo de 6,37 (IC 2,19-18,50) al ingreso a cuidados intensivos; conclusión: la combinación de marcadores **puede** identificar congestión venosa clínicamente significativa |
| **Pieske B, et al.** *How to diagnose heart failure with preserved ejection fraction: the HFA-PEFF diagnostic algorithm.* *Eur Heart J* 2019;40:3297-3317 | **folio 3303** | criterios mayores: «septal e′<7 cm/s, **or lateral e′<10 cm/s**» (menores de 75 años) y «average septal–lateral **E/e′ ratio ≥15**» |

### Lo que la biblioteca NO tiene, y por eso NO se citó

- **Welch 2014 (criterios ecocardiográficos de la Clínica Mayo)** no está. Censada la biblioteca
  por «Welch», «Mayo» y «constrictive»: cero. El cociente >0,78 y el e′ medial >8 cm/s se citan
  por la **ESC 2025, que los recoge**, tal como la orden indica.
- **No hay ninguna fuente de acceso libre que publique pasos de manejo por grado de VExUS.** El
  artículo original no los da —censado: ni una tabla ni un párrafo—. Las tres frases de conducta
  que salieron del papel firmado quedan en la Evidencia **con el chip «Criterio de EcoSmart» y sin
  corchete**: citar el artículo al lado respaldaría con una fuente verificada algo que no dice.
- **El corte de 3 mm del engrosamiento pericárdico** del selector de TC/RMC no figura en el texto
  verificado. Queda con el chip y sin cita.

### Una diferencia dentro de la MISMA guía, declarada y no resuelta en silencio

El cociente de la vena suprahepática vale **>0,78** en el texto del apartado 11.9.3 (folio 63 del
original, folio 70 de la edición de la SEC) y **>0,8** en la nota c de la Figura S1 del material
suplementario (hoja 6). La aplicación usa el **0,78**, que es el valor que trae la sensibilidad y
la especificidad, y **declara el redondeo** en tres lugares: al lado del campo, en la ficha de
Referencias y en el ⓘ de la Evidencia. Entre 0,78 y 0,80 las dos cifras de la misma guía dan
resultados distintos, y elegir una sin decirlo sería esconder la diferencia.

### Cambios de evidencia

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| Fase del colapso de la aurícula derecha | sistólico, «≥1/3 del ciclo» | **diastólico** | ESC 2025, Tabla 17, folio 62 | `87a17f9` | 24/10/2026 |
| Duración del colapso de la aurícula derecha | no existía | campo propio, corte **>0,34** del ciclo | ESC 2025, Tabla 17, folio 62 | `87a17f9` | 24/10/2026 |
| Plétora de VCI en el módulo de pericardio | >21 mm con colapso <50 % | **>20 mm** con colapso <50 % | ESC 2025, Tabla 17, folio 62 | `87a17f9` | 24/10/2026 |
| Colapsos de aurícula izquierda y ventrículo izquierdo | sin declarar | se mantienen, con chip «Criterio de EcoSmart» | la Tabla 17 **no** los menciona | `87a17f9` | 24/10/2026 |
| Aviso de confirmación invasiva de constricción | en pantalla, informe y PDF, **siempre** | sólo en Evidencia, condicionado | ESC 2025, 11.9.3 folio 63 y Rec. Table 24 folio 64 (IIa · C) | `4f081cd` | 24/10/2026 |
| Recomendación de cateterismo en la rama de criterios mixtos | en el informe firmado | retirada del papel; vive en Evidencia | idem | `4f081cd` | 24/10/2026 |
| Cociente de inversión espiratoria hepática | no existía | campo propio, corte **>0,78** | ESC 2025, 11.9.3, folio 63 (SEC folio 70) | `4f081cd` | 24/10/2026 |
| e′ lateral 10 cm/s y E/e′ 15 en constricción | sin origen declarado | chip «Criterio de EcoSmart» con su origen citado | Pieske 2019, folio 3303 | `4f081cd` | 24/10/2026 |
| Reglas de conteo de constricción | sin origen declarado | chip «Criterio de EcoSmart», sin fuente | — | `4f081cd` | 24/10/2026 |
| VCI de los grados 2 y 3 de VExUS | ≥ 20 mm | **> 20 mm** (el grado 1 sigue en ≥ 20) | Beaubien-Souligny 2020, Figura 1, página 3 | `b4ff8ec` | 24/10/2026 |
| Frases de conducta de VExUS | pantalla, informe y PDF | sólo en Evidencia, con chip «Criterio de EcoSmart» | el artículo **no** da pasos por grado | `b4ff8ec` | 24/10/2026 |

---

## La tanda «J2» — hemodinámica, cardio-oncología, amiloidosis y eco pulmonar (2026-10-24)

Siete documentos. **Cuatro se leyeron EN IMAGEN** porque son tablas o figuras maquetadas —y dos
de ellos son **escaneos de libro sin capa de texto**, donde no hay otra forma—. Ninguna frase se
copió literal: todo lo que entró a la aplicación está redactado con palabras propias, que es la
regla de derechos de autor de este repositorio.

### Reglas de folio comprobadas en esta tanda

| Documento | Regla | Comprobada en |
|---|---|---|
| García-Pavía 2021 (Eur Heart J) | folio = hoja del PDF **+ 1553** | el pie impreso de las quince hojas |
| Lyon 2022, ESC de cardio-oncología | folio = hoja del PDF **+ 4228** | el pie impreso de las hojas 15, 18, 19, 30, 32, 61 y 86 |
| ASE 2025 de corazón derecho | folio = hoja del PDF **+ 140** | el pie impreso |
| ESC 2023 de miocardiopatías (traducción SEC) | folio = hoja del PDF **− 1** | el encabezado |
| Braunwald 10.ª ed. española | folio = hoja del PDF **− 30** | el pie impreso de la hoja 405 (folio **375**), leído en imagen |
| Grossman y Baim, Tomo I | escaneo a **dos páginas por hoja**: folio 260 = hoja 143, mitad izquierda | el folio impreso en el encabezado |
| Volpicelli 2026 (Intensive Care Med) | **sin folio de revista** en la copia de la biblioteca: se cita por HOJA y por el identificador del enunciado | — |

### Lo verificado, documento por documento

| Fuente | Dónde | Qué dice |
|---|---|---|
| **Consenso de Shock Cardiogénico, SAC 2024** (Rev Argent Cardiol 2024;92 Supl 3) · `19_Pulmon_POCUS/COMPLETO-B-52.pdf` | **Tabla 1, folio 2** (hoja 10) — **EN IMAGEN** | columna del **Shock Trial**: «Criterios hemodinámicos: IC < o = 2,2 l/min y PEP >15 mm Hg». ⚠️ Es una tabla **comparativa** de cuatro definiciones, no una recomendación propia del consenso, y la unidad impresa es «l/min», sin indexar |
| **ESC/ERS 2022 de hipertensión pulmonar** (Humbert, traducción SEC) | **folio 30** (hoja 31) | tabla de valores hemodinámicos normales: «Índice cardiaco **2,5-4,0 l/min·m²**». Sólo se cita el VALOR numérico |
| **Grossman y Baim**, Cateterismo cardíaco, 8.ª ed., AMOLCA 2016 | **Tomo I, Tabla 11.2, folio 260** — **EN IMAGEN** | «Resistencia vascular sistémica **1.170 ± 270 dinas-seg-cm⁻⁵**». ⚠️ El pie declara que es la **media ± desviación estándar de 37 sujetos** sin enfermedad cardíaca demostrada (17 hombres, 20 mujeres, 47 ± 9 años), cateterizados en el Peter Bent Brigham entre 01/07/1975 y 30/06/1978: **no es un intervalo de normalidad** |
| **Braunwald**, Tratado de Cardiología, 10.ª ed. española, Elsevier 2016 | **Tabla 19-3, folio 375** | «Resistencia vascular sistémica **1.100**, intervalo **700-1.600** dina-s·cm⁻⁵» |
| idem | **Tabla 52-9 y texto del folio 1125** — **EN IMAGEN** | «Clasificaciones hemodinámicas de los pacientes con infarto agudo de miocardio», A. por exploración clínica (Killip-Kimball) y B. por monitorización invasiva (Forrester). Subgrupo III «PECP <18, IC <2,2»; subgrupo IV «PECP >18, IC <2,2». Texto: «la hipoperfusión suele hacerse clínicamente evidente cuando el índice cardíaco cae **por debajo de 2,2** l/min/m², mientras que la congestión pulmonar se percibe cuando la presión de enclavamiento **supera** las 18 mmHg». Pie: tomado de **Forrester J, Diamond G, Chatterjee K, et al. N Engl J Med 1976;295:1356** |
| **ASE 2025 de corazón derecho** (Mukherjee, JASE 2025;38(3):141-186) | **folio 162** (hoja 22) | tabla de fórmulas: `CO = [(πr²) × VTI_RVOT] × HR`; `PVR = [(Peak TR velocity / VTI_RVOT) × 10] + 0,16`; `PVR = (mPAP − PCWP)/CO`; `PCWP = [1,24 × (E/e′ mitral) + 1,9]` |
| idem | **folio 167** (hoja 27) | dos bloques de recomendaciones: evitar el informe de rutina de la PCWP, porque el E/e′ promediado o medial ya entra en la valoración diastólica estándar; y que la RVP derivada de la ecocardiografía **no se recomienda para uso de rutina** y **no sustituye** a la valoración invasiva para diagnosticar, graduar ni clasificar la hipertensión pulmonar |
| **ESC 2022 de cardio-oncología** (Lyon, Eur Heart J 2022;43(41):4229-4361) | **Tabla 3, folio 4243** — **EN IMAGEN** | definiciones de la toxicidad cardiovascular: CTRCD asintomática en tres grados, sintomática en cuatro, y la miocarditis por inhibidores de puntos de control |
| idem | **Tabla 4, folio 4246** | estratificación HFA-ICOS del riesgo basal, **por familia de fármaco** |
| idem | **Tabla 5, folio 4247** | equivalencia de antraciclinas: cocientes 1 / 0,8 / 0,6 / 10,5 / 5 y dosis isoequivalentes 100 / 125 / 167 / 9,5 / 20 mg/m². ⚠️ Derivadas de supervivientes **pediátricos**; la idarrubicina sale de un cociente estimado de eficacia antitumoral, no de datos de cardiotoxicidad |
| idem | **Tabla 12, folio 4314** | categorías de riesgo del superviviente: doxorrubicina 250-399 mg/m² riesgo alto precoz; ≥400 mg/m² riesgo muy alto |
| idem | **Figura 10, folio 4258** — **EN IMAGEN** | vigilancia con antraciclinas por riesgo. Su **pie** gradúa: en riesgo moderado el eco **debe considerarse** tras 250 mg/m² de doxorrubicina o equivalente, y en riesgo bajo **puede considerarse**; biomarcadores cada dos ciclos y dentro de los 3 meses de terminar, **IIb · C** en riesgo bajo y **IIa · C** en riesgo moderado y en riesgo bajo con ≥250 mg/m² |
| idem | **Figura 11, folio 4260** | vigilancia con anti-HER2. Su pie: en cáncer de mama precoz HER2+ de bajo riesgo, asintomático y normal a los 3 meses, el eco **puede** bajar a cada 4 meses (**IIb · C**); en enfermedad metastásica de riesgo bajo y moderado, **se recomienda** cada 6 meses tras el primer año (**I · C**) |
| idem | **Recomendaciones-tabla 26, folio 4289** — **EN IMAGEN** | «EMB should be considered to confirm the diagnosis of ICI-associated myocarditis if the diagnosis is suspected but not confirmed after cardiac imaging and biomarkers» — **IIa · C**. Nota c: se considera en el paciente inestable o cuando la RMC está contraindicada |
| idem | **Recomendaciones-tabla 41, folio 4314** — **EN IMAGEN** | «Echocardiography should be considered in asymptomatic late high-risk adult CS starting at 5 years after radiation to a volume including the heart and then every 5 years» — **IIa · C** |
| **García-Pavía 2021**, documento de posición de la ESC (Eur Heart J 2021;42:1554-1568) | **Tabla 2, folio 1558** — **EN IMAGEN** | «Unexplained LV thickness (≥12 mm) **plus 1 or 2**»: 1 = ≥2 de tres criterios cualitativos; 2 = score multiparamétrico **≥8 puntos** (espesor relativo >0,6 → 3; E/e′ >11 → 1; TAPSE ≤19 mm → 2; strain longitudinal ≤ −13 % → 1; cociente ápex/base >2,9 → 3) |
| idem | **texto del folio 1556** | «Although **not yet externally validated**, a score ≥8 points in the presence of LV wall thickness ≥12 mm in combination with amyloid deposits in an extracardiac biopsy could also be considered diagnostic» |
| idem | **folios 1558-1559** — **EN IMAGEN** | los **cuatro escenarios** del algoritmo (centellograma × proteínas monoclonales) y la **Figura 2** con los grados 0 a 3 de captación |
| **Boldrini 2020**, «Multiparametric echocardiography scores for the diagnosis of cardiac amyloidosis», JACC Cardiovasc Imaging — manuscrito aceptado | **Tabla 4, página 30** — **EN IMAGEN** | score **IWT** (espesor relativo, E/e′, TAPSE, strain, cociente ápex-base), cohorte de hipertrofia inexplicada, n = 923, AUC 0,87. ≥1 Se 98 Sp 19 · ≥2 96/35 · ≥3 94/45 · ≥4 89/61 · ≥5 82/72 · ≥6 78/79 · ≥7 67/89 · **≥8 46/98** · ≥9 36/99 · =10 25/99. ⚠️ En la misma tabla convive el score **AL**, con cuatro parámetros y otra cohorte |
| **ESC 2023 de miocardiopatías** (Arbelo, traducción SEC) | **folio 27** (hoja 28) | Tabla 6 de recomendaciones: gammagrafía con trazador óseo DPD/PYP/HMDP en la sospecha de amiloidosis por transtiretina — **I · B**. Tabla 5 de recomendaciones: RMC con contraste para el seguimiento seriado y la evaluación de la respuesta terapéutica en la amiloidosis cardíaca — **IIa · C**. **Cotejadas contra el original inglés** (`ehad194.pdf`, hoja 26): coinciden |
| **Volpicelli 2026**, «International evidence-based recommendations for point-of-care lung ultrasound — 2025 focused update», Intensive Care Med | **Figura 3, panel C, hoja 8**, y enunciado **D3_1.4, hoja 13** | síndrome intersticial **difuso**: al menos **2 zonas positivas por hemitórax** sobre un tórax anterolateral dividido en 8 zonas; cualquier otro patrón de líneas B múltiples es **focal**, y el mismo enunciado lista sus causas |
| idem | enunciados **D3_1.1** y **D3_1.3**, hoja 13 | líneas B múltiples = al menos **3 en un cuadro**; zona positiva = al menos 3 líneas B en un cuadro dentro de esa zona |
| idem | enunciados **D2_2.1** y **D2_2.2**, hoja 12 | la visualización del **punto pulmón confirma** el neumotórax; sin él, con ausencia de movimiento y de signos parenquimatosos, el neumotórax es «altamente probable». En un neumotórax **muy grande** el punto pulmón puede no verse y hay que integrar radiografía o TC |
| idem | enunciado **D6_11, hoja 19** | «V (ml) = D (mm) × 20», con D la distancia máxima entre pleura parietal y visceral en un corte transversal lateral sobre el ángulo costofrénico, en decúbito supino. **Validada en pacientes críticos bajo ventilación invasiva**; en un paciente que puede examinarse sentado, otros métodos multiplanares pueden ser más precisos. Referencia 154 = Balik M y cols., Intensive Care Med 2006 |

### Tres punteros de la orden que estaban corridos, y la fuente los corrige

1. **La Tabla 52-9 de Braunwald está en el folio 1125, no en el 1120.** Verificado en imagen,
   con el folio impreso en el pie de la hoja 1155 del PDF. El texto de contexto sobre Swan y
   Forrester está en el folio 1124.
2. **El síndrome intersticial difuso es el pie de la FIGURA 3, panel C** (hoja 8), no de la
   Figura 4: la Figura 4C, hoja 9, es la semicuantificación del **neumotórax** por la posición del
   punto pulmón. El comentario de `pulAvPatron` decía «Figura 4C … hoja 8» desde el R2 —la hoja
   estaba bien y el número no—. **Ningún corte se movió**: el «≥2 zonas por hemitórax» es el mismo.
3. **El enunciado que dice que el punto pulmón CONFIRMA el neumotórax es el D2_2.1**, no el
   D2_2.2; el D2_2.2 es la salvedad del neumotórax muy grande. Los dos están en la hoja 12.

### Lo que NO se pudo citar, y por eso no se citó

- **Forrester 1976 no está en la biblioteca.** Se cita **como lo cita Braunwald**, que lo
  reproduce en su Tabla 52-9, y la entrada del registro lo declara: no como fuente primaria.
- **El índice cardíaco NO figura en la tabla de fórmulas del folio 162** de la ASE 2025. Esa
  tabla publica el gasto cardíaco, la resistencia pulmonar y la presión capilar. Dividir el gasto
  por la superficie corporal es la **definición** del indexado, no una fórmula publicada, así que
  esa línea de la Evidencia va **sin corchete**.
- **Las recomendaciones del folio 167 de la ASE 2025 no llevan clase ni nivel**: ese documento no
  usa esa escala. Escribírselas sería inventarlas.
- **Grossman y Braunwald son libros de texto**: no publican clase ni nivel de recomendación.
- **El «2,2 o menos» del consenso argentino vive en una columna COMPARATIVA** de su Tabla 1, no en
  una recomendación propia de ese consenso. Se cita sin clase ni nivel.
- **El consenso de ecografía pulmonar de 2026 no publica clase ni nivel.** Sus enunciados llevan
  **grado de acuerdo entre panelistas**, no la escala I / IIa / IIb / III. Por eso **no se creó una
  sección de Evidencia** para la ecografía pulmonar: sería una sección vacía o, peor, una con
  clases inventadas. La ficha de Referencias lo dice.
- **El reparto en zonas de la aplicación no es el del consenso**: pregunta TRES por hemitórax y la
  fuente divide el tórax anterolateral en CUATRO por lado. Va con el chip «Criterio de EcoSmart».
- **«Reevaluar en 3-6 sem» de la fila anti-HER2** no se encontró en el pie de la Figura 11 ni en
  ninguna tabla de recomendaciones. **No se tocó**, porque la orden no lo nombra: queda declarado.

### Cambios de evidencia

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| Perfil con índice cardíaco bajo y RVS baja | «GC bajo con RVS baja — **considerar shock mixto/distributivo**» | los **dos números**, sin etiqueta ni conducta | ninguna fuente de la biblioteca cuelga ese diagnóstico de esa combinación | `071c816` | 24/10/2026 |
| Perfil distributivo / vasodilatado | sin declarar su origen | se mantiene, con el chip «**Criterio de EcoSmart**» | el corte de 800 sale de `_rvsBanda`, escala de la casa | `071c816` | 24/10/2026 |
| Índice cardíaco — de dónde sale cada número | sin declarar | globo ⓘ con las tres fuentes y sus folios | SAC 2024 Tabla 1 folio 2 · ESC/ERS 2022 folio 30 · Braunwald folio 1125 | `071c816` | 24/10/2026 |
| Resistencia vascular sistémica — referencia | sin declarar | globo ⓘ con las **dos** referencias y la salvedad de los 37 sujetos | Grossman Tabla 11.2 folio 260 · Braunwald Tabla 19-3 folio 375 | `071c816` | 24/10/2026 |
| Presión capilar y resistencia pulmonar estimadas | sin declarar qué dice la guía sobre informarlas | Evidencia con las dos recomendaciones del folio 167, **sin clase ni nivel** | ASE 2025, folio 167 | `ca67b14` | 24/10/2026 |
| Seguimiento tras radioterapia torácica | «Eco a los 5 años post-RT. Eco a los 10 años post-RT» | «**desde los 5 años y luego cada 5 años**», con clase y nivel | ESC 2022, Recomendaciones-tabla 41, folio 4314 (**IIa · C**) | `e117e82` | 24/10/2026 |
| Plazo tras caída de FEVI con antraciclinas | «eco en **2-4 sem** y graduar la CTRCD…» | «graduar la CTRCD…», **sin fecha** | no figura en la guía | `e117e82` | 24/10/2026 |
| Biopsia endomiocárdica en miocarditis por inmunoterapia | fuera de la aplicación (la retiró el R2-E6) | en **Evidencia**, con clase y nivel | ESC 2022, Recomendaciones-tabla 26, folio 4289 (**IIa · C**) | `2f1e721` | 24/10/2026 |
| Score de amiloidosis, tramo 5-7 | «🟡 Score **INTERMEDIO**» | el puntaje y su **rendimiento en ese corte** | no tiene fuente; el rendimiento es de Boldrini 2020, Tabla 4, pág. 30 | `4a29caa` | 24/10/2026 |
| Score de amiloidosis, tramo 1-4 | «🟢 Score **BAJO** con HVI» | idem | no tiene fuente; además, con ≥8 la sensibilidad es del 46 %, así que un puntaje bajo **no descarta** | `4a29caa` | 24/10/2026 |
| Validación y rendimiento del score | «no tiene validación externa» en una nota | globo ⓘ que además dice que lo alto es la **especificidad** (98 % con ≥8), no un valor predictivo | García-Pavía 2021 folio 1556 · Boldrini 2020 Tabla 4 | `4a29caa` | 24/10/2026 |
| Algoritmo diagnóstico de amiloidosis | sólo en el módulo de la pestaña | **Evidencia** con los cuatro escenarios y las dos recomendaciones graduadas | García-Pavía 2021 folios 1558-1559 · ESC 2023 folio 27 (**I · B** y **IIa · C**) | `56046fe` | 24/10/2026 |
| Criterios de eco pulmonar | sin ficha de Referencias | ficha propia, cada criterio con su enunciado y su hoja | Volpicelli 2026, enunciados D2_2.1, D2_2.2, D3_1.1, D3_1.3, D3_1.4 y D6_11 | `5a8f04c` | 24/10/2026 |
| «Líneas B aisladas: hallazgo focal, puede ser inespecífico» | retirada del informe por el AJ2 | en la **ficha**, con su fuente: el D3_1.4 llama focal a ese patrón y lista sus causas | Volpicelli 2026, D3_1.4, hoja 13 | `5a8f04c` | 24/10/2026 |
| Síndrome intersticial difuso — atribución | «pie de la Figura 4C, hoja 8» | «pie de la **Figura 3, panel C**, hoja 8» | el pie de esa hoja es «Fig. 3 Techniques…» | `5a8f04c` | 24/10/2026 |

---

## La tanda «G» — el posoperatorio de cirugía cardíaca (2026-10-24)

### Lo verificado EN IMAGEN sobre el PDF original de la biblioteca

| Documento | Archivo | Dónde | Qué dice, literal |
|---|---|---|---|
| **Unic-Stojanovic D, Koster A, Erdoes G, Milojevic M.** «Vasoplegic syndrome in cardiac surgery: bridging therapeutic gaps with best practices and future research». *Interdiscip CardioVasc Thorac Surg* 2025;**40(4):ivaf075** | `22_Hemodinamica_avanzada/ivaf075.pdf` | **hoja 1 de 4** (el artículo se pagina por su identificador, no lleva folio impreso) | *«While various definitions exist, they generally agree on core diagnostic criteria: a mean arterial pressure (MAP) <65 mmHg along with a cardiac index >2.2 l/min/m² and an SVR <800 dynes·s/cm⁵.»* Y: *«Elevated lactate levels and the absence of infection are also frequently considered diagnostic clues»* — **sin cifra de lactato** |
| **Busse LW, Barker N, Petersen C.** «Vasoplegic syndrome following cardiothoracic surgery — review of pathophysiology and update of treatment options». *Crit Care* 2020;**24:36** | `22_Hemodinamica_avanzada/s13054-020-2743-8.pdf` | **página 1 de 11** (el pie impreso dice «Page N of 11») | *«…typically is considered when shock occurs within 24 h of CPB in the setting of a cardiac index (CI) is greater than 2.2 L/kg/m² and SVR less than 800 dyne s/cm⁵.»* **NO nombra la PAM**, y la unidad del índice sale impresa con una **errata**: «L/kg/m²» por L/min/m² |
| **Nicoara A, Skubas N, Ad N, et al.** (ASE / SCA / STS) «Guidelines for the Use of Transesophageal Echocardiography to Assist with Surgical Decision-Making in the Operating Room». *J Am Soc Echocardiogr* 2020;**33(6):692-734** | `14- ETE/TEE-Surgical-Decision-Making_June2020.pdf` | **folio = hoja + 691**, comprobado en el pie impreso de las hojas 1, 10, 25 y 26 | **§3.1.5 «Postprocedure Assessment. Mitral Valve Repair» y su Tabla 3, folio 701**; **§4.2 «Postprocedure Assessment» de la cirugía de revascularización, folio 716**, con su **Tabla 8 en el folio 707**; y la **Figura 12, folio 716**, «Post-ECMO TEE Imaging», de ocho vistas |
| **Bora V, Pulijal SV.** «Transesophageal Echocardiography in Critical Care». *Curr Pulmonol Rep* 2024;**13:152-172** | `14- ETE/s13665-024-00351-2.pdf` | **folio 152** (primera página) | lista las situaciones en que el ETE es instrumental, entre ellas las **complicaciones tras cirugía cardíaca** y el taponamiento |
| **ESC 2025 de miocarditis y pericarditis** (ehaf192) | `07_Pericardio/___25_Myocarditis_and_Pericarditis.pdf` | **§11.3, folio 58**; **§11.3.1, folio 59**; **Recommendation Table 22, folio 59** | el síndrome post-lesión cardíaca se diagnostica con **al menos DOS de cinco** criterios; su Tabla 22 publica cinco recomendaciones con clase y nivel |

### Lo REUSADO sin releer, porque ya estaba verificado en este archivo

- **Consenso de Shock Cardiogénico, SAC 2024** — Tabla 1, folio 2, columna comparativa del *Shock
  Trial*: «IC ≤ 2,2 y PEP > 15». Es una tabla **comparativa de cuatro definiciones**, no una
  recomendación propia, y su unidad sale impresa **sin indexar**.
- **ESC/ERS 2022 de hipertensión pulmonar** — las definiciones (PAP media > 20 mmHg, poscapilar
  con PCP > 15, RVP > 2 UW).
- **Volpicelli 2026**, enunciado **D6_11, hoja 19** — el volumen del derrame pleural y sus límites.

### La Recommendation Table 22 (ESC 2025, folio 59), leída en imagen

| Recomendación | Clase | Nivel | ¿La publica la app? |
|---|---|---|---|
| Tratamiento antiinflamatorio para acelerar la remisión y reducir recurrencias | **I** | **B** | sí, con el síndrome diagnosticado |
| Antagonistas de la interleucina 1 en el síndrome **refractario** | **I** | **B** | sí, con el síndrome diagnosticado |
| Aspirina en dosis alta como primera opción en la pericarditis **posterior al infarto** | I | C | **NO**, y se declara por qué: no es el posoperatorio de cirugía cardíaca |
| **Colchicina** 48 a 72 h **antes** de la cirugía, por un mes, para prevenirlo | **IIa** | **A** | sí, **siempre**: es la única fila que habla del paciente antes de que el síndrome aparezca |
| Seguimiento cuidadoso para descartar la evolución a constricción | **IIa** | **C** | sí, con el síndrome diagnosticado |

### Lo que NO tiene fuente, censada la biblioteca, y lleva el chip

| Corte o texto | Por qué no tiene fuente |
|---|---|
| **Precarga suficiente: PCP de 12 a 18 mmHg** | ninguna de las fuentes de este módulo publica esa banda. El SAC 2024 publica «PEP > 15» **dentro de una definición de shock**, que no es un rango de precarga adecuada |
| **Grados del derrame pleural por tamaño** (< 1 cm / 1-3 / > 3) | ninguna fuente de este módulo gradúa el derrame pleural por tamaño. **No se retiran**: describen el tamaño |
| **Partición de la falla del VD** en «poscarga» y «contractilidad» | ninguna fuente cuelga esos dos nombres de ese umbral. El **número** (20 mmHg) sí es la definición de HP de la ESC/ERS 2022 |
| **«Patrón detectado (orientativo)»** y **«Según la cirugía, también mirar…»** | cómo se COMBINAN las bandas y qué conviene mirar según la cirugía son decisiones de la aplicación |

### Una premisa de la orden era FALSA, y está medida

La orden decía que **«hoy la app usa IC ≥ 2,2»** para la vasoplejia. **No es así.** `_icBanda`
llama «bajo» a todo lo que sea **2,2 o menos**, así que `!icBajo` ya era exactamente «IC > 2,2»,
que es lo que publican los dos artículos. Medido en el borde: con IC 2,20 exacto la app **no**
ponía la etiqueta ni antes ni ahora. **No se movió ningún corte de índice cardíaco.** Lo mismo con
la RVS: `rvsBaja` ya era «< 800» sobre el valor **sin indexar**, y el SVRI del PiCCO ya se
desindexaba por la superficie corporal del estudio.

### Cambios de evidencia

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| **Vasoplejia — criterios** | «RVS baja sin IC bajo», **sin mirar la PAM** | **PAM < 65 + IC > 2,2 + RVS < 800 sin indexar**; sin PAM no hay etiqueta | Unic-Stojanovic 2025, ivaf075, hoja 1 (el PAM < 65 sale **sólo** de ahí) y Busse 2020, Crit Care 24:36, pág. 1 | `66d4889` | 24/10/2026 |
| **Vasoplejia — cómo se rotula** | etiqueta a secas, con el mismo peso que «taponamiento» | **«definición PROPUESTA»**, declarando que las dos fuentes son un editorial y una revisión y que no hay definición universal | las dos fuentes lo dicen en su propio texto | `66d4889` | 24/10/2026 |
| **Grados del derrame pleural** | sin declarar su origen | se mantienen, con el chip «**Criterio de EcoSmart**» | ninguna fuente de este módulo los publica | `66d4889` | 24/10/2026 |
| **Volumen del derrame pleural en el POP** | sin cita en esa pantalla | el globo ⓘ `pul-balik`, **reusado** y no copiado | Volpicelli 2026, enunciado D6_11, hoja 19 | `66d4889` | 24/10/2026 |
| **Pie del cuadro del VD del POP** | declaraba «**VD/VI 0,9**» con el número a mano, mientras las filas de arriba imprimían «≥1.0» | sale de `TEP_VDVI_DILAT_MIN` | ESC 2019 de TEP, folio e17 (el corte **no se movió**) | `66d4889` | 24/10/2026 |
| **Conducta del derrame pleural** | «Considerar drenaje…» / «Vigilancia — reevaluar en 24 h» **en la pantalla** | **en la Evidencia**, rotulada «Criterio EcoSmart», diciendo que depende además del débito y del cuadro clínico | esa conducta colgaba de una graduación sin fuente | `6d62194` · `b42cfbf` | 24/10/2026 |
| **Patrón hemodinámico del POP** | en la hoja del PDF (con las cinco preguntas) y en el EN SUMA | **sólo en la pantalla**, con el chip y un aviso de que no viaja al papel | el informe y el papel firmado del POP son descriptivos | `6d62194` | 24/10/2026 |
| **EN SUMA del POP** | «PostCEC CABG — hora 8 h — **Patrón: Sin patrón de bajo gasto…** — IC 2.18 — bajo gasto.» (negaba y afirmaba el bajo gasto en la misma oración) | «PostCEC CABG — hora 8 h — IC 2.18 L/min/m² — bajo gasto.» | — | `6d62194` | 24/10/2026 |
| **Hoja PostCEC del PDF** | sin PAM, sin PAD, sin PAP, sin gradiente transpulmonar y sin RVP | los cinco, como dato medido, **sin banda** | son los números que el esquema publica | `6d62194` | 24/10/2026 |
| **Lactato** | no existía | campo opcional que la app **no interpreta** y que el papel publica como dato | ninguna fuente de este módulo publica un corte aplicable | `99a7d36` · `6d62194` | 24/10/2026 |
| **Falla del VD — partición por PAP** | no existía | «por poscarga» por encima de 20 mmHg y «del propio VD» por debajo, con el chip | el **número** es la definición de HP de la ESC/ERS 2022; la **partición** no tiene fuente | `163bda9` | 24/10/2026 |
| **Evaluación tras cirugía mitral y tras revascularización, y vistas tras ECMO** | no estaban en la aplicación | en la **Evidencia**, **sin clase y sin nivel**, declarando que esa guía no usa esa escala | Nicoara 2020, folios 701, 707 y 716 | `b42cfbf` | 24/10/2026 |
| **Síndrome post-lesión cardíaca** | no estaba en la aplicación | cuestionario de cinco criterios y cuatro recomendaciones graduadas | ESC 2025, §11.3 folio 58, §11.3.1 y Tabla 22 folio 59 | `b42cfbf` | 24/10/2026 |
| **Ficha de Referencias del POP** | no existía | dieciséis filas, cada una con su fuente y su folio; cuatro con chip | ver la tabla de arriba | `3d54c09` | 24/10/2026 |

---

## La tanda A — textos de Evidencia y Referencias (2026-10-26)

**Esta tanda NO cambió ningún dato clínico.** Ni un corte, ni un umbral, ni una clase, ni un
nivel, ni una tabla, ni un folio. No abrió ni cerró ninguna fuente, y **no leyó ningún PDF**: su
orden acota el cambio a lo que se lee en la pantalla de Evidencia y en las fichas de Referencias,
y todo lo que se movió salía ya escrito y verificado por las tandas que sí leyeron los originales.
Lo que hizo fue **mover** texto —al globo ⓘ, a la bibliografía de la sección o a este archivo— y
**acortar** sin perder el dato. Las cuatro superficies firmadas quedaron idénticas, medido con
A/B sobre catorce escenas.

### Las notas de trabajo que salieron de la pantalla, textuales

La regla R1 de la orden dice que las notas de trabajo y las reservas internas no van en pantalla.
Quedan acá, **palabra por palabra como estaban**, porque son el registro de método de cada
sección y la próxima tanda que toque esos textos las necesita.

**«El informe y la conclusión de la aplicación son DESCRIPTIVOS: estas recomendaciones se publican
acá y no en el papel firmado.»** — estaba en el bloque de recomendaciones de **OCHO** secciones:
**Fallot reparada**, **derrame pericárdico**, **constricción**, **cardiotoxicidad**,
**amiloidosis**, **posoperatorio**, la **aorta ascendente de la bicúspide** y **«Aorta torácica —
dilatación y aortopatía»** (`_indAo`), que apareció al final de la tanda —son dos secciones
distintas con la misma nota y el commit A-2 cerró una sola—. Sigue siendo verdad y sigue siendo la
regla de producto de la aplicación; lo que dejó de hacer es ocupar un renglón en ocho secciones.

**Derrame pericárdico**, además: «El módulo de la pestaña lista los signos presentes y no concluye
taponamiento.» — hoy en el ⓘ de la sección.

**Constricción**, además: «Desde el 24/10/2026 el módulo ya no pide confirmación invasiva en la
pantalla, en el informe ni en el PDF — la pedía siempre, y la guía la condiciona.» Es el registro
del commit AJ7-4a y vive acá.

**VExUS**: «No hay clase ni nivel de recomendación: la fuente es un artículo original de
desarrollo de la graduación, no una guía de práctica clínica, y no los publica. Escribirlos sería
inventarlos.» — hoy en el ⓘ de la sección, porque explica **por qué algo no tiene fuente** y eso
la regla R1 manda al globo y no acá solo. Y: «Estas tres frases se publicaban hasta el 24/10/2026
en la pantalla, en el cuerpo del informe firmado y en la hoja del PDF. Hoy viven sólo acá.» — es
el registro del commit J-5, y queda sólo en este archivo.

**Perfil hemodinámico**: «No llevan clase ni nivel de recomendación: ese documento no usa esa
escala.» · «Se cita como la reproduce este libro de texto y no como fuente primaria: el artículo
original de 1976 no está en la biblioteca de este repositorio. No publica clase ni nivel.» ·
«Sin clase ni nivel: ese documento no los publica.» Las tres explicaban por qué no hay escala, y
las tres están hoy en el ⓘ de la sección, refundidas en una sola línea que nombra **los tres
motivos distintos**: la guía de corazón derecho no usa esa escala, Grossman y Braunwald son libros
de texto, y el «2,2 o menos» del consenso argentino vive en una columna comparativa de su Tabla 1.

**Amiloidosis**: «Cotejadas contra el original inglés de esa guía: coinciden en sentido, clase y
nivel.» — es una nota de **verificación** de la tanda J2 sobre las dos recomendaciones de la guía
europea de miocardiopatías (folio 27), no una afirmación clínica, y queda sólo acá.

**Posoperatorio**: «Es una medida PREOPERATORIA: se publica acá porque es la única de esa tabla que
habla del paciente de cirugía cardíaca antes de que el síndrome aparezca.» — es la justificación de
por qué la colchicina está en esta sección; hoy en el ⓘ. · «La guía ASE / SCA / STS 2020 no usa la
escala de clase y nivel de las guías europeas: publica tablas de puntos clave y figuras de
estrategia de imagen. Lo suyo se publica sin clase y sin nivel, y no se le inventa ninguna. Lo que
lleva el rótulo «Criterio EcoSmart» no tiene fuente y lo dice.» — refundida en una línea corta en
pantalla y completa en el ⓘ. · «Los patrones hemodinámicos de este módulo y la etiqueta de
vasoplejia NO entran en esta sección: los primeros no tienen fuente y la segunda es una definición
de dos artículos que no son guías, publicada en la ficha de Referencias.» — hoy en el ⓘ.

**Ficha del posoperatorio**, pie: «Las dos fuentes de la vasoplejia no son guías y ninguna publica
una definición universal: una es un editorial y la otra una revisión.» · «La RVS se compara SIN
INDEXAR. Los dos artículos usan la resistencia sin indexar y ninguno usa el índice, así que el SVRI
del PiCCO se divide por la superficie corporal del estudio antes de comparar. Sin peso ni talla no
hay superficie, la resistencia queda sin calcular y no hay etiqueta.» · «El informe y el PDF del
posoperatorio son descriptivos: publican lo medido y lo observado. El patrón, las cinco preguntas
y las conductas no viajan al papel firmado.» — las tres en el ⓘ del pie; en pantalla queda una
línea, la que califica la etiqueta clínica («definición propuesta»).
Y: «Censada la biblioteca: ninguna de las fuentes de este módulo publica esa banda.» — hoy en el ⓘ
de la fila de la precarga, que es donde explica por qué esa banda no tiene fuente.

**Ficha de ecografía pulmonar**: «…así que esta ficha no escribe ninguna: **hacerlo sería
inventarla**. Por el mismo motivo la aplicación no abre una sección de Evidencia para la ecografía
pulmonar.» — es la reserva interna que la orden manda retirar. El hecho que la sostiene —que ese
consenso no publica clase ni nivel y que sus enunciados llevan grado de acuerdo entre los
panelistas— sigue en el ⓘ de la ficha.

### Lo que NO se pudo mover sin perder un dato, y por eso quedó como estaba

- **La leyenda de los corchetes del panel** («[n] numera las citas DENTRO de cada sección: el [1]
  de una sección no es el mismo documento que el [1] de otra. Cada sección lleva su bibliografía
  al pie.») **no se tocó.** La regla R1 la nombra entre las notas a retirar, pero el comentario
  que la puso ahí dice, y tiene razón, que es el reparo de un número que cambió de significado: la
  numeración por sección hace que el [1] de la aórtica y el [1] de la pulmonar sean documentos
  distintos en el mismo panel del mismo paciente, y un médico que compare corchetes entre
  secciones se equivoca. Son dos renglones y ya son la versión corta. **Reportado, no aplicado.**
- **El criterio de cada sección (`guia.txt`) no puede quedar vacío.** `_indGuiaHTML` publica
  «[criterio no cargado]» en rojo cuando lo está, así que en la sección de la conclusión de la
  bicúspide —de donde salió la línea de umbrales duplicada— hubo que escribir una línea que
  remite a la sección que la publica, con su tabla y su folio. Es una frase de navegación, no
  clínica, y es el único texto nuevo de la tanda.

### Cambios de evidencia

| Dato | Antes | Ahora | Fuente | Commit | Fecha |
|---|---|---|---|---|---|
| **Orden de las ocho Evidencias compactas** | Fallot y las otras siete publicaban las recomendaciones **arriba** de la tabla de datos (inversión del AJ6-2) | el orden de las otras siete secciones del panel: datos → lo que falta → recomendaciones → teoría → bibliografía | decisión de Maicol, regla R5 de la orden | `c6e65d0` | 26/10/2026 |
| **Fallot — citas de las siete recomendaciones** | «(recomendación 9 del apartado 4.3.5, folio e182)» y «(misma tabla, folio e50)» **en cada fila** | una línea de fuente al final de cada bloque; los números de recomendación, el apartado y las notas ᵈ/ᵉ/ᶠ en el ⓘ | ACHD 2025 folio e182 · guía europea de congénitas folio e50 (**sin cambio**) | `c6e65d0` | 26/10/2026 |
| **Fallot — cortes de fracción regurgitante** | el 25 % de la estadounidense y el 40 % de la europea salían **tres veces**: en el ⓘ de su fila, en el criterio y en la nota del criterio | una vez, en el ⓘ de su propia fila, al lado del dato del paciente | las dos guías (**sin cambio**) | `c6e65d0` | 26/10/2026 |
| **VExUS — «Resumen, página 1»** | en las **cinco** líneas del artículo | una vez, al final del bloque | Ultrasound J 2020, resumen pág. 1 (**sin cambio**) | `c6e65d0` | 26/10/2026 |
| **Constricción — «Recommendation Table 24, folio 64»** | en las **tres** líneas | una vez, al final del bloque | ESC 2025 de pericardio, folio 64 (**sin cambio**) | `c6e65d0` | 26/10/2026 |
| **Amiloidosis — las dos recomendaciones graduadas** | en el bloque **plegado** y otra vez en «Ver detalle» | una vez y **visibles**, con su Clase I · Nivel B y su Clase IIa · Nivel C | guía europea de miocardiopatías, Tabla 6 y Tabla 5, folio 27 (**sin cambio**) | `c6e65d0` | 26/10/2026 |
| **Amiloidosis — criterio ecocardiográfico y «no validado externamente»** | en el criterio de la sección **y** en el ⓘ de las tres primeras filas | sólo en el ⓘ de la fila que le corresponde | Tabla 2 folio 1558 · folio 1556 (**sin cambio**) | `c6e65d0` | 26/10/2026 |
| **Cardiotoxicidad — las dos Clase IIa · Nivel C** | un párrafo cada una, con la nota al pie de la tabla adentro | **una línea** cada una; la nota al pie, los números de tabla y los folios en el ⓘ | Recomendaciones-tabla 41 folio 4314 · tabla 26 folio 4289 (**sin cambio**) | `c6e65d0` | 26/10/2026 |
| **Posoperatorio — los cinco criterios diagnósticos** | enumerados en la línea del bloque, **además** de una fila por criterio y otra vez en «Ver detalle» | una fila por criterio; la línea del bloque sólo cuenta cuántos se cumplen | ESC 2025, §11.3.1 folio 59 (**sin cambio**) | `8564981` | 26/10/2026 |
| **Posoperatorio — la colchicina preoperatoria** | Clase IIa · Nivel A **más** la justificación de por qué está en esta sección | **se mantiene**, Clase IIa · Nivel A, 48 a 72 h antes; la justificación en el ⓘ | ESC 2025, Tabla 22 folio 59 (**sin cambio**) · **decisión del médico** | `8564981` | 26/10/2026 |
| **Derrame — las tres condiciones de la pericardiocentesis** | enumeradas en la recomendación **y** una fila por condición | una fila por condición; la recomendación sólo cuenta cuántas se cumplen | ESC 2025, Recommendation Table 12 folio 43 (**sin cambio**) | `8564981` | 26/10/2026 |
| **Hemodinámica — «qué informar»** | el mismo texto en la caja, en el criterio en negrita y en «Ver detalle», con «folio 167» en cada línea | una vez, con una línea de fuente | guía de corazón derecho, folio 167 (**sin cambio**) | `8564981` | 26/10/2026 |
| **Hemodinámica — fila del perfil de Forrester** | «Requiere IC + PCP estimada» aunque el dato que faltara fuera **uno solo** | nombra el que falta: «falta la presión capilar pulmonar estimada» o «falta el índice cardíaco» | — (no es un dato de guía) | `8564981` | 26/10/2026 |
| **Bicúspide — umbrales quirúrgicos** | la misma línea en la sección de la **conclusión** y en la de la **aorta ascendente** | una vez, en la de la aorta ascendente, que trae los diámetros que la sostienen; **con su folio**, que antes vivía sólo en la copia que se retira | ESC 2024, Tabla 68 folio 119 (**sin cambio**) | `8564981` | 26/10/2026 |
| **Bicúspide — «(ESC 2024, Tabla 68, folio 119)»** | en las **cuatro** recomendaciones | una vez al final del bloque; la segunda fuente de la cuarta fila (apartado 7.4, folio 4660) en el ⓘ | ESC 2024 folio 119 · ESC/EACTS 2025 folio 4660 (**sin cambio**) | `8564981` | 26/10/2026 |
| **Ficha del posoperatorio — columna «Fuente»** | autor, revista, año, hoja, página, folio, apartado y aclaraciones en una sola celda | «autor, revista, año» en una línea; el resto en el ⓘ de cada una de las dieciséis filas | las mismas dieciséis fuentes (**sin cambio**) | `c40df82` | 26/10/2026 |
| **Ficha del posoperatorio — nombres del código** | `UMBRAL_TAPSE_NORMAL`, `TEP_VDVI_DILAT_MIN` y `RVP_ELEVADA_UW` **impresos en pantalla** | el valor y su fuente en palabras de lector | ESC 2019 de TEP folio e17 · ESC/ERS 2022 (**sin cambio**) | `c40df82` | 26/10/2026 |
| **Ficha del VD — banda de disfunción leve del strain** | la celda repetía «de 15 a 20 %» | dice **«Decisión de la aplicación»**; los folios 145 y 159 pasan al ⓘ | la banda **no tiene fuente**, y eso no cambia | `c40df82` | 26/10/2026 |
| **Tabla «Monitoreo recomendado» de Cardio-Oncología** | diez palabras mal escritas, dos de ellas con «anos» por «años» | corregidas; y en las otras dos tablas, sólo el calendario que duplica esa fila y la cabecera | ninguna cita en otro idioma ni ningún texto de fuente se tocó | `4f17e36` | 26/10/2026 |
| **Sello de ejemplo del manual** | `v20260916-0227`, un sello real de hace seis semanas, al lado del formato | sólo el formato neutro `vAAAAMMDD-HHMM` | — | `4f17e36` | 26/10/2026 |
| **Catorce mayúsculas de en medio que quedaron en el primer barrido** | el censo las midió sobre los **comentarios** del código y dio 29 falsos positivos | censadas sacando los comentarios antes de extraer las cadenas: quedaban catorce, y hoy cero | regla R3 | commit A-5 | 27/10/2026 |
| **El ⓘ del posoperatorio** | publicaba los localizadores de **todas** las cirugías | cada línea se emite con la **misma condición** que su línea visible: con «valvular» cargada ya no aparece el folio 716 de la revascularización | lo cazó TC-534 (F9) | commit A-5 | 27/10/2026 |

---

## La tanda B — espejos en vivo y el dueño único de la PAM (2026-10-27)

**NO HAY NINGUNA FUENTE NUEVA, Y NO ES UN OLVIDO.** Esta tanda cambió *cuándo* se repinta un
campo que lee otra pestaña y *de cuál de las tres fuentes* sale la presión arterial media. No
movió un corte, un umbral, un rótulo de grado, una clase, un nivel, una tabla ni un folio, y lo
midió por dos caminos: las nueve combinaciones de PAM dan `popPatron()`, la hoja del
posoperatorio, el informe y el EN SUMA **idénticos** al árbol anterior, y el censo de campos
sale con el mismo total.

### Cambios de evidencia

| Qué | Antes | Después | Fuente |
|---|---|---|---|
| — | — | — | **ninguno** |

### Lo único que se escribió, y de dónde sale

| Texto nuevo | Dónde | Qué lo respalda |
|---|---|---|
| «PAM en uso … · difiere de la …» | pantalla, en Hemodinámica y bajo la PAM del Swan | **nada clínico**: es una comparación aritmética. «Difiere» = valores distintos **después de redondear al mmHg que se muestra**. No hay umbral, y el pedido prohibía inventarlo |
| «medida por catéter (Swan-Ganz)» · «tipeada en Hemodinámica» · «calculada de PAS y PAD del Doppler aórtico» | el mismo aviso | rótulos de **procedencia**, no de criterio |

⚠️ **Los dos rótulos que SÍ salen al papel no se tocaron.** `popPatron` y `popEsquema` publican
«medida (Swan-Ganz)» y «de Hemodinámica», y la hoja del posoperatorio del PDF los imprime: están
en `PAM_FUENTE_LBL` letra por letra como estaban. Los largos de arriba son de pantalla y no
entran al informe, al EN SUMA, al PDF ni al PPT.

⚠️ **La precedencia de las tres PAM es una DECISIÓN DE MAICOL, no una guía.** Ninguna fuente de
la biblioteca publica un orden de preferencia entre una PAM medida por catéter, una tipeada y
una calculada de PAS y PAD. Si algún día se publica en el panel de Evidencia, el marcador que le
corresponde es `ecosmart`, no una cita.

## La tanda E — Carpentier, tricúspide, strain del VD y las dos tablas de la orejuela (2026-10-27)

### Las DOS fuentes nuevas, VERIFICADAS CONTRA EL PDF ORIGINAL

⚠️ **Esta tanda SÍ abrió los dos PDF** (la orden lo autorizaba en el punto 4e) y las **catorce
filas coinciden exactamente** con las que la orden dictaba. No hubo ni una discrepancia, así que
**no corresponde la nota «leídas en imagen por Cowork»** que el 4e dejaba como alternativa: lo que
corresponde es «verificadas contra el documento original el 27/10/2026».

| Documento | Dónde está | Qué se leyó | Hoja / folio |
|---|---|---|---|
| Abbott, **Amplatzer Amulet Left Atrial Appendage Occluder**, instrucciones de uso, aprobación FDA **P200049** (2021) | `23_Orejuela_izquierda/Abbott_Amulet_IFU_FDA-P200049_2021.pdf` | **Apéndice A, Tabla 2 — «Sizing chart»**. Sus tres columnas: «Landing Zone Width Xa», «Distance from Orifice Y», «Device Size (Lobe Diameter)». Ocho filas | hoja **19** de 27 · folio **15** (comprobado en el pie impreso) |
| Boston Scientific, **WATCHMAN FLX Pro**, instrucciones de uso **52212467-01 rev. A** (2025-09) | `23_Orejuela_izquierda/BSC_Watchman_FLX_Pro_IFU_52212467-01A_2025-09.pdf` | **Tabla 78 — «WATCHMAN FLX Pro Device Selection»**. Su columna: «Max LAA Ostium Width and/or Deployed Closure Device Diameter (mm)». Seis filas, más la nota al pie de la profundidad | hoja **26** de 32 |

**Amulet — Tabla 2, las ocho filas, en mm:**

| Tamaño | Zona de anclaje | Distancia desde el orificio |
|---|---|---|
| 16 | 11,0 a 13,0 | ≥ 10 |
| 18 | 13,0 a 15,0 | ≥ 10 |
| 20 | 15,0 a 17,0 | ≥ 10 |
| 22 | 17,0 a 19,0 | ≥ 10 |
| 25 | 19,0 a 22,0 | ≥ 12 |
| 28 | 22,0 a 25,0 | ≥ 12 |
| 31 | 25,0 a 28,0 | ≥ 12 |
| 34 | 28,0 a 31,0 | ≥ 12 |

⚠️ **El símbolo de la segunda columna es un «mayor o igual» de la fuente Symbol (U+F0B3)**, no el
U+2265 de Unicode. La extracción de texto plano devuelve « 10» y « 12» sin el signo, así que una
lectura por `pdftotext` publicaría la distancia como si fuera un valor exacto. Verificado glifo
por glifo sobre la página.

⚠️ **Se usa la palabra del manual, «distancia desde el orificio», y NO «profundidad mínima»**: la
Tabla 2 no rotula así esa columna.

**WATCHMAN FLX Pro — Tabla 78, las seis filas, en mm (ancho máximo del ostium):**

| Tamaño | Ancho máximo del ostium |
|---|---|
| 20 | 14,0 a 18,0 |
| 24 | 16,8 a 21,6 |
| 27 | 18,9 a 24,3 |
| 31 | 21,7 a 27,9 |
| 35 | 24,5 a 31,5 |
| 40 | 28,0 a 36,0 |

**La regla de profundidad va EN PALABRAS, textual de la nota al pie de la Tabla 78:** *«The LAA
depth should be approximately half the labeled Implant diameter or longer.»* → «La profundidad de
la orejuela debe ser aproximadamente la mitad del diámetro del dispositivo o más.» **No se puso un
número fijo** porque la tabla no lo da.

⚠️ **Lo que la hoja 25 del mismo manual publica y la app NO publica:** «Measured maximum LAA ostium
width must be ≥ 14.0 mm and ≤ 36.0 mm to accommodate available Closure Device sizes». Es un
criterio de **elegibilidad**, y la decisión de esta tanda es que la orejuela publica las medidas y
**no juzga la aptitud**. Queda registrado acá para que no se lo busque de nuevo.

⚠️ **La reserva de la I-E1 se RETIRA porque dejó de ser cierta.** Esa tanda escribió que la tabla
de dimensionamiento del WATCHMAN «no se pudo leer y no se cita», nombrando el documento
**51245861-01 rev. A (2023-07), Tabla 62**. El que se leyó ahora es **otro y más nuevo**:
52212467-01 rev. A (2025-09), Tabla 78.

### Fechas de consulta — ACÁ, y no en pantalla

Regla R5 y punto 4d de la orden: ni la pantalla ni el ⓘ llevan fecha de consulta.

| Qué | Fecha |
|---|---|
| Los dos PDF de instrucciones de uso, abiertos y verificados | **27/10/2026** |
| La constante `OAI_FAB_FECHA` (`21/10/2026`), que la I-E1 imprimía en `oai-notas` y en la ficha | **retirada del código** |

### Lo que NO se abrió, y se declara

`23_Orejuela_izquierda/Abbott_Amulet_aviso_seguridad_arteria_pulmonar_2026-09_FR.pdf` — el aviso
de campo **FA-Q326-SH-1 del 10/9/2026**, con las tres categorías de riesgo de distancia a la
arteria pulmonar. El punto 4d de la orden lo deja explícitamente fuera y el 4g lo manda a
`docs/PENDIENTES.md` → **E-e**. **Esta tanda no lo abrió.**

### Cambios de evidencia

| Qué | Antes | Después | Fuente |
|---|---|---|---|
| Amulet — rango de ostium publicado | «zona de anclaje 11,0 a 31,0 mm», sin tabla por tamaño, con fecha de consulta en pantalla | **tabla completa de ocho tamaños** en el ⓘ y en la ficha; línea corta «zona de anclaje de 11 a 31 mm según tamaño» | **nueva**: IFU FDA P200049 (2021), Apéndice A, Tabla 2, hoja 19, folio 15 |
| Watchman — rango de ostium publicado | **nada** («no se pudo leer y no se cita»), y en el INFORME el rango viejo `17 a 31 mm` | **tabla completa de seis tamaños**; línea corta «ancho máximo del ostium de 14 a 36 mm según tamaño» | **nueva**: IFU 52212467-01 rev. A (2025-09), Tabla 78, hoja 26 |
| Watchman — profundidad | nada | «aproximadamente la mitad del diámetro del dispositivo o más», **en palabras** | nota al pie de la Tabla 78 |
| Amulet — `≤ 32 mm` en el informe | `oDiam >= 11 && oDiam <= 32` → «a evaluar para cierre percutáneo (Amulet)» | **retirado**: la app no juzga | — (no tenía fuente) |
| Watchman — `17 a 31 mm` en el informe | `oDiam >= 17 && oDiam <= 31` → «potencialmente apto para cierre percutáneo (Watchman/Amulet)» | **retirado**: la app no juzga | — (era de una generación anterior) |
| «fuera de rango para dispositivos actuales» | en el informe firmado y en las seis plantillas del PDF | **retirado** | — (no tenía fuente) |
| «dentro / por debajo / por encima de la zona de anclaje del Amplatzer Amulet» | en `oai-notas` | **retirado**: queda «Ostium N mm» | — (no tenía fuente) |
| Badge de `oai-elegibilidad` | verde «Ostium dentro de la zona de anclaje (11 a 31 mm)» · amarillo «Evaluar — medidas límite» | gris «Medidas publicadas — sin veredicto de aptitud» | — |
| Strain de pared libre del VD, por debajo de 15 % | «leve como mínimo» en informe, EN SUMA, PDF y ficha | **«disfunción sistólica» SIN grado** | ninguna fuente publica cortes de moderada ni de severa; la ASE 2025 de mayo publica **sólo** el de normalidad (Tabla 1 folio 145, texto folio 159) |
| Carpentier — precedencia | ganaba el de Válvulas, el del ETE era respaldo | **gana el del ETE** | **decisión de Maicol**, sin fuente: marcador `ecosmart` si alguna vez sube al panel |
| Carpentier en el informe | hasta **tres** apariciones, y con el tipo III hasta **dos valores distintos** | **una sola** | — (es una regla de redacción, no clínica) |
| Glosa del Carpentier del ETE («Tipo IIIb (tethering sistólico)») | en la oración del ETE del informe | **retirada de ahí**; vive en el ⓘ `vm-carp` y en la ficha de Referencias | — |
| Aviso del corte alternativo de la IM secundaria | 113 caracteres en dos renglones | línea corta + **texto completo en el ⓘ**, con los dos valores, los dos cortes y las dos condiciones | ESC/EACTS 2025 — **no se tocó ni un número ni una cita** |

---

## La tanda D — la calculadora de riesgo CV y el score de amiloidosis (2026-10-27)

### Las dos fuentes, leídas EN IMAGEN

**1 · Guía ESC 2022 de cardio-oncología.** Lyon AR, López-Fernández T, Couch LS y cols., «2022
ESC Guidelines on cardio-oncology», Eur Heart J 2022;43(41):4229-4361.
Archivo: `12_Cardio_oncologia/Lyon_2022_Cardio_oncologia.pdf`.
Regla de folio comprobada en esta tanda: **folio = índice de hoja 0-based + 4229**.

- **Tabla 4**, «Heart Failure Association–International Cardio-Oncology Society baseline
  cardiovascular toxicity risk stratification», **folios 4246 y 4247** (hojas 17 y 18).
  ⚠️ **SON DOS HOJAS, NO OCHO.** La orden decía «ocupa unas ocho hojas»; las ocho serán la
  versión ampliada que la propia tabla manda a `Supplementary data, Tables S2–S7`, que **no se
  abrió**. La tabla del cuerpo son dos hojas, transcritas celda por celda.
- **Regla de combinación**, al pie de la tabla, leída a siete aumentos y transcrita literal:
  > «Risk level: Low risk = no risk factors OR one moderate1 risk factor; moderate risk (M) =
  > moderate risk factors with a total of 2–4 points (Moderate 1 [M1] = 1 point; Moderate [M2] =
  > 2 points); high risk (H) = moderate risk factors with a total of ≥5 points OR any high-risk
  > factor; very-high risk (VH) = any very-high risk factor.»
- **Notas al pie de la Tabla 4**, textuales: a) «AF, atrial flutter, ventricular tachycardia, or
  ventricular fibrillation.» · b) «Elevated above the ULN of the local laboratory reference
  range.» · c) «Systolic BP > 140 mmHg or diastolic BP > 90 mmHg, or on treatment.» ·
  d) «eGFR < 60 mL/min/1.73 m².» · e) «HbA1c > 7.0% or >53 mmol/mol, or on treatment.» ·
  f) «Non-high density lipoprotein cholesterol >3.8 mmol/L (>145 mg/dL) or on treatment.» ·
  **g) «High risk if anthracycline chemotherapy and trastuzumab delivered concurrently.»** ·
  h) «Previous malignancy (not current treatment protocol).»
- **Recomendaciones-tabla 1**, «Recommendations for a general approach to cardiovascular toxicity
  risk categorization», **folio 4249, hoja 21**. Coincide **palabra por palabra** con lo que la
  orden de esta tanda transcribe, incluidas sus notas:
  d) «Cardio-oncology referral is recommended when available; alternatively, the patients should
  be referred to a specialized cardiologist with expertise in managing CVD in patients with
  cancer.» · e) «Without delaying cancer treatments.» · f) «Unless there is an oncology emergency
  requiring immediate cancer treatment.» · **g)** «Moderate-to-severe pre-existing CVDs or new
  abnormal findings (baseline cardiac serum biomarkers > ULN, LVEF ≤ 50%, GLS under normal local
  values, previously undiagnosed moderate-to-severe myocardial, pericardial, or VHDs, abnormal
  baseline ECG).»
- **Recomendaciones-tabla 7**, antraciclinas, **folio 4259, hoja 31**: eco basal en todos (I·B);
  eco dentro de los 12 meses de terminar (I·B); **en riesgo alto y muy alto, eco cada DOS ciclos**
  y dentro de los 3 meses de terminar (I·C); en moderado, eco adicional tras 250 mg/m² (IIa·C); en
  bajo, ese mismo adicional «may be considered» (IIb·C).
- **Recomendaciones-tabla 8**, anti-HER2, **folio 4261, hoja 33**: «In patients receiving
  neoadjuvant or adjuvant HER2-targeted therapies, echocardiography is recommended **every 3
  months** and within 12 months after completing treatment» (**I·B**).

**2 · Boldrini 2020 — score multiparamétrico de amiloidosis.** Boldrini M, Cappelli F, Chacko L y
cols., «Multiparametric echocardiography scores for the diagnosis of cardiac amyloidosis», JACC:
Cardiovascular Imaging — **manuscrito aceptado, copia del autor, sin folio de revista**.
Archivo: `09_Amiloidosis/Fontana_Multiparametric echocardiography scores…_JACCCVI.pdf`.

- **Tabla 3**, página 29 del manuscrito, panel inferior (score IWT), transcrita:
  RWT >0,6 → 3 · E/e′ >11 → 1 · TAPSE ≤19 mm → 2 · LS ≥ −13 → 1 · SAB >2,9 → 3. Total 10.
  ⚠️ **COINCIDE EXACTAMENTE CON LOS CINCO CRITERIOS DE LA APP**: el punto 3d queda verificado.
- **Tabla 4**, página 30, panel «Increased Wall Thickness · IWT score (AUC 0.87) · n=923»,
  verificada fila por fila contra la constante `AMILO_IWT_BOLDRINI`: **no hubo ni una
  diferencia**. La errata del original en la fila ≥3 («92-6») está, y no se copia.
- **Población**, texto del manuscrito: «consecutive patients referred for suspected CA between
  2009 to 2018 to 3 specialized centres: National Amyloidosis Centre (NAC), London (n=899);
  Fondazione Toscana Gabriele Monasterio, Pisa (n=180); Hospital Puerta de Hierro in Madrid
  (n=108)», **1187** en total.
- **No es tamizaje**, literal: «we do not propose that this algorithm is applied immediately to
  the general population as a screening tool for cardiac amyloidosis, as further studies are
  required to validate these findings within the general unselected cardiology population».
- **Los cortes de «<1» y «≥5» son del score AL**, literal: «we propose to use highly sensitive and
  highly specific cut-offs (**AL score** <1 and ≥5) to exclude or confirm the diagnosis of CA».

### Reserva de trabajo

⚠️ **LA CENTRAL ILLUSTRATION NO ESTÁ EN ESTA COPIA.** La página de figuras del manuscrito trae
**sólo las leyendas**; ninguna página del PDF contiene una imagen. Su leyenda dice que propone
cortes para los dos scores —AL en el panel superior e **IWT en el inferior**—, así que **no se
escribió** la frase absoluta «el artículo no propone ningún corte para este score», que la orden
daba por cierta. Lo que sí está verificado en texto y es lo que el ⓘ publica: el corte de **8**
sale del documento de posición, y el «<1 y ≥5» es del score **AL**. → `docs/PENDIENTES.md` **D-e**.

### Cambios de evidencia

| Qué | Antes | Después | Fuente |
|---|---|---|---|
| Clasificación de riesgo con antraciclinas y anti-HER2 | puntaje propio con cortes propios (0 bajo · 1 medio · ≤3 alto · >3 muy alto) más un **piso por fármaco** | la **Tabla 4** tal cual: matriz factor × columna y su regla de combinación al pie | **nueva**: Tabla 4, folios 4246-4247, en imagen |
| Anti-HER2 sin ningún factor de riesgo | «alto» o «muy alto» por el piso | **BAJO** | la misma |
| Arritmia (FA, aleteo, TV, FV) previa | 2 puntos, igual con cualquier fármaco | **no suma** con antraciclinas; **M2** con anti-HER2 | la misma, fila «Arrhythmia» y su nota a |
| Insuficiencia cardíaca o miocardiopatía previa | 2 puntos, dentro de una casilla que juntaba cuatro antecedentes | **VH** en las dos columnas, en casilla propia | la misma, fila «HF/cardiomyopathy/CTRCD» |
| Infarto, angioplastia, cirugía coronaria o valvulopatía severa | los mismos 2 puntos | **H** en las dos columnas, en casilla propia | la misma, filas «MI or PCI or CABG», «Stable angina» y «Severe VHD» |
| Edad ≥65 | 1 punto | **M2** si 65-79, **H** si ≥80, por `co_edad` | la misma, las dos filas de edad |
| Troponina y BNP basales elevados | 1 punto cada uno, igual con cualquier fármaco | M1 con antraciclinas, **M2** con anti-HER2 | la misma, y su nota b |
| Sexo femenino · GLS basal deteriorado | 1 punto cada uno | **no puntúan** con antraciclinas ni con anti-HER2 | **no tienen fila en la Tabla 4** |
| Piso por fármaco | cuatro bandas en un selector propio | **retirado**; el único piso es la **nota al pie g** | la misma |
| Derivación a cardiología | una frase pegada **sólo** a la banda muy alta | por **categoría**, y en cualquier categoría con enfermedad previa o hallazgos anormales | **nueva**: Recomendaciones-tabla 1, folio 4249 |
| Calendario de eco del anti-HER2 | el de la banda: «Eco cada ciclo» en muy alto | **cada 3 meses** y dentro de los 12 meses | **nueva**: Rec.-tabla 8, folio 4261 |
| Calendario de eco de las antraciclinas | «cada ciclo» en muy alto, «cada 2 ciclos» en alto | **cada dos ciclos** en alto **y** en muy alto | **nueva**: Rec.-tabla 7, folio 4259 |
| Calendario para inmunoterapia, anti-VEGF, BCR-ABL, radioterapia | el de su banda | **ninguno** | la guía no publica uno aplicable a la columna que la app no implementa |
| Rótulo de la categoría | «marco HFA-ICOS (ESC 2022)» / «no es el HFA-ICOS» | **«Clasificación de EcoSmart (orientativa)»**, con la línea de alcance según el fármaco | decisión de Maicol |
| Título del score de amiloidosis | «Score Amiloidosis por ETT (García-Pavía 2021)», también en el PDF | **«Score de amiloidosis por ecocardiografía»** | la cita completa pasa al ⓘ y a Referencias |
| Qué detecta el score de 10 puntos | no se decía | **cualquier** amiloidosis cardíaca, no sólo por transtiretina, con pared ≥12 mm | **nueva**: Boldrini, Tabla 4, panel IWT y su nota |
| Qué significa un puntaje por debajo de 8 | no se decía | **no descarta**: con ≥8 la sensibilidad es 46 % | Boldrini, Tabla 4 |
| De dónde sale el corte de 8 | se citaban los dos documentos sin distinguir | del **documento de posición**, no del artículo | García-Pavía 2021, Tabla 2, folio 1558 |
| Los cortes «<1» y «≥5» | no se publicaban | se dice que son del score **AL**, que es otro | Boldrini, discusión |
| Rendimiento por corte de la app | once filas | **sin cambios**: coinciden una por una con la Tabla 4 | verificado, no corregido |

---

# La tanda C1 — VExUS, HTP, Forrester, RVS y el POCUS (2026-10-28)

## La fuente nueva, verificada EN IMAGEN

**Rola P, Miralles-Aguiar F, Argaiz E, y colaboradores. «Clinical applications of the venous
excess ultrasound (VExUS) score: conceptual review and case series». *Ultrasound J*
2021;13:32. doi:10.1186/s13089-021-00232-8.**

Acceso abierto; el artículo se pagina 1-10 y el pie impreso dice «Page N of 10», así que **la
hoja del PDF y la página impresa coinciden** (no hay offset de folio).

⚠️ **El archivo de la biblioteca tiene la autora mal escrita.** Está en
`22_Hemodinamica_avanzada/VEXUS Tola.pdf`, y la autora es **Rola**. Quien vaya a re-verificar
esta entrada no lo va a encontrar buscando «Rola».

### Figura 7, página 8 — leída en imagen a 600 ppp el 2026-10-28

Rotula los cuatro grados y **nada más**. Transcripción literal de la figura:

```
  <2 cm                      ->  Grade 0: No congestion
  >2 cm   ·  0/3             ->  Grade 1: At risk
             1/3             ->  Grade 2: Moderate congestion
             2-3/3           ->  Grade 3: Severe congestion
```

Las tres cajas del centro, bajo el rótulo **«Severe Abnormality»**, son los Doppler de la vena
hepática, la porta y las venas interlobares. El «0/3», «1/3» y «2-3/3» cuentan **cuántas de las
tres** están severamente anormales.

**Lo que la figura NO hace, censado:** no publica ninguna conducta por grado; no vincula el
grado 2 con la injuria renal aguda; y no dice que la presión venosa central sea normal en el
grado 0.

### ⚠️ El texto de la página 8 y su propia figura DISCREPAN en el grado 1

El cuerpo de la página 8 dice, literal: «VExUS grade 1 is with only mild congestive findings».
La Figura 7 lo rotula «0/3 → Grade 1: At risk», o sea **cero** patrones severos.

Son cosas distintas: con «hallazgos leves» el grado 1 exigiría una alteración leve; con «0/3»
basta la vena cava dilatada **sin ningún patrón severo**. **La aplicación usa la figura**, que
es además la que concuerda con la columna VExUS C de Beaubien-Souligny 2020 que ya implementa
`vexusGrado`.

### Página 9 — leída en imagen: las limitaciones de la lectura

Las seis que la aplicación publica en el globo ⓘ del módulo, redactadas con palabras propias
(la regla de derechos de autor de este repositorio prohíbe copiar párrafos):

1. La vena cava puede estar comprimida por la presión intraabdominal con independencia de la
   presión de la aurícula derecha.
2. En la hipertensión pulmonar crónica la vena cava puede remodelarse.
3. La vena hepática puede no alterarse aun con insuficiencia tricuspídea grave si la aurícula
   derecha conserva su complacencia.
4. La vena porta puede ser pulsátil sin congestión en personas delgadas sanas y en las
   malformaciones arteriovenosas.
5. Con el parénquima hepático rígido —cirrosis, hígado graso no alcohólico— la vena porta puede
   **no** ser pulsátil aunque la congestión sea grave.
6. El Doppler venoso intrarrenal es técnicamente difícil de obtener, y una enfermedad del
   parénquima renal puede alterar su patrón.

La misma página concluye que, por esas limitaciones, **es importante evitar interpretar
cualquiera de estos estudios de forma aislada**.

### Conclusión, página 9 — la frase que sostiene la única línea de conducta

Literal: «there remains a lack of properly controlled interventional studies regarding the
effectiveness of a strategy based on such an approach».

Es lo que respalda la línea «Hasta hoy no hay estudios de intervención que prueben una conducta
guiada por el grado».

---

## Lo que SALIÓ de la pantalla, transcripto

### Las tres frases de conducta de la Evidencia de VExUS (regla R1 · decisión de Maicol)

Vivían en un bloque plegado titulado **«Conducta por grado — criterio de EcoSmart, sin fuente»**,
con esta nota al pie: «El artículo no da pasos por grado: estas tres frases son una decisión de
la aplicación y por eso no llevan cita.»

> - Criterio de EcoSmart — grado 1: monitorizar la evolución y considerar el balance hídrico.
> - Criterio de EcoSmart — grado 2: evaluar la necesidad de descongestión.
> - Criterio de EcoSmart — grado 3: considerar descongestión activa, con diuréticos o
>   ultrafiltración según el contexto clínico, y reevaluar con el tratamiento.

La tanda J-5 (24/10/2026) ya las había sacado del informe firmado y de la hoja del PDF y las
había dejado **sólo** en la Evidencia. La C1 las retira también de ahí.

### La nota de trabajo del criterio de la sección (regla R1)

Era la segunda oración de la glosa del criterio, y es una nota de **trabajo** —dice dónde más
aparece el texto—, no una afirmación clínica:

> «Esa salvedad también sale en el informe y en la hoja del PDF, que es donde está la medición
> que la sostiene.»

⚠️ **No se encontró en pantalla ninguna nota fechada «24/10» de forma literal.** La orden pedía
retirar «la nota histórica del 24/10»; lo que hay en la sección con ese origen es la oración de
arriba, escrita por la tanda AJ7 del 24/10/2026, y es la que salió. Si lo que la orden nombraba
era otra cosa, no está en el texto visible de la sección: queda declarado.

### El número de la población, dicho dos veces (regla R4)

Los «145 pacientes de cirugía cardíaca, con 706 valoraciones ecográficas» estaban en la primera
línea del bloque visible **y otra vez** en el detalle. El número queda en el bloque, que es donde
se lee; el detalle conserva el **alcance**, que es otra afirmación.

⚠️ **Medido: en la sección el número aparece HOY dos veces, y es correcto.** Una es la
afirmación de la aplicación; la otra está **dentro de la ficha bibliográfica de `vexus2020`**,
que transcribe el resumen del documento. La bibliografía describe la fuente, no es una segunda
afirmación de la app.

---

## Cambios de evidencia

| # | Dónde | Qué decía | Qué dice | Fuente / motivo |
|---|---|---|---|---|
| 1 | `VEXUS_INTERP[0]` | «Sin congestión venosa sistémica significativa. Presión venosa central probablemente normal.» | «Sin congestión venosa.» | Figura 7 rotula «No congestion»; el artículo no afirma nada sobre la PVC |
| 2 | `VEXUS_INTERP[1]` | «Congestión venosa leve.» | «En riesgo de congestión venosa.» | Figura 7: «0/3 → At risk». Manda la figura sobre el texto de la p. 8 |
| 3 | `VEXUS_INTERP[2]` | «Congestión venosa moderada. Riesgo de injuria renal aguda aumentado.» | «Congestión venosa moderada.» | Figura 7: «Moderate congestion», y nada más |
| 4 | `VEXUS_INTERP[3]` | (sin cambio) | (sin cambio) | Es el resultado que mide Beaubien-Souligny 2020, ya citado con sus números |
| 5 | Evidencia VExUS, bloque de conducta | tres frases «Criterio de EcoSmart» | retirado entero | Ninguna de las dos fuentes publica conducta por grado |
| 6 | Evidencia VExUS, bloque nuevo | — | «Hasta hoy no hay estudios de intervención que prueben una conducta guiada por el grado.» | Rola 2021, Conclusión, p. 9 |
| 7 | ⓘ `vexus-lim` | (no existía) | las seis limitaciones de la p. 9 | Rola 2021, p. 9 |
| 8 | `IND_REFS` | (no existía) | `vexusRola2021` | — |
| 9 | Evidencia VExUS, detalle | «…—145 pacientes…, con 706 valoraciones— es parte del resultado…» | «La población en la que se midió es parte del resultado…» | Regla R4: el número se dice una vez |
| 10 | Criterio de la sección VExUS | llevaba una nota de trabajo | retirada | Regla R1 |
| 11 | `htp2022-est-<k>`, estado `manual` | «marcado a mano — ausente» | «marcado a mano — sin evaluar» | Sin marcar, la app no sabe si se buscó |
| 12 | `_indHTP`, fila de categoría | «ninguno · evaluada, sin signos» cuando nadie evaluó | «— · ningún signo de esta categoría se pudo evaluar con lo cargado» | Ídem, a nivel de categoría |
| 13 | `hemo-forrester` | «Requiere IC + PCP estimada» en los tres casos | nombra el dato que falta | Cierra el pendiente **A-d** |
| 14 | `hemo-rvs` | el número pelado | el número + el origen de los dos insumos | La PAM puede ser medida y la PVC es estimada por eco |
| 15 | `calcHemo`, insumo PAM | `v('hemo_pam')` | `pamEfectiva()` | Cierra el pendiente **B-a** |
| 16 | `popPocusSync`, fuente del VD/VI | no miraba `vd_vi` | pregunta a `vdViEstado` | Cierra el pendiente **B-d** |

⚠️ **NINGÚN CORTE, UMBRAL, CLASE, NIVEL, TABLA NI FOLIO SE MOVIÓ EN ESTA TANDA.** Las dos
discrepancias de borde que se encontraron —el corte de congestión que dos textos clínicos
declaran en 18 cuando la app usa 15, y el borde del índice cardíaco— quedaron **reportadas y sin
tocar**: ver `docs/PENDIENTES.md` → **C1-a** y **C1-b**.

---

# La tanda C2 — eco pulmonar, constricción, el botón de amiloidosis y el Forrester (2026-10-28)

## Lo que se leyó EN IMAGEN

### Volpicelli G y colaboradores — consenso internacional de ecografía pulmonar

**`19_Pulmon_POCUS/ICM_26_Internationalevidence-basedrecommendationsforpoint-of-carelungultrasound.pdf`**
— *International evidence-based recommendations for point-of-care lung ultrasound — 2025 focused
update of the 2012 recommendations*, Volpicelli G, Gargani L, Zieleskiewicz L y cols.,
*Intensive Care Medicine*, © **2026**, DOI `10.1007/s00134-026-08487-2`. 32 hojas.

**Hoja 19, enunciado D6_11, renderizado a 400 ppp y leído en imagen el 28/10/2026.** Transcripción
de lo que sostiene la fórmula de la app:

> *Quantifying pleural effusion* · **D6_11 [154–156]**: el volumen del derrame pleural puede
> estimarse de forma aproximada con ecografía pulmonar.
> *Comment*: un método práctico de semicuantificación consiste en un **corte transversal lateral
> sobre el ángulo costofrénico con el paciente en decúbito supino**. Visualizado el espacio máximo
> que ocupa el derrame, se mide la **distancia máxima (D) entre la pleura parietal y la visceral**
> (Fig. 4F). La fórmula que puede usarse para estimar el volumen aproximado (V) es
> **V (ml) = D (mm) × 20**. Esta fórmula **se validó en pacientes críticos en unidades de cuidados
> intensivos bajo ventilación invasiva**. En otros escenarios donde el paciente puede examinarse
> sentado, otros métodos basados en adquisición multiplanar pueden ofrecer mayor exactitud; no hay
> evidencia fuerte para recomendarlos.

> ⚠️ **EL CONSENSO NO ATRIBUYE LA FÓRMULA A NINGÚN AUTOR.** El enunciado cita **[154–156]
> JUNTAS**, y las tres son, verificadas en la bibliografía del mismo PDF:
> · **154** — Balik M, Plasil P, Waldauf P et al (2006) *Ultrasound estimation of volume of pleural
>   fluid in mechanically ventilated patients*. Intensive Care Med.
> · **155** — Peris A, Tutino L, Zagli G et al (2010) *The use of point-of-care bedside lung
>   ultrasound significantly reduces the number of radiographs and computed tomography scans in
>   critically ill patients*. Anesth Analg 111:687–692.
> · **156** — Remérand F, Dellamonica J, Mao Z et al (2010) *Multiplane ultrasound approach to
>   quantify pleural effusion at the bedside*. Intensive Care Med 36:656–664.
>
> Por eso la C2-1b retiró de **todas las superficies visibles** la atribución a «Balik M»: la app
> afirmaba una autoría que su propia fuente no establece. La fórmula, sus números y su alcance no
> se movieron.

> ⚠️ **LAS TRES REFERENCIAS FALTAN EN LA BIBLIOTECA.** Censado el 28/10/2026 por nombre de archivo
> sobre las 28 carpetas: no hay Balik 2006, ni Peris 2010, ni Remérand 2010. El mapa
> `otros-pericardio-pulmon.md` §6 ya lo había censado por contenido para Balik. **No se cita
> ninguna de las tres en pantalla**: lo que la app publica sale del consenso, que sí está.

### Forrester — los dos cortes

**El artículo original NO está en la biblioteca**, y esta vez se censó por contenido: se abrieron
todos los PDF de las 28 carpetas buscando «Forrester». **Once lo contienen, y ninguno es el
artículo**: nueve son la regla de **Diamond-Forrester** de probabilidad pre-test de enfermedad
coronaria y dos son listas de autores. Verificado el 28/10/2026.

Los dos cortes que la C2-4b aplicó salen de la entrada que este mismo archivo ya tenía, leída en
imagen por una tanda anterior: **Braunwald, Tratado de Cardiología, 10.ª ed. española, Tabla 52-9
y texto del folio 1125**, que reproduce a **Forrester J, Diamond G, Chatterjee K, et al. N Engl J
Med 1976;295:1356** — subgrupo III «PECP <18, IC <2,2», subgrupo IV «PECP >18, IC <2,2», y el
texto: «la hipoperfusión suele hacerse clínicamente evidente cuando el índice cardíaco cae por
debajo de 2,2 l/min/m², mientras que la congestión pulmonar se percibe cuando la presión de
enclavamiento **supera** las 18 mmHg».

**No se citó ninguna fuente nueva en pantalla.** La que ya estaba es la que sostiene el número.

## Las notas que salieron de la pantalla, textuales

El C2-2 movió al globo ⓘ dos textos que estaban en letra chica. **Ni un dato, ni una cita, ni un
folio, ni un porcentaje se perdió**; lo que sigue es lo que decían, para que se pueda comparar.

**Debajo del campo del cociente hepático** (hoy en la tarjeta `cvr-coc`):
> Velocidad del flujo espiratorio invertido sobre el flujo anterógrado. El **0,78** es el valor
> del texto de la guía (ESC 2025, apartado 11.9.3: sensibilidad 87 %, especificidad 91 %). Su
> **Figura S1** del material suplementario lo **redondea a >0,8**: entre 0,78 y 0,80 las dos
> cifras de la misma guía dan resultados distintos.

**Debajo de «Conclusión»** (hoy en la tarjeta `cvr-ecosmart`):
> CRITERIO DE ECOSMART · El **e′ lateral de 10 cm/s** y el **E/e′ de 15** NO son cortes de la
> distinción entre constricción y restricción: salen de los criterios mayores de función
> diastólica del HFA-PEFF (Pieske 2019, folio 3303), que los publica como «e′ lateral <10 cm/s» y
> «E/e′ promedio septal-lateral ≥15». Usarlos acá es una decisión de la aplicación. Y las
> **reglas de conteo** de esta sección —cuántos criterios hacen falta de cada lado, y cuáles
> cuentan— **no tienen fuente**: ninguna guía de la biblioteca publica un recuento así. El **e′
> medial** en tres tramos y el **cociente de la vena suprahepática** sí son de la guía: ver la
> ficha de Referencias.

**Y de la ficha de Referencias de eco pulmonar** (retirada, no mudada — la sostiene la nota de
arriba):
> Título: «International evidence-based recommendations for point-of-care lung ultrasound — 2025
> focused update of the 2012 recommendations». La fórmula del derrame es de **Balik M** y
> colaboradores, *Intensive Care Medicine* 2006, que ese consenso cita como referencia 154 del
> enunciado **D6_11**.

## Cambios de evidencia

| Qué | Antes | Después | Fuente | Commit |
|---|---|---|---|---|
| Rótulo del campo del derrame | «Balik (mm)» | «Distancia máxima entre pleuras (mm)» | Volpicelli 2026, D6_11, hoja 19 | C2-1 |
| Frase del volumen, informe y EN SUMA | «aproximadamente 500 ml, según fórmula de Balik» | «volumen estimado por ecografía de aproximadamente 500 ml» | idem — el consenso no atribuye | C2-1 |
| Atribución en la ficha de Referencias | «La fórmula del derrame es de **Balik M** y colaboradores… referencia 154» | «El consenso **no atribuye** la fórmula del derrame a ningún autor… citando tres referencias juntas» | idem | C2-1 |
| ⓘ `pul-balik` | sin acentos | mismo contenido, con sus acentos; re-verificado en imagen | idem | C2-1 |
| Orden del derrame y la consolidación en el EN SUMA | consolidación primero, pegadas | derrame primero, en dos oraciones | — (no es dato de guía) | C2-1 |
| Línea «Patrón global» del informe | en el papel | sólo en pantalla | — | C2-1 |
| «Correlacionar con la clínica» | llegaba al informe por la línea del patrón | sólo en pantalla | — | C2-1 |
| El informe pulmonar | un párrafo corrido | una línea por hallazgo | — | C2-1 |
| Bloque «Eco Pulmonar» del ETT Avanzado | tarjeta, textarea, botón y diapositiva del PPT | retirado; el contenido queda publicado una vez | — | C2-1 |
| Texto del cociente hepático | cinco renglones en pantalla | una línea; contenido íntegro en `cvr-coc` | ESC/EACTS 2025, 11.9.3 y Figura S1 | C2-2 |
| Texto del «Criterio de EcoSmart» | once renglones en pantalla, con «NO» en mayúscula | una línea; contenido íntegro en `cvr-ecosmart` | Pieske 2019, folio 3303 | C2-2 |
| Registro `VINFO` | 58 entradas | 60 | — | C2-2 |
| Tarjetas ⓘ sin botón «Ver referencia» | diecisiete | diecinueve | — | C2-2 |
| Botón «↓ Traer del formulario» ×4 | presentes, sin efecto y avisando al revés | retirados | — (medición del D-11) | C2-3 |
| `UMBRAL_PCP_HUMEDO` | 15 | **18** | Braunwald Tabla 52-9, folio 1125 (Forrester 1976) | C2-4 |
| Operador del índice cardíaco en `forrCuadrante` | `ic <` 2,2 | `ic <=` 2,2 | idem | C2-4 |
| Cápsula `hemo-forrester` | cascada propia con `ic < 2.2` literal | pregunta a `forrCuadrante` | — | C2-4 |
| Anotación «con congestión (PCP >N)» de `hemo-perfil` | «>15» | «>18» (lee la misma constante) | idem | C2-4 |
| ⓘ `hemo-forr` | «LOS DOS BORDES…» y «SUPERA 18» | mismas palabras en minúscula | — (regla R3) | C2-4 |
| Clasificación pre/poscapilar de HTP | `pcp <= 15` ×3 | **sin cambios** — es la definición ESC/ERS 2022 | ESC/ERS 2022 | — |
| Precarga del posoperatorio (12-18 mmHg) | — | **sin cambios** — diseño del 18/09 | — | — |

**Fecha de consulta de las dos lecturas en imagen de esta tanda: 28/10/2026.**

---

# La tanda TEP — los cortes del VD por la AHA/ACC 2026 (2026-10-29)

**Decisión de Maicol del 28/10/2026:** en los cortes del ventrículo derecho para embolia pulmonar
manda la AHA/ACC 2026; el signo de McConnell se redacta de forma descriptiva; el eco se presenta
como orientativo, con el detalle en el ⓘ y el papel descriptivo; y **la app no asigna ninguna
categoría de riesgo de TEP**.

## Las fuentes, y cómo se leyeron

### 1 · AHA/ACC 2026 de embolia pulmonar — `ahaAccTep2026` (ENTRADA NUEVA)

Creager MA, et al. *2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN Guideline for the Evaluation
and Management of Acute Pulmonary Embolism*. **Circulation 2026;153:e977-e1051.**
doi:10.1161/CIR.0000000000001415. Original en inglés.

**Regla de folio: folio = «e» + (hoja del PDF + 976)**, comprobada en el pie impreso de las tres
hojas que se citan — hoja 13 → `e989`, hoja 10 → `e986`, hoja 12 → `e988`.

**Verificada EN IMAGEN a 400 ppp.** Transcripción literal de lo que se citó:

**Tabla 4 — «Optimal Methods of RV Dysfunction Assessment on Echocardiogram»** (hoja 13, folio
e989), columna «Definition of Parameter»:

| Parámetro | Técnica recomendada | Definición |
|---|---|---|
| RV dimension | 1) telediástole en eje largo paraesternal centrado en el VD; 2) apical centrada en el VD | 1) `EDD ≥30 mm`; 2) `RV basal EDD ≥41 mm` |
| RV/LV | cociente telediastólico (apical o subcostal) | **`RV/LV >0.9`** |
| TAPSE | excursión sistólica de la pared libre del VD, modo M en el anillo tricuspídeo lateral | **`TAPSE <1.7 cm is abnormal`** |
| TDI S′Velocity | Doppler pulsado en el anillo tricuspídeo lateral, vista centrada en el VD | `TDI S' 9.5 cm/s is abnormal` |
| TR velocity | Doppler continuo, varias ventanas, la velocidad más alta | `≥2.9 m/sec suggests pulmonary hypertension` |

⚠️ **LA FILA DE LA ONDA S′ NO PUBLICA OPERADOR.** Escribe «TDI S' 9.5 cm/s is abnormal», sin `<`
ni `≤`, a diferencia de las otras cuatro. **Por eso no se cita como corte.**

**Recomendación 12 — Clase 1, Nivel B-NR** (hoja 10, folio e986): «In patients with acute PE who
undergo transthoracic echocardiography, RV dysfunction should be assessed and reported by the
following parameters: RV/LV end-diastolic ratio; RV end-diastolic diameter; tricuspid annular
plane systolic excursion (TAPSE); estimated right ventricular systolic pressure; RV free wall
hypokinesis with sparing of the apex (McConnell's sign); tricuspid systolic velocity; paradoxical
septal motion; and IVC respirophasic collapse to assist with risk stratification.»

**Recomendación 9 — Clase «3: No Benefit», Nivel B-NR** (hoja 10, folio e986): «In patients with
suspected acute PE, an echocardiogram is not recommended to confirm or refute the diagnosis of
PE.»

**Texto de apoyo de la recomendación 9** (hoja 12, folio e988): «The performance of
echocardiography to detect PE improves in patients with hemodynamic compromise, but the overall
specificity remains suboptimal (64%); therefore, the diagnosis of PE should be confirmed with a
direct and dedicated PE imaging test.»

**Tabla 5** (hoja 13, folio e989) publica las categorías clínicas **A a E** de este documento.
**La aplicación NO las asigna**, por decisión de Maicol.

### 2 · ESC 2019 de embolia pulmonar — `escTep2019` (entrada ya registrada)

⚠️ **CENSADO EL DOCUMENTO ENTERO: sus 58 hojas NO contienen un solo «17 mm».** La única aparición
de un corte de TAPSE es «TAPSE < 16 mm», en el cuerpo del folio 497.e17. **Esto es lo que hacía
falsa la cita que esta tanda cerró.**

Verificado en imagen, hoja 14, folio 497.e14, literal: «La detección de signos ecocardiográficos
de sobrecarga por presión del VD ayuda a distinguir la TEP aguda de la hipocinesia o acinesia de
la pared libre del VD debido a infarto del VD, que puede semejar el signo de McConnell.» **Esta
frase es la única de este documento que esta tanda cita de nuevo.**

### 3 · Hotelling 2024 — el signo de McConnell

Hotelling J, Bruno E, Greathouse F, Walsh K, Oliveros E, Brailovsky Y, Darki A, West FM.
**«Echocardiography and Pulmonary Embolism»**. In: Grodzin CJ et al. (eds.), *PERT Consortium
Handbook of Pulmonary Embolism*. © PERT 2024. doi:10.1007/978-3-030-70904-4_67-1.

**Verificada EN IMAGEN a 500 ppp, hoja 8**, sección «McConnell's Sign», literal: «This finding has
a 77% sensitivity and a 94% specificity for the diagnosis of APE, with a positive predictive value
of 71% and a negative predictive value of 96% (McConnell et al. 1996).» · «Thus, the presence of a
McConnell's sign should raise high suspicion for APE, but this finding is **not pathognomonic**.»

⚠️ **EL TRABAJO ORIGINAL DE McCONNELL (1996) NO ESTÁ EN LA BIBLIOTECA.** Por eso las dos cifras se
citan **por quien las reproduce**, y el globo lo dice con todas las letras. Es la regla de «lo que
no se leyó en texto completo no se cita».

⚠️ **ESTE DOCUMENTO NO ESTÁ EN `IND_REFS`**, y es deliberado: su contenido vive en un globo ⓘ, que
lleva su propio campo `fuente`, y **ninguna fila del panel lo cita con corchete**.

## Cambios de evidencia

| Qué | Antes | Ahora | Fuente | Commit |
|---|---|---|---|---|
| `TEP_TAPSE_BAJO_MAX` | 16 mm | **17 mm**, operador `<` | AHA/ACC 2026, Tabla 4, folio e989 | TEP-1 |
| `TEP_VDVI_DILAT_MIN` | 1,0, operador `>=` | **0,9, operador `>`** | idem | TEP-1 |
| Dueño del predicado | ninguno — seis copias del operador | **`tepVdViDilatado`** | — | TEP-1 |
| Badge del VD/VI de la cápsula | «dilatación VD (≥1.0)» | «dilatación VD (>0.9)» | idem | TEP-1 |
| Rótulo escrito del campo `tep_vdvi` | «Patológico: ≥1,0» | «Patológico: >0,9» | idem | TEP-1 |
| Ficha de Referencias, fila del VD/VI | «≥ 1,0 · ESC 2019, folio 497.e17 y Figura 3 B» | «> 0,9 · AHA/ACC 2026, Tabla 4 (folio e989)» | idem | TEP-1 |
| Ficha de Referencias, fila del TAPSE | «< 16 mm · ESC 2019, folio 497.e17 y Figura 3 G» | «< 17 mm · AHA/ACC 2026, Tabla 4 (folio e989)» | idem | TEP-1 |
| Ficha del **posoperatorio**, «¿Falla del VD?» | «TAPSE <17 mm · VD/VI ≥1,0 · **ESC 2019**, folio e17» — **cita falsa** | «TAPSE <17 mm · VD/VI >0,9 · **AHA/ACC 2026**, Tabla 4, folio e989» | idem | TEP-1 |
| Evidencia, filas del VD/VI y del TAPSE | citaban `escTep2019` | citan `ahaAccTep2026` | idem | TEP-1 |
| Nota final de `escTep2019` | «la aplicación aplica el del cuerpo» | la app ya no gradúa con este documento; la discrepancia queda como propiedad de la fuente | — | TEP-1 |
| Cápsula de McConnell | «Presente — altamente específico de TEP ✓» | «Presente ✓» | — (decisión de Maicol) | TEP-2 |
| Hoja del PDF, fila de McConnell | llevaba el mismo adjetivo | «Signo de McConnell: Presente ✓» | idem | TEP-2 |
| ⓘ `tep-mcconnell` | **no existía** | 77 % / 94 % / VPP 71 % / VPN 96 %, no patognomónico, infarto del VD, clase 1 · B-NR | Hotelling 2024 hoja 8 · ESC 2019 folio 497.e14 · AHA/ACC 2026 folio e986 | TEP-2 |
| Primera línea de la tarjeta de TEP | «Orientación ecocardiográfica de disfunción VD por sobrecarga aguda de presión (TEP/HTP aguda).» | «Los hallazgos ecocardiográficos orientan la evaluación del ventrículo derecho.» | — (decisión de Maicol; sin cita, regla R2) | TEP-3 |
| ⓘ `tep-eco-dx` | **no existía** | clase 3 «sin beneficio», nivel B-NR, especificidad 64 % | AHA/ACC 2026, recomendación 9 (folio e986) y su texto de apoyo (folio e988) | TEP-3 |
| Registro `VINFO` | 60 entradas | **62** | — | TEP-2 / TEP-3 |
| «Salvedad» de la hoja del PDF | **ya estaba retirada** (C-E2, 21/10) | sin cambios — se **confirmó midiendo** en los dos árboles | — | TEP-3 |
| `VD_VI_HTP_MIN` | 1,0 con `>` | **sin cambios** | ESC/ERS 2022 Tabla 10 folio 28 · ASE 2025 Tabla 8 folio 173 | — |
| `UMBRAL_TAPSE_NORMAL` | 17 mm | **sin cambios** — coincide en el número con el de TEP y no es el mismo corte | ASE 2025, Tabla 1, folio 145 | — |
| Categorías de riesgo de `_indTEP` | Tabla 8 de la ESC 2019 | **sin cambios** — reportadas, no retiradas | ESC 2019, Tabla 8, folio 497.e20 | — |

**Fecha de consulta de las tres lecturas en imagen de esta tanda: 29/10/2026.**

---

## La tanda G — pantallas y anchos, y la raíz aórtica (2026-10-29)

**Documento:** Mazzolai L y cols., «Guía ESC 2024 sobre el diagnóstico y el tratamiento de la
enfermedad arterial periférica y aórtica», edición de la SEC en español, 199 hojas
(`06_Aorta/Mazzolai_2024_Aorta.pdf`). La biblioteca **solo tiene la edición en español**, y eso se
declara: la lección de la ESC/EACTS 2025 —cuya traducción se comió una palabra y dio vuelta un
hallazgo entero— vale acá también, así que **ningún hallazgo de wording se cierra con este
documento**; lo que se cita son números, tablas y la forma de los enunciados.

**Regla de folio de este documento, comprobada en el pie impreso: folio = hoja del PDF**, 0-based.
La hoja de índice 71 lleva impreso «71» en su encabezado; lo mismo las 28, 80 y 114. Sin offset.

### Figura 5 — folio 28, leída en imagen a 200 ppp

Pie literal: «**Anatomía y segmentos aórticos y valores en el límite superior de la normalidad de
las dimensiones aórticas.** Los números representan los 11 segmentos basados en la clasificación
de la *Society for Vascular Surgery/Society of Thoracic Surgeons* (SVS/STS) para intervenciones
quirúrgicas y endovasculares¹³⁶.»

⚠️ **Son valores EN EL LÍMITE SUPERIOR DE LA NORMALIDAD, no umbrales de dilatación.** Lo dice su
propio pie, y es lo que confirma la lectura de Cowork.

| Segmento, como lo rotula la figura | ♂ | ♀ |
|---|---|---|
| Seno de Valsalva **(< 22 mm/m²)** | 40 mm | **34 mm** |
| Unión sinotubular | 38 mm | 33 mm |
| Aorta ascendente | 40 mm | 36 mm |
| Arco aórtico proximal | 37 mm | 34 mm |
| Arco aórtico medio | 34 mm | 31 mm |
| Aorta descendente proximal | 29 mm | 26 mm |
| Aorta descendente distal | 23 mm | 20 mm |
| Aorta abdominal | 23 mm | 19 mm |

⚠️ **La figura rotula la raíz «seno de Valsalva» y le da 34 mm a la mujer, no 36.** Confirmado.
⚠️ **Y el «(< 22 mm/m²)» cuelga del seno de Valsalva**, o sea del mismo segmento: es lo que
sostiene que el índice de dimensión aórtica sea una segunda puerta **de la raíz** y no de los
otros cuatro segmentos.
⚠️ **La duda de Cowork sobre la descendente queda resuelta: el orden es ♂ y después ♀.** La
figura pone el símbolo de varón a la izquierda y el de mujer a la derecha en las ocho cajas, así
que proximal 29/26 y distal 23/20 son varón/mujer. **El arco aórtico viene partido en dos tramos
—proximal y medio— y la app tiene uno solo**, que es lo que el COMMIT 6 iba a declarar.

### Apartado 9.2.1.1 «Definiciones» — folio 71, leído en imagen

Literal: «La dilatación aórtica es la segunda aortopatía más frecuente, después de la
aterosclerosis, y se define como un diámetro aórtico mayor a 2 desviaciones estándar del diámetro
medio previsto según la edad, el sexo y el tamaño corporal (puntuación z > 2). **En la práctica
clínica se puede sospechar de dilatación de la raíz aórtica cuando el diámetro aórtico es > 40 mm
en hombres adultos y > 36 mm en mujeres**¹³⁸ʼ¹⁴⁹ʼ⁸⁶⁹ **o con un diámetro indexado/ASC [índice de
dimensión aórtica (iDA)] > 22 mm/m².** En valores extremos de ASC o edad se recomienda el uso de
la escala Z (para su cálculo véase la sección 5.4).»

⚠️ **NO es una recomendación: no lleva clase ni nivel.** Está dentro de «9.2.1.1 Definiciones» y
su verbo es «se puede sospechar». Confirma la lectura de Cowork.
⚠️ **Y SUS OPERADORES SON ESTRICTOS —`> 40` y `> 36`—, mientras la app cuenta el valor EXACTO
como dilatado** (`incRef:true`, decisión de Maicol del VS5, 2026-10-17). **Se reporta y no se
corrige**, que es lo que el punto 4a pedía: mover eso es decisión de Maicol.

### Tabla 38 — folio 80, leída en imagen

Título: «Recomendaciones sobre la cirugía de la dilatación de raíz aórtica y de la aorta
ascendente **con válvula aórtica tricúspide** (véase también la tabla de evidencia 11)».

⚠️ **UNA PREMISA DE LA ORDEN ES FALSA: la Tabla 38 NO es «UNA sola recomendación IIb·B».** Tiene
**ocho** recomendaciones, y la de los factores es **una de ellas**:

| # | Recomendación (resumida) | Clase | Nivel |
|---|---|---|---|
| 1 | Cirugía con VAo tricúspide y diámetro máximo **≥ 55 mm** | I | B |
| 2 | Reemplazo de raíz con preservación valvular en centros con experiencia | I | B |
| 3 | AVK de por vida tras Bentall con prótesis mecánica | I | B |
| 4 | Dilatación de ascendente tubular, riesgo bajo: reemplazo con **> 52 mm** | IIa | B |
| 5 | Cirugía por enfermedad de la VAo tricúspide con dilatación concomitante: **≥ 45 mm**, o en otros casos **≥ 50 mm** | IIa | B |
| 6 | Aspirina 75-100 mg/día los 3 primeros meses tras cirugía con preservación valvular | IIa | C |
| 7 | Cirugía cardiaca no valvular aórtica con dilatación concomitante **≥ 50 mm**: cirugía aórtica concomitante | IIa | C |
| 8 | **Reemplazo de ascendente o raíz con ≥ 50 mm en candidatos de riesgo bajo con cualquiera de los ocho factores** | **IIb** | **B** |

**Los ocho factores de la fila 8, verificados uno por uno en imagen** —coinciden exactamente con
la lectura de Cowork—: crecimiento del diámetro aórtico **≥ 3 mm al año**; hipertensión
resistente^d; baja estatura **< 1,69 m**; fenotipo de raíz aórtica; longitud aórtica^e **> 11 cm**;
edad **< 50 años**; deseo de embarazo; coartación aórtica.

Notas al pie, literales: ^c «Riesgo individual del paciente **< 3 %**». ^d «Hipertensión que no se
puede controlar adecuadamente pese a la administración de **tres o más fármacos** recomendados por
un médico con experiencia en el tratamiento de la hipertensión». ^e «La distancia curvilínea en la
línea central aórtica entre la unión ventriculoaórtica y el origen de la arteria innominada».
Y el pie de la tabla remite a la sección 10 para la aorta hereditaria y la bicúspide, lo que
confirma que la Tabla 38 es **de válvula tricúspide**.

### Tabla 62 — folio 114, leída en imagen (Marfan)

| # | Recomendación (resumida) | Clase | Nivel |
|---|---|---|---|
| 1 | Cirugía indicada con SM y enfermedad de la raíz, senos **≥ 50 mm** | I | B |
| 2 | Reemplazo de raíz y ascendente con preservación valvular en SM o EATH con dilatación de raíz | I | B |
| 3 | Puede considerarse cirugía con SM y aneurisma de raíz **≥ 45 mm** y factores de riesgo^c | IIa | C |
| 4 | SM con aneurisma de ascendente, arco, descendente o abdominal **≥ 50 mm** | IIa | C |

Nota ^c, literal: «Historia familiar de disección aórtica con dimensiones aórticas pequeñas
(< 50 mm); hipertensión refractaria (persistente a pesar de tratamiento con tres o más
antihipertensivos prescritos por un médico con experiencia en el tratamiento de la hipertensión);
y crecimiento rápido de la aorta (tasa de crecimiento anual ≥ 3 mm en adultos)». **Coincide
palabra por palabra con `MARFAN_FR_TXT.marfan` de la app.**

⚠️ **DISCREPANCIA ENCONTRADA Y NO CORREGIDA.** La fila 3 dice **«≥ 45 mm»** y la app aplica
`maxAo > 45` —estricto—, así que **con 45,0 mm exactos la guía da IIa y la app no**. Se reporta y
se espera: mover un corte clínico es decisión de Maicol. → `docs/PENDIENTES.md` **G-c**.

### Tabla «Cambios de evidencia» de esta tanda

| Qué | Antes | Ahora | Fuente | Commit |
|---|---|---|---|---|
| Grado de la raíz **sin sexo cargado**, entre 36 y 40 mm | «normal», con el corte del varón | **no se clasifica** (`sinsexo`) | decisión de Maicol | G-4 |
| Cápsula de la raíz en esa franja | «Normal (<40mm)» | «No se puede clasificar sin el sexo» | idem | G-4 |
| Informe en esa franja | «Aorta torácica de calibre normal (Raíz aórtica 39 mm).» | «Aorta torácica: Raíz aórtica 39 mm — no se puede clasificar sin el sexo.» | idem | G-4 |
| Informe cuando el voto lo da el índice | «Raíz aórtica 32 mm (dilatada).» | «Raíz aórtica 32 mm (dilatada por índice, 23 mm/m²).» | idem | G-4 |
| EN SUMA en ese caso | «Dilatación raíz aórtica (32 mm).» | «Dilatación raíz aórtica (32 mm, por índice, 23 mm/m²).» | idem | G-4 |
| Raíz cargada sólo en la pantalla de aortopatía | el informe **no nombraba la aorta** | llega a la cápsula, al informe y al EN SUMA | idem | G-4 |
| ⓘ de la raíz, línea «En este paciente» | existía | **retirada** (la pastilla de al lado ya lo dice, regla R4) | idem | G-4c |
| ⓘ de la raíz, dos líneas nuevas | no existían | «se puede sospechar», sin clase ni nivel · Figura 5 da 34 mm en la mujer como límite superior normal | ESC 2024, apartado 9.2.1.1 folio 71 y Figura 5 folio 28, **leídas en imagen** | G-4c |
| Tres comparaciones del «Perfil hemodinámico» | literal `2.2` con `<` y `>=` | leen `FORR_IC_CORTE` con `<=` y `>` | decisión de Maicol del 21/10/2026 | G-3 |
| Fila de la banda leve del strain del VD en Referencias | «Decisión de la aplicación» bajo la cabecera «Mujer» | una celda que ocupa las dos columnas, con el valor **y** su origen | — | G-2 |
| Nomograma de la raíz en Referencias | 316×150 px perdido en una caja de 1194 | 560×266 px, con su cita a 10 px | — | G-2 |
| Rótulos de las ocho pastillas de Válvulas a 390 px | recortados («Insuficienc») | enteros; la fila apila sola | — | G-2 |
| Cortes de la raíz (40 / 36 / 22) y sus operadores | — | **sin cambios** | ESC 2024, apartado 9.2.1.1, folio 71 | — |
| Los otros cuatro segmentos de la aorta | — | **sin cambios**: el COMMIT 6 no se hizo | — | — |
| Aortopatía hereditaria en el informe y el EN SUMA | clase y umbral en el papel | **sin cambios**: el COMMIT 5 no se hizo | — | — |

**Fecha de consulta de las cuatro lecturas en imagen de esta tanda: 29/10/2026.**

---

## La tanda AJ9 — el SGL, los territorios, los patrones y el 2,9 del score (2026-10-29)

**Las seis fuentes se leyeron EN IMAGEN**, hoja por hoja, en el PDF original de la biblioteca.

### 1 · Los dos cortes del SGL — ASE 2025, hoja 11, folio 995

Thomas JD y cols., «Clinical Applications of Strain Echocardiography: A Clinical Consensus…»,
*Journal of the American Society of Echocardiography* 2025;38(11):985-1020,
doi 10.1016/j.echo.2025.07.007. Archivo: `17- Doppler tisular y strain/Strain-2025-Guideline-2.pdf`.
**Folio = hoja + 984**, comprobado en el pie impreso.

**Clinical Consensus Statements**, enunciado **1**, transcrito literal:

> «Normal LV myocardial GLS is more negative than −18%. Borderline GLS is −16% to −18%.
> Abnormal GLS is less negative than −16%.»

Y el enunciado **2** del mismo folio, que es el que sostiene la advertencia del fabricante:

> «Normal ranges of GLS are subject to changes in software version. Comparisons in GLS should
> ideally use the same software vendor and software version, care should be taken when comparing
> values derived from different vendors.»

⚠️ **LEERLO EN IMAGEN NO ERA UN FORMALISMO: EL EXTRACTOR DE TEXTO PLANO SE COME LOS SIGNOS MENOS
DE ESE PÁRRAFO** y devuelve «18%» y «16%» en positivo. Un `pdftotext` habría publicado los dos
cortes del lado equivocado del cero.

### 2 · La preservación apical — ASE 2025, hoja 12, folio 996

Enunciado **2** de los Clinical Consensus Statements de ese folio:

> «GLS should be obtained and reported in patients with increased LV mass, on the basis that an
> apical sparing of regional LS (mean of the apex >2 times the mean of the rest of the heart)
> points toward the possibility of cardiac amyloidosis.»

La **Figura 6** del mismo folio trae **seis** paneles: (A) MCH de variante neutra con función
septal relativamente comprometida; (B) MCH apical; (C) MCH apical con aneurisma apical y
disquinesia; (D) amiloidosis por transtirretina con patrón de preservación apical relativa;
(E) **insuficiencia renal terminal con un patrón que imita la preservación apical relativa**;
(F) takotsubo con compromiso de los segmentos medios a apicales y preservación de los basales.

### 3 · Los territorios coronarios — Cerqueira 2002, hoja 5, folio 244

Cerqueira MD y cols., *Journal of Nuclear Cardiology* 2002;9:240-5,
doi 10.1067/mnc.2002.123122. Archivo:
`01_VI_y_camaras/Standardized_Myocardial_Segmentation_and_Nomenclat.pdf`.

⚠️ **ES LA VERSIÓN DEL *JOURNAL OF NUCLEAR CARDIOLOGY*, NO LA DE *CIRCULATION* 105:539-542**, que
es la que la orden nombra. El comité es el mismo —su primera hoja nombra al «American Heart
Association Writing Group on Myocardial Segmentation and Registration for Cardiac Imaging»— pero
**el folio que se cita es el de la versión que se leyó**.

Del apartado «Assignment of Segments to Coronary Arterial Territories» y de la Figura 5:

- hay una variabilidad enorme en la irrigación de cada segmento;
- los segmentos 1, 2, 7, 8, 13, 14 y 17 se asignan a la descendente anterior;
- los segmentos 3, 4, 9, 10 y 15, a la coronaria derecha **cuando es dominante**;
- los segmentos 5, 6, 11, 12 y 16, **en general**, a la circunfleja;
- la mayor variabilidad está en el **segmento 17**, el ápex, que puede depender de cualquiera de
  las tres arterias;
- la recomendación del apartado admite expresamente la variabilidad anatómica.

**El reparto de `CONTR_TERRITORIO` coincide segmento por segmento.** No se tocó.

### 4 · Los modelos de 16 y 17 segmentos — Lang 2015, hoja 12, folio 12

Lang RM y cols., *J Am Soc Echocardiogr* 2015;28:1-39. Archivo:
`01_VI_y_camaras/Chamber-quantification.-Guidelines-and-standards.-ASE-2015.pdf`
(**la inglesa**; la traducción española del mismo repositorio no se usó, por la regla de la
casa). De sus «Recommendations» del folio 12: el modelo de **17** segmentos se recomienda para
perfusión y el de **16** para motilidad, porque la excursión y el engrosamiento de la punta del
ápex son imperceptibles; y la escala de motilidad que propone tiene **cuatro** grados —normal o
hiperquinético, hipoquinético, aquinético y disquinético—.

⚠️ **LA DIFERENCIA DEL SEGMENTO 15 NO SE PUDO VERIFICAR, Y POR ESO NO SE ESCRIBIÓ.** La
**Figura 5** del folio 13 es un dibujo anatómico con categorías de color —RCA, LAD, CX, «RCA o
CX», «LAD o CX» y «RCA o LAD»— y **no numera los segmentos**. No hay hoja de ese documento donde
el 15 quede asignado a la descendente anterior. → `docs/PENDIENTES.md` **AJ9-a**.

### 5 · La relación apical relativa — Phelan 2012, folio 1442

Phelan D, Collier P, Thavendiranathan P y cols., *Heart* 2012;98:1442-1448,
doi 10.1136/heartjnl-2012-302353. Archivo:
`01_VI_y_camaras/Relative_apical_sparing_of_longitudinal_strain_usi.pdf`.

- **55** pacientes consecutivos con amiloidosis cardíaca contra **30** controles con hipertrofia
  (15 con miocardiopatía hipertrófica y 15 con estenosis aórtica).
- Definición: strain apical medio dividido por la suma del basal medio y el medio medio.
- Corte **1,0**: sensibilidad **93 %**, especificidad **82 %**, área bajo la curva 0,94.
- **Sólo equipos General Electric**: se incluyeron únicamente estudios hechos en Vivid 7 o
  Vivid 9, analizados con EchoPAC, porque eran los únicos analizables con su programa.
- **No publica relación ápice/base para la miocardiopatía hipertrófica**: la usa como control.

### 6 · El 2,9 del score — García-Pavía 2021 (folio 1558) y Boldrini 2020

García-Pavía P y cols., *Eur Heart J* 2021;42:1554-1568, doi 10.1093/eurheartj/ehab072.
**Tabla 2**, hoja 5, folio **1558**, apartado «Multiparametric echocardiographic score ≥8 points»:

| Criterio | Puntos |
|---|---|
| Espesor relativo (IVS+PWT)/LVEDD > 0,6 | 3 |
| Onda E / e′ > 11 | 1 |
| TAPSE ≤ 19 mm | 2 |
| Strain longitudinal global, valor absoluto ≤ −13 % | 1 |
| **Relación ápice/base del strain longitudinal sistólico > 2,9** | **3** |

**No dice si es septal ni en qué vista se mide.**

Boldrini M, Cappelli F, Chacko L y cols., «Multiparametric echocardiography scores for the
diagnosis of cardiac amyloidosis», *JACC: Cardiovascular Imaging* (manuscrito aceptado, **se cita
por tabla y por hoja**). Archivo: `09_Amiloidosis/Fontana_…_JACCCVI.pdf`.

- **Tabla 3, hoja 29** — score IWT: espesor relativo > 0,6 (3 pt), E/e′ > 11 (1 pt),
  TAPSE ≤ 19 mm (2 pt), strain ≥ −13 % (1 pt) y **SAB > 2,9 (3 pt)**.
- **Hoja 8** — el SAB se define como la relación **septal** del strain longitudinal sistólico
  ápex-base.
- **Hojas 17 y 18** — la medición se hizo en la vista de **cuatro cámaras**, y los valores se
  compararon entre **dos fabricantes, GE y Philips**.
- **Hoja 27** — rendimiento del SAB en la cohorte de pared engrosada: área bajo la curva 0,77,
  corte > 2,9, **sensibilidad 67 % (63-71)** y **especificidad 77 % (72-81)**.

⚠️ **EL CORTE DE LA AMILOIDOSIS AL NO ESTÁ EN LA TABLA 3, CONTRA LO QUE DICE LA ORDEN: el score
AL no tiene fila SAB.** El **> 3,1** vive en la tabla de rendimiento de la hoja 27, con
sensibilidad 51 % y especificidad 88 %.

### Lo que la orden dice y la biblioteca desmiente

| Premisa de la orden | Lo medido |
|---|---|
| «Biering-Sørensen 2023 NO está en la biblioteca» | **SÍ está**, en `01_VI_y_camaras`. No se cita igual, porque la orden lo prohíbe |
| «Cerqueira 2002, *Circulation* 105:539-542» | el archivo es la versión del *J Nucl Cardiol* 2002;9:240-5 |
| «Lang 2015 asigna el segmento 15 a la descendente anterior» | **no se puede verificar**: su Figura 5 no numera los segmentos |
| «en amiloidosis AL el corte es otro (>3,1)» **en la Tabla 3** | el 3,1 está en la tabla ROC de la hoja 27; la Tabla 3 del AL **no tiene** fila SAB |
| «los 16 patrones» | son **quince** |
| «la carpeta 01 de VI» para el consenso de strain | está en `17- Doppler tisular y strain` |
| «la app rotula su modelo AHA» | **cero** apariciones de esa sigla en el bloque de contractilidad y SGL |

### Tabla «Cambios de evidencia» de esta tanda

| Qué | Antes | Ahora | Fuente | Commit |
|---|---|---|---|---|
| Corte de SGL **normal** | sin dueño; −18 tecleado en cuatro lugares | `SGL_NORMAL_MAX` = −18, borde `<` | ASE 2025, consenso 1, folio 995 | AJ9-1 |
| Corte de SGL **anormal** | ídem, −16 tecleado | `SGL_ANORMAL_MIN` = −16, borde `>` | ídem | AJ9-1 |
| Rótulo del SGL en pantalla | sólo el número | «SGL −18% · limítrofe», con color | ídem | AJ9-1 |
| Rótulo en el informe, EN SUMA, PDF y PPT | no había | **sigue sin haber** | el informe es descriptivo | AJ9-1 |
| SGL tipeado en positivo, en el papel | «SGL 18%» | «SGL −18%» | decisión de Maicol | AJ9-1 |
| Campo `#sgl`, `#sgl_gls` y columna `GLS (%)` | lo que el médico escriba | **sin cambios** | — | AJ9-1 |
| Banda de normalidad del cartel de plausibilidad | `[-25, -18]` tecleado | `[-25, SGL_NORMAL_MAX]` | ASE 2025 | AJ9-1 |
| Ficha de cardio-oncología, los dos cortes | tecleados | pintados desde las constantes, valor idéntico | ídem | AJ9-1 |
| Panel y filtro del Laboratorio | `-18` y `16` tecleados | leen las constantes, valores idénticos | ídem | AJ9-1 |
| `BSE_GRIS_GLS`, HFA-ICOS, HFA-PEFF, `amCalcSGL`, `eeEvalGLS`, `CO_UMBRAL_GLS_REL` | — | **sin cambios**, con el motivo escrito | otras guías / otros scores | — |
| Aviso de variabilidad de los territorios | no había | «La distribución varía entre pacientes» en pantalla | Cerqueira, folio 244 | AJ9-2 |
| Reserva «cuando es dominante», «en general», segmento 17 | no estaban | en la tarjeta ⓘ `contr-territorio` | ídem | AJ9-2 |
| Reparto de los 17 segmentos | — | **sin cambios** | ídem | — |
| Diferencia del segmento 15 entre Lang y Cerqueira | no estaba | **sigue sin estar**: no se pudo verificar | — | — |
| Escala de motilidad con «aneurisma» | cinco grados | **sin cambios**, declarado con chip en Referencias | Lang 2015 publica cuatro, folio 12 | AJ9-5 |
| Patrón de amiloidosis | «Relación ápice/base > 2.9» | «el promedio del ápex más de 2 veces el promedio del resto» | ASE 2025, consenso 2, folio 996 | AJ9-3 |
| Patrón de sobrecarga de presión | «Relación ápice/base <2.9 (vs >2.9 en amiloidosis)» | «Sin preservación apical: el promedio del ápex no llega al doble del resto» | ídem | AJ9-3 |
| Patrones de MCH | sin relación ápice/base | **sin cambios** | no hay fuente | — |
| Los quince rangos «SGL típico» | sin decir de dónde salen | **sin cambios**, con «Criterio de EcoSmart (ilustrativo)» pegado | ninguna | AJ9-3 |
| «Patognomónico» en el patrón de amiloidosis | — | **sin cambios**, reportado | Phelan da 93 % y 82 %; la Figura 6 muestra un imitador | AJ9-3 |
| Corte de 2,9 del score y sus tres puntos | — | **sin cambios** | Boldrini Tabla 3 · García-Pavía Tabla 2 folio 1558 | AJ9-4 |
| De dónde sale ese 2,9 | no se decía | tarjeta ⓘ: septal, cuatro cámaras, GE y Philips, S 67 % y E 77 % | Boldrini hojas 8, 17, 18 y 27 | AJ9-4 |
| Cómo calcula la app esa relación | dos campos genéricos | **sin cambios**, reportado con ejemplo medido | — | AJ9-4 |
| Ficha de Referencias de contractilidad y SGL | no existía | trece filas con tabla, folio y hoja | las seis fuentes | AJ9-5 |
| Clase y nivel en esa ficha | — | **ninguna**: estos documentos no los publican para estos valores | — | AJ9-5 |

**Fecha de consulta de las seis lecturas en imagen de esta tanda: 29/10/2026.**

---

## La tanda POP-V2 — el corte de lactato del posoperatorio (2026-10-29)

**Las dos fuentes se leyeron EN IMAGEN sobre el PDF original**, a 400 y 500 ppp, y no sobre el
texto extraído: el signo «mayor que» es justo lo que una extracción se come —la lección que la
AJ9 pagó con los signos menos del strain— y con el corte del lado equivocado el aviso saldría al
revés. **Es estricto en las dos.**

### Las dos fuentes, transcritas

| documento | archivo en disco | hoja · folio | lo que dice, literal |
|---|---|---|---|
| **Sinha SS, Morrow DA, Kapur NK, Kataria R, Roswell RO.** «2025 Concise Clinical Guidance: An ACC Expert Consensus Statement on the Evaluation and Management of Cardiogenic Shock». *J Am Coll Cardiol* 2025;**85(16):1618-1641** | `22_Hemodinamica_avanzada/sinha-et-al-2025-2025-concise-clinical-guidance-an-acc-expert-consensus-statement-on-the-evaluation-and-management-of.pdf` | **hoja 5 · folio 1622** | *«… a venous or arterial blood gas with evidence of metabolic acidosis, and elevated venous or arterial lactate (>2 mmol/L).»* |
| **Consenso de Shock Cardiogénico**, Sociedad Argentina de Cardiología. *Rev Argent Cardiol* 2024;**92 Supl. 3**, agosto 2024, ISSN 0034-7000 | `19_Pulmon_POCUS/COMPLETO-B-52.pdf` | **hoja 15 · folio 7** | *«El dosaje de ácido láctico es un excelente marcador de hipoperfusión tisular de oxígeno. Valores de AL > 2 mEq/L son indicadores de hipoxia celular.»* |

**La regla de folio del ACC 2025 se comprobó en el pie impreso de cuatro hojas seguidas:**
folio = hoja + 1617 (hoja 2 → 1619, hoja 3 → 1620, hoja 4 → 1621, hoja 5 → **1622**).
**La del consenso argentino se comprobó en su encabezado:** folio = hoja − 8 (hoja 14 → 6,
hoja 15 → **7**).

### ⚠️ TRES PREMISAS DE LA ORDEN ERAN FALSAS, Y ESTÁN MEDIDAS

1. **El consenso argentino NO está en la hoja 11: está en la 15.** La hoja 5 es su índice, donde
   «Lactato» aparece dos veces apuntando a los folios 7 y 17.
2. **Y está ARCHIVADO EN LA CARPETA EQUIVOCADA**, con un nombre que no lo nombra:
   `19_Pulmon_POCUS/COMPLETO-B-52.pdf`. Un censo **por nombre de archivo** no lo encuentra —es el
   mismo tropiezo que «VEXUS Tola.pdf», que la C1 documenta—. Se censó **por contenido** sobre
   los **185 PDF** de las 28 carpetas de la biblioteca, abriendo las dos primeras hojas de cada
   uno.
3. **El consenso argentino publica el corte en mEq/L, no en mmol/L.** Para el lactato son
   numéricamente equivalentes, pero la unidad impresa es otra y así se transcribe.

### Lo que esas fuentes publican y la app NO aplica

- El consenso argentino publica además **lactato ≥ 5 mmol/L** y **pH < 7,2** como predictores de
  mortalidad a 30 días (hoja 25, sección 4.1.1), y el **3,1 mmol/L** a la hora 8 como el valor de
  mayor poder de discriminación del subestudio del IABP-SHOCK II. **Ninguno de los tres se
  aplica**: la app muestra una señal con su valor y no gradúa pronóstico.
- Las dos fuentes usan el corte de 2 dentro de la clasificación **SCAI del shock** —el consenso
  argentino dice textualmente que «su elevación determina el estadio C»—. **Esta app no asigna
  etapas SCAI ni emite la etiqueta «shock cardiogénico»** (decisión de Maicol, 28/10/2026), y eso
  se declara en el globo ⓘ `pop-senales`.

### El corte que NO tiene fuente, y se declara

El **piso de la banda de precarga, 12 mmHg** (`POP_PCP_PRECARGA_MIN`), es criterio propio de esta
aplicación desde el primer commit del módulo y **ninguna de las dos fuentes lo publica**. Sale a
una constante en esta tanda para que el número esté una sola vez, no porque haya aparecido una
fuente.

### Cambios de evidencia

| qué | antes | hoy | por qué | commit |
|---|---|---|---|---|
| Corte de lactato | **no existía** — el módulo lo declaraba como dato sin interpretar | `POP_LACTATO_ALTO = 2`, estricto, que enciende una **señal** | las dos fuentes nuevas lo publican; el módulo no tenía ninguna que lo hiciera | POP-V2-5 |
| Corte de congestión del módulo | **18 escrito a mano**, cuatro veces | `UMBRAL_PCP_HUMEDO` | coincidía en el número con el dueño que ya tenía; era una segunda copia | POP-V2-5 |
| Piso de precarga del módulo | **12 escrito a mano**, cuatro veces | `POP_PCP_PRECARGA_MIN`, **sin fuente y declarado** | el número estaba dos veces dentro de la misma función | POP-V2-5 |
| Nota larga de la vasoplejia | en el cuerpo de la conclusión, seis renglones | globo ⓘ `pop-vaso`, **íntegra** | R2: las citas van en el ⓘ, y en la línea visible a lo sumo una | POP-V2-1 |
| Las dos fuentes del lactato | — | globo ⓘ `pop-senales` | la línea visible no lleva cita | POP-V2-5 |
| Rótulo «medida (línea arterial)» | — | `PAM_FUENTE_LBL.art` | la hoja del PDF imprime el rótulo, y «medida (Swan-Ganz)» sobre una línea arterial atribuiría la medición a un catéter que el paciente no tiene | POP-V2-3 |
| Patrón y cinco preguntas en el PPT | se publicaban | **fuera** | el papel del posoperatorio es descriptivo desde la G4, y el PPT era la única superficie firmada que seguía concluyendo | POP-V2-6 |
| Rótulo del patrón con el gasto bajo | «Sin patrón de bajo gasto ni vasoplejia» | «Índice cardíaco bajo, sin un patrón que lo explique» | el rótulo negaba lo que el número de arriba afirmaba | POP-V2-5 |

**Ningún corte clínico se movió de valor en esta tanda.** Los cinco que la conclusión usa valen
hoy lo mismo que el 28/10: 2,2 · 18 · 12 · 17 · 0,9.

## La tanda Y, Parte 1 — el strain en Referencias, el TRIV y el sexo (2026-10-29)

**Esta tanda NO estableció ningún corte clínico nuevo.** Lo que se leyó en imagen se leyó para
**decidir si se podía escribir algo**, y en los dos casos la respuesta fue que no: el corte del
TRIV no tiene fuente, y el borde de la Tabla 62 no había nada que alinear. Las dos lecturas están
abajo porque el próximo que mire esta zona necesita saber qué se abrió y qué dijo.

### ASE 2025 de corazón derecho — el IVRT del VD, leído en imagen

**Documento:** Mukherjee M y cols., «ASE Guidelines for the Echocardiographic Assessment of the
Right Heart», *J Am Soc Echocardiogr* 2025;38(3) — `03_VD_y_corazon_derecho/ASE-Right-Heart-Guidelines-May-2025.pdf`,
46 hojas. **Regla de folio comprobada en el pie impreso: folio = hoja del PDF + 140.** La hoja 28
lleva impreso «168» y la 29 «169».

**Hoja 28, folio 168 — texto, literal:** «IVRT can also be included into diastolic assessment and
is typically **≤73 ms** in normal healthy adults.»

**Hoja 29, folio 169 — Tabla 6, fila «RV IVRT, ms»**, verificada glifo por glifo sobre la imagen
renderizada a 500 ppp:

| Parámetro | Normal | Disfunción |
|---|---|---|
| RV IVRT, ms | **≤ 73** | **> 73** |

La tabla es la de la **función diastólica del VD** —sus otras filas son RVWT, tamaño y variación
inspiratoria de la VCI, E/A, DT, flujo anterógrado diastólico de la AP, S/D y predominio
diastólico de las venas suprahepáticas, e′/a′ y E/e′—.

⚠️ **EL 73 CONTESTA OTRA PREGUNTA QUE EL 75 DE LA APP.** La app usa `DT_TRIV_HTP_PANEL = 75` como
comentario de pantalla «a favor de HTP», y `DT_TRIV_HTP = 60` para la frase de signos indirectos
del informe **firmado**. **Ninguno de los dos está en la biblioteca**, y el 73 que sí está es un
criterio de **pseudonormal**, no de hipertensión pulmonar.

⚠️ **POR ESO EL COLOR Y EL SIGNIFICADO DE LA REFERENCIA DEL TRIV NO SE ESCRIBIERON.** La orden los
condicionaba a verificar el corte en la biblioteca, en imagen; se verificó y no se pudo. El campo y
la sincronización sí se hicieron. → `docs/PENDIENTES.md` **Y-b**.

### ESC 2024 de aorta — Tabla 62, folio 114, releída en imagen

**Documento:** `06_Aorta/Mazzolai_2024_Aorta.pdf`, edición de la SEC en español, 199 hojas.
**Regla de folio: folio = hoja del PDF**, 0-based, comprobada en el encabezado impreso.

«**Recomendaciones - tabla 62.** Recomendaciones sobre la cirugía aórtica en el síndrome de
Marfan», sus cuatro filas, transcritas de la imagen:

| # | Recomendación | Clase | Nivel |
|---|---|---|---|
| 1 | Cirugía indicada con SM y enfermedad de la raíz aórtica con un diámetro máximo de los senos aórticos **≥ 50 mm** | I | B |
| 2 | Reemplazo de raíz y ascendente con preservación valvular en SM o EATH con dilatación de raíz | I | B |
| 3 | **Puede considerarse** la cirugía con SM y aneurisma de la raíz con un diámetro máximo de los senos **≥ 45 mm** y factores de riesgo adicionales^c | **IIa** | **C** |
| 4 | SM con aneurisma de ascendente, arco, torácica descendente o abdominal **≥ 50 mm**: considerar reemplazo del segmento aneurismático | IIa | C |

⚠️ **Y EL 4b NO TENÍA NADA QUE ALINEAR: LA APP YA APLICA `≥ 45`.** Medido con `marfanEstado()`
sobre el árbol de HEAD, con síndrome de Marfan y factores de riesgo consignados:
**44,9 mm → `sin_indicacion`** · **45,0 mm → `cx_iia`**, «considerar cirugía de la aorta (ESC 2024,
Tabla 62 · folio 114, Clase IIa · Nivel C desde 45 mm con factores)» · 45,1 → igual · 50 → `cx_i`.
El dueño es `UMBRAL.marfan.iia = 45` con `maxAo >= u.iia`.

**El `maxAo > 45` que `G-c` citaba es el de LOEYS-DIETZ**, dentro de `if (sind === 'lds')`, y ahí
el operador estricto es **correcto**: su Tabla 66 (folio 116) dice «cuando el diámetro es SUPERIOR
A 45 mm». **`G-c` era un pendiente falso** y queda corregido en `docs/PENDIENTES.md`.

### ESC 2024 de aorta — Tabla 38, folio 80, leída en imagen (punto 6b: SÓLO LEER Y REPORTAR)

«**Recomendaciones - tabla 38.** Recomendaciones sobre la cirugía de la dilatación de raíz aórtica
y de la aorta ascendente **con válvula aórtica tricúspide** (véase también la tabla de evidencia
11)». **Tiene OCHO recomendaciones**, transcritas de la imagen:

| # | Recomendación | Clase | Nivel |
|---|---|---|---|
| 1 | Cirugía recomendada con dilatación de raíz o ascendente con VAo tricúspide y diámetro máximo **≥ 55 mm** | I | B |
| 2 | Reemplazo de la raíz con preservación valvular en centros con experiencia y resultados duraderos | I | B |
| 3 | AVK de por vida en todos los sometidos a Bentall con prótesis valvular mecánica | I | B |
| 4 | Dilatación de ascendente **tubular**, candidatos a cirugía con riesgo estimado bajo^c: considerar reemplazo cuando el diámetro máximo es **> 52 mm** | IIa | B |
| 5 | Cirugía por enfermedad de la VAo tricúspide con dilatación concomitante de raíz o ascendente tubular y riesgo bajo: considerar reemplazo cuando el diámetro máximo es **≥ 45 mm, o en otros casos ≥ 50 mm** | IIa | B |
| 6 | Aspirina 75-100 mg/día los 3 primeros meses tras cirugía con preservación valvular cuando no hay otras indicaciones basales de ACO | IIa | C |
| 7 | Cirugía cardiaca **no valvular aórtica** con dilatación concomitante de ascendente o raíz **≥ 50 mm**: considerar cirugía aórtica concomitante | IIa | C |
| 8 | **Se puede considerar** el reemplazo de ascendente o de raíz con un diámetro máximo **≥ 50 mm** en pacientes con dilatación de la aorta proximal, candidatos a cirugía con riesgo quirúrgico estimado bajo^c, **que presentan cualquiera de los ocho factores** | **IIb** | **B** |

**Los ocho factores de la fila 8**, literales: crecimiento del diámetro aórtico **≥ 3 mm al año** ·
hipertensión resistente^d · baja estatura **< 1,69 m** · fenotipo de raíz aórtica · longitud
aórtica^e **> 11 cm** · edad **< 50 años** · deseo de embarazo · coartación aórtica.

**Notas al pie, literales:** ^c «Riesgo individual del paciente **< 3%**». ^d «Hipertensión que no
se puede controlar adecuadamente pese a la administración de **tres o más fármacos** recomendados
por un médico con experiencia en el tratamiento de la hipertensión». ^e «La distancia curvilínea
en la línea central aórtica entre la unión ventriculoaórtica y el origen de la arteria
innominada». Y: «Para la enfermedad hereditaria de la aorta torácica y el aneurisma aórtico
torácico relacionado con válvula aórtica bicúspide **referimos al lector a la sección 10**».

⚠️ **LAS DOS LECTURAS PREVIAS QUE DISCREPABAN SON LAS DOS CIERTAS, Y DESCRIBEN COSAS DISTINTAS.**
«Una sola recomendación IIb·B con ocho factores» es la **fila 8**; «ocho recomendaciones» es la
**tabla entera**. No hay contradicción que resolver.

⚠️ **EL VALOR DE 50 mm APLICA A TRES FILAS DISTINTAS**, y por eso se prestaba a confusión:
la **5** («o en otros casos ≥ 50 mm», IIa·B), la **7** (cirugía cardiaca no valvular aórtica,
IIa·C) y la **8** (riesgo bajo con cualquiera de los ocho factores, IIb·B).

**No se implementó nada por este punto**, que es lo que la orden pide: la pantalla de la bicúspide
y la Evidencia no se tocaron.

### Tabla «Cambios de evidencia» de esta tanda

| Qué | Antes | Ahora | Fuente | Commit |
|---|---|---|---|---|
| Dónde se lee el resultado del strain de pared libre del VD | debajo del campo | fila del **cuadro de referencias**, debajo del índice de Tei | pedido del médico del 29/10/2026 | Y-1 |
| Su TEXTO | las tres bandas con sus cortes | **idéntico**, carácter por carácter | — | Y-1 |
| El TRIV tricuspídeo | un solo campo, en Doppler | **dos puertas**, sincronizadas en los dos sentidos | pedido del médico | Y-2 |
| El corte de 75 ms y su texto «a favor de HTP» | en la referencia del Doppler | **igual — no se movió ni se copió** | parado: la biblioteca publica 73 ms y para otra pregunta | Y-2 |
| El corte de 60 ms del informe firmado | `htpIndirectosFrase` | **igual** | — | Y-2 |
| Qué se re-evalúa al cargar o cambiar el sexo | sólo `calcDiastol` | además `calcAI`, `calcVI` y `calcAorta` | pedido del médico | Y-3 |
| Informe, raíz sin sexo entre 36 y 40 mm | «Raíz aórtica 39 mm — no se puede clasificar sin el sexo.» | «Raíz aórtica 39 mm.» | pedido del médico | Y-3 |
| Pantalla en esa franja | «No se puede clasificar sin el sexo» | **igual** | — | Y-3 |
| EN SUMA en esa franja | sin línea | **igual** | — | Y-3 |
| Pastilla de la raíz cuando vota el índice | «Dilatada (iDA >22 mm/m²)» | «iDA de 23 mm/m² (dilatada, iDA >22 mm/m²)» | pedido del médico | Y-3 |
| El redondeo del índice | `Math.round`, en el informe | **el mismo**, ahora también en la pastilla | — | Y-3 |
| El borde de 45 mm de la Tabla 62 | **ya era `≥`** | **igual — no había nada que alinear** | medido; `G-c` era falso | — |


---

## La tanda IMÁGENES — el banco de imágenes de Guardados y el esquema de la orejuela (2026-10-29)

⚠️ **ESTA TANDA NO ABRIÓ NINGUNA GUÍA, Y NO TIENE POR QUÉ.** No escribe contenido clínico: lo que
hace es una pantalla que lista imágenes ya guardadas, una marca por imagen, una exportación a
PowerPoint y un dibujo esquemático que publica las medidas que el médico cargó. La regla R6 de su
orden lo dice: «Nada clínico se inventa: esta tanda no escribe contenido clínico nuevo». **La tabla
«Cambios de evidencia» va vacía a propósito**, igual que en la tanda B.

El único texto con contenido clínico que el esquema podría haber publicado es un juicio de aptitud
—«apta» / «no apta» para un cierre percutáneo— y **no se escribió**: la orden lo prohíbe
expresamente y la elegibilidad sigue viviendo en su recuadro, con sus dos tablas de fabricante y
sus folios, que la tanda E dejó verificadas y que esta tanda no tocó.

### Las referencias visuales aprobadas, y qué se tomó de cada una

| Archivo en `docs/3d/` | Qué se tomó | Qué NO |
|---|---|---|
| `demo_guardados_imagenes_esquema_aprobado.html` | los dos botones en la fila del título, los meses plegables con miniaturas numeradas, la columna derecha con sus cuatro filtros, el armado del PPT con el **límite de 24** y los repartos **1 / 2 / 4**, el cuadrado negro de tapar datos, el aviso previo y la estrella de imagen con su nota | las etiquetas por tipo (2D, color, Doppler): **en la demo no son rótulos visibles**, son los cuatro dibujos sintéticos con que genera las imágenes de ejemplo, así que no hay nada que implementar. Y el **borrado** de imágenes desde la página, que la demo no trae |
| `demo_orejuela_esquema_aprobado.html` | las cuatro siluetas con su motor de geometría, la línea del ostium, la de la profundidad, el trazo del Doppler pulsado y los rótulos anatómicos | la **animación** (lo que se guarda es una imagen fija) y el cuestionario de trombo, que no estaba pedido |
| `demo_tga_3d_esquema_aprobado.html` | **nada**: se leyó para medir el costo de su librería | la librería (three.js r128) y su texto de «qué mirar en la ecografía», que la propia demo declara sin verificar |

### Lo que cuesta la librería 3D de la TGA, medido y no estimado

`https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` responde **200 con 603.445
bytes**. Incluirla dentro del archivo único costaría **0,60 MB** tal cual, o **0,81 MB** si fuera
por `data:` URL en base64. Sobre un `index.html` de 10,14 MB es un **+6,0 %**. No se agregó.

Los **hosts externos** de la app hoy son **dos**, con seis scripts entre ellos:

| Host | Scripts |
|---|---|
| `cdnjs.cloudflare.com` | jsPDF 2.5.1, Chart.js 4.4.1, xlsx 0.18.5, qrcode-generator 1.4.4, pdf.js 3.11.174 |
| `cdn.jsdelivr.net` | PptxGenJS 3.12.0 |

Hay además un enlace a `www.orthanc-server.com` en el panel de Orthanc, que es documentación y no
un recurso que la app cargue.

### Notas de trabajo que NO van en pantalla (regla R1)

- **El peso real de una imagen guardada**, medido pasando una captura sintética de 1024×768 por
  `_imgComprimir`, que es la puerta única de compresión de la app: `mini` (400×300, q 0,50) da
  **11.711** caracteres de `dataURL`; `media` (800×600, q 0,65), que es la calidad por omisión, da
  **65.183** —unos 48.870 bytes—; y `orig` no recomprime: devuelve la fuente, 600.662.
- **Lo que publica la barra de memoria de Guardados** son dos números de conjuntos distintos: el
  porcentaje sale de `navigator.storage.estimate()` —el origen entero— y los KB de
  `CeiboImg.uso().bytes` —sólo el store de imágenes—. Está declarado en `PENDIENTES.md` → IMG-b y
  no se tocó, porque cambiar un texto de pantalla es decisión de Maicol.
- **El video de un estudio borrado sobrevive a los dos recolectores que la app tiene**, medido:
  `CeiboVideo` no tiene `recolectar` y nadie lo llama. → `PENDIENTES.md` IMG-a.
- **El presupuesto de rendimiento** de la pantalla nueva, con 110 estudios y 1.650 imágenes
  (108,75 MB de `dataURL`): leer el store entero con `getAll()` 49-53 ms; armar las 1.650
  miniaturas de una vez 103 ms de DOM, 290 ms hasta pintar y 221 MB de heap; con
  `IntersectionObserver` 12 ms de DOM, 78 ms y 99 imágenes creadas. El índice sin `dataURL` por
  cursor: 137 ms y 174.571 caracteres de metadata.

### Tabla «Cambios de evidencia» de esta tanda

**Vacía a propósito.** Ni un corte, ni un umbral, ni una clase, ni un nivel, ni una tabla, ni un
folio, ni una frase clínica se movió, y está medido por dos caminos: el A/B de 132 escenas con sus
147.032 claves y sus 58.080 celdas de Excel, y el A/B dedicado con la orejuela **cargada**, donde
el informe sale idéntico al carácter (612 caracteres), el EN SUMA idéntico y las 440 columnas del
Excel idénticas clave por clave.

---

## La TANDA NOCTURNA, Parte A — la orejuela del ETE (2026-10-30)

Las seis fuentes del ⓘ nuevo de «Orejuela izquierda» se **leyeron en imagen** antes de escribir
una sola frase, renderizando cada hoja a 300-450 ppp con PyMuPDF. Lo que no coincidió con el
borrador de la orden **no se escribió**, y está en la tabla de «premisas falsas» de más abajo.

### Las cuatro fuentes que SÍ sostienen el ⓘ

| Clave | Documento | Dónde vive | Regla de folio |
|---|---|---|---|
| **[1] Meier 2014** | Meier B y cols., consenso EHRA/EAPCI de la orejuela, *Europace* 2014;16:1397-1416 | `23_Orejuela_izquierda/Meier_2014_EHRA-EAPCI_consenso_orejuela_Europace.pdf` | folio = hoja + 1396 (hoja 2 → 1398, comprobado en el pie impreso) |
| **[2] Glikson 2020** | Glikson M y cols., consenso EHRA/EAPCI de la orejuela, *EuroIntervention* 2020;**15**:1133-1180 | `23_Orejuela_izquierda/Glikson_2020_EHRA-EAPCI_consenso_orejuela_EuroIntervention.pdf` | folio = hoja + 1132 (hoja 8 → 1140, impreso al pie de esa hoja) |
| **[3] Saric 2016** | Saric M y cols., ASE, fuente embólica cardíaca, *J Am Soc Echocardiogr* 2016;29:1-42 | `21_Otros_hallazgos/Saric_2016_ASE_Fuente_embolica_masas.pdf` | folio = hoja (hoja 13 → 13, hoja 42 → 42) |
| **[4] Hahn 2013** | Hahn RT y cols., ASE/SCA, ETE multiplano, *J Am Soc Echocardiogr* 2013;26(9):921-964 | `14- ETE/PIIS0894731713005622.pdf` | folio = hoja + 920 (hoja 33 → 953, impreso al pie) |

⚠️ **La revista de Glikson es el VOLUMEN 15, no el 16.** El pie de cada hoja imprime
«EuroIntervention 2020;15:1133-1180».

### Lo verificado, frase por frase

- **El 90 %.** Meier 2014, folio 1397, literal: «It has been shown that in patients with
  non-valvular AF, 90% of thrombi are located in the LAA.» La misma oración sigue: «Thrombi
  detected in the LAA as well as a reduced LAA peak flow velocity were identified as independent
  predictors of an increased thrombo-embolic risk». **Son DOS los predictores que esa frase
  nombra, no tres** — ver la nota del contraste espontáneo más abajo.
- **El 75 %.** Saric 2016, folio 10, literal: «It is estimated that in approximately 75% of
  patients with cardioembolic episodes, emboli arise from the LAA and are thus presumed to be
  caused by atrial fibrillation.» ⚠️ El original dice «75 % de los PACIENTES con episodios
  cardioembólicos», no «75 % de los émbolos»: el ⓘ lo escribe como lo dice la fuente.
- **El contraste espontáneo como predictor independiente** NO sale de Meier: sale de
  Glikson 2020, folio 1134, literal: «Spontaneous echocardiographic contrast (SEC or smoke) seen
  during echocardiographic imaging, a surrogate for stasis, is an independent predictor for
  strokes in AF. Likewise, a reduction in LAA peak flow velocities indicative of stasis is an
  independent risk factor for stroke in patients with AF.» Y lo es **de ictus**, no de
  tromboembolia en general. El ⓘ separa las dos afirmaciones con sus dos citas.
- **Las cuatro frecuencias.** Glikson 2020, folio 1138, literal: «The most commonly adopted one
  consists of four shapes: chicken-wing (~48%; presence of a significant bend), windsock (~19%;
  single dominant lobe without a significant bend), cactus (~30%; dominant central lobe with
  multiple secondary lobes), and cauliflower (~3%; short LAA without a dominant lobe that
  branches into several lobes)». ⚠️ **Llevan «~»**, y el ⓘ dice «cerca del».
- **El volumen de muestra a 1-2 cm.** Hahn 2013, a caballo de los folios 953 y 954: «The pulsed
  Doppler sample volume is typically placed 1 to 2 cm from the orifice within the chamber.»
  ⚠️ Esa oración **no dice «en vistas medioesofágicas»**, así que el ⓘ no lo dice: escribe
  «dentro de la cavidad», que es lo que la fuente publica.
- **El 20 y el 40 cm/s.** Hahn 2013, folio 954, literal: «LA appendage emptying velocities of
  <20 cm/sec were associated with spontaneous echocardiographic contrast, thrombus formation, and
  embolic events. LA appendage emptying velocities >40 cm/sec predict a greater likelihood of
  sustained normal sinus rhythm after cardioversion from atrial fibrillation.»
- **El 27 cm/s.** Saric 2016, folio 13, literal: «In a substudy of the Stroke Prevention in Atrial
  Fibrillation trial… The presence of LAA clot (relative risk, 3.5), LAA peak flow velocity
  ≤27 cm/sec (relative risk, 1.7), and aortic plaque (relative risk, 2.1) were all associated with
  thromboembolic events.» ⚠️ Es **≤27**, con riesgo relativo 1,7, y en el subestudio del SPAF.
- **El aturdimiento tras la cardioversión.** Saric 2016, folio 12: «The phenomenon of LAA
  "stunning" was demonstrated on TEE by an increase in the intensity of SEC and the decrease in
  LAA Doppler flow velocities immediately after cardioversion of atrial fibrillation.»
- **Sensibilidad 100 %, especificidad 99 % y los trombos de menos de 2 mm.** Hahn 2013,
  folio 953, literal: «The sensitivity and specificity of TEE to diagnose thrombus in the LA
  appendage are 100% and 99%, respectively, but because of the complex nature of this structure,
  small (<2 mm) thrombi can be missed.»
- **Los músculos pectíneos.** Meier 2014, folio 1401: «in patients with prominent pectinate
  muscles which may be falsely interpreted as LAA thrombus».
- **El reborde.** Hahn 2013, folio 953: «Not infrequently, the ligament of Marshall causes a
  reverberation artifact that can be confused with thrombus. In this situation, a better position
  for imaging the LA appendage requires a deeper probe position in which the ridge is no longer
  between the cavity of the LA appendage and the probe.» ⚠️ Lo que confunde es un **artefacto de
  reverberación del ligamento de Marshall**, no el reborde tomado por una masa: el ⓘ lo dice así.
- **Trombo contra contraste espontáneo.** Hahn 2013, folio 953: «Organized thrombus is defined
  echocardiographically as a well-circumscribed, highly reflective mass with different texture
  from the atrial wall and uniform consistency. Spontaneous echocardiographic contrast, on the
  other hand, will not be well circumscribed or have uniform consistency. Its location may be
  dynamic with a "smokelike" appearance due to its slow motion.» Y para la duda: «prolonged
  observation in a single plane or using simultaneous multiple-plane imaging may be required to
  differentiate sludge from thrombus».
- **Descartar el trombo antes del cierre.** Meier 2014, folio 1401: «It is important to confirm
  the absence of LAA thrombi prior to LAA occlusion.» **Antes de la cardioversión**: Saric 2016,
  folio 13, que es donde está el fundamento del ACUTE.
- **Los cuatro ángulos.** Glikson 2020, folio 1140, literal: «For TOE measurements, both the LAA
  orifice and depth should be measured in at least four angles (0, 45, 90 and 135°), at the
  cardiac phase with largest dimension (end-systole)». Y en la misma hoja: «measurements of the
  LAA for device sizing can be different for devices, and manufacturer instructions for use
  should be adhered to», que es lo que sostiene «el punto de referencia difiere».

### Lo que se PARÓ y NO se escribió

| Frase del borrador | Por qué no entró |
|---|---|
| «Lo normal es 40 cm/s o más» | **Ninguna de las cuatro fuentes publica un valor normal de la velocidad de vaciamiento.** Hahn 2013 dice que por encima de 40 cm/s se predice mantener el **ritmo sinusal normal** tras la cardioversión: el adjetivo «normal» de esa oración es del ritmo, no de la velocidad. La app ya tenía escrito, en la ficha de Referencias, que la guía da los números y no los nombres. |
| «antes de la cardioversión, **la ablación** y el cierre percutáneo» | La cardioversión y el cierre están verificados. **La ablación no**: censadas las tres fuentes de la orejuela, ninguna recomienda descartar el trombo antes de una ablación —Meier la nombra sólo para dar la incidencia de trombo en pacientes anticoagulados que van a ablación—. El ⓘ dice las dos que sí. |
| «en vistas medioesofágicas» junto al volumen de muestra | La oración de Hahn 2013 que publica el 1-2 cm **no nombra la ventana**. |
| «Hahn 2021 (ASE, ETE en intervenciones estructurales), hojas 47, 52 y 53» | **Ese documento NO está en la biblioteca.** Lo que hay es Little SH, Rigolin VH y cols. (Hahn figura entre los autores), *Recommendations for Special Competency in Echocardiographic Guidance of Structural Heart Disease Interventions*, ASE, en `Estandar Informe/ASE ECO cardiopat estructural.pdf`, de **16 hojas**: las hojas 47, 52 y 53 no existen. Su hoja 12 sí publica los cuatro ángulos («at the following imaging angles: 0, 45, 90, and 135»), pero el ⓘ cita a Glikson, que es la fuente que se leyó para ese punto. |
| «ESC 2024 de fibrilación auricular, folios 3355 y 3359» | La guía **sí está** en la biblioteca, archivada en la carpeta equivocada (`22_Hemodinamica_avanzada/ehae176.pdf`, Van Gelder IC y cols., *Eur Heart J* 2024;45:3314-3414; folio = hoja + 3313). **Pero esos dos folios no hablan de la orejuela**: el 3355 es dronedarona y el ensayo CASTLE-AF, y el 3359 es ablación en insuficiencia cardíaca. Lo que esa guía publica sobre la orejuela está en los folios 3346 a 3349 y son **recomendaciones de cierre percutáneo**, que es justo lo que este ⓘ tiene prohibido llevar. No se cita. |

### Fechas de consulta (regla R5: sólo acá, nunca en pantalla)

Las cuatro fuentes del ⓘ se leyeron en imagen el **2026-10-30**. Las lecturas previas de Cowork
del 30/10/2026 que la orden menciona no se usaron como respaldo: cada número se volvió a abrir.

### Tabla «Cambios de evidencia» de esta parte

| Qué | Antes | Después | Fuente |
|---|---|---|---|
| ⓘ «Orejuela izquierda» | clonaba la ficha `ref-oai`, con el bloque de dispositivos, la frase «Ninguna guía de la biblioteca publica rangos de tamaño de dispositivo…» y el pie «Ficha de la pestaña Referencias» | texto propio, con siete bloques y cuatro fuentes numeradas; sin dispositivos, sin esa frase y sin ese pie | [1] [2] [3] [4] |
| Graduación del contraste espontáneo en cuatro grados | sin marca en el ⓘ | dice que es **criterio de la aplicación** | ninguna: las fuentes lo describen como un continuo |
| Valor «normal» de la velocidad de vaciamiento | no se afirmaba | **sigue sin afirmarse**, y ahora el ⓘ lo declara | — |

---

## La TANDA NOCTURNA, Parte B — AORTA-1 (2026-10-30)

### La fuente primaria, y su regla de folio

`06_Aorta/ESC 2024 aorta.pdf` — Mazzolai L y cols., *2024 ESC Guidelines for the management of
peripheral arterial and aortic diseases*, **Eur Heart J 2024;45:3538-3700**, 163 hojas. Es la
edición **INGLESA** y es la fuente primaria. La edición SEC —`Mazzolai_2024_Aorta.pdf`, 199
hojas— queda como cotejo.

**Regla de folio: folio = hoja + 3537**, comprobada en el pie impreso de tres hojas distintas
(hoja 10 → 3547, hoja 26 → 3563, hoja 105 → 3642).

⚠️ **LAS CITAS QUE LA APP YA TENÍA NO SE REESCRIBIERON**, que es lo que la orden pide: siguen con
el folio de la **edición SEC** —`MARFAN_FTE` dice «Tabla 62 · folio 114», «Tabla 66 · folio 116»,
«Tabla 58 · folio 111», «Tabla 38 · folio 80» y «Tabla 59 · folio 112»—. Esta tanda **no agregó
ninguna cita nueva a la pantalla**, así que no hubo ninguna que llevara los dos folios.

### Las ocho ubicaciones de la orden, verificadas una por una

| Qué | Hoja | Folio | ¿Coincide con la orden? |
|---|---|---|---|
| Figura 5 | 26 | 3563 | sí |
| Tabla 38 (válvula tricúspide) | 74 | 3611 | sí |
| Apartado 9.2.1.1 | 66 | 3603 | sí |
| Tabla 57 | 101 | 3638 | — |
| Tabla 58 (Turner) | 103 | 3640 | sí |
| Tabla 59 (Ehlers-Danlos vascular) | 104 | 3641 | sí |
| Tabla 62 (Marfan) | 105 | 3642 | sí |
| Tabla 66 (Loeys-Dietz) | 106-107 | 3643-3644 | sí |
| Tabla 67 (ACTA2) | 108 | 3645 | sí |
| Tabla 68 (bicúspide) | 110-111 | 3647-3648 | sí |

### Lo leído EN IMAGEN

**Figura 5 — hoja 26, folio 3563.** Título literal: «Anatomy and aortic segments and **upper
normal values** for aortic dimensions». Los ocho segmentos, varón / mujer:

| Segmento | Varón | Mujer |
|---|---|---|
| Seno de Valsalva | 40 mm | 34 mm |
| Unión sinotubular | 38 mm | 33 mm |
| Aorta ascendente | 40 mm | 36 mm |
| Cayado proximal | 37 mm | 34 mm |
| Cayado medio | 34 mm | 31 mm |
| Descendente proximal | 29 mm | 26 mm |
| Descendente distal | 23 mm | 20 mm |
| Aorta abdominal | 23 mm | 19 mm |

El seno de Valsalva lleva además **(<22 mm/m²)**. **Los ocho coinciden con los de la orden.**

⚠️ **LA FIGURA 5 Y EL APARTADO 9.2.1.1 NO DICEN LO MISMO DEL SENO, Y LA APP SIGUE AL APARTADO.**
El apartado 9.2.1.1 (folio 3603) dice literal: «aortic root dilatation can be suspected in male
adults when aortic diameter is **>40 mm** and in females at **>36 mm**, or with an indexed
diameter/BSA (aortic size index [ASI]) **>22 mm/m²**». La Figura 5 da **40 / 34** para el seno de
Valsalva. La app aplica **40 / 36**, que es el del apartado, verificado por la tanda G. **No se
tocó**; queda declarado en `docs/PENDIENTES.md` → **NOC-B-e**.

**Tabla 62 — Marfan — folio 3642.** Cuatro recomendaciones:
1. «Surgery is indicated in patients with MFS who have aortic root disease with a maximal aortic
   sinus diameter **≥50 mm**» — **I · B**
2. «Surgery to replace the aortic root and ascending aorta, using the **valve-sparing** surgery
   technique, is recommended…» — **I · B**
3. «Surgery **should be considered** in patients with MFS who have an aortic root aneurysm with a
   maximal aortic sinus diameter **≥45 mm** and additional risk factors» — **IIa · C**
4. «…aneurysm of the ascending aorta, aortic arch, descending thoracic aorta, or abdominal aorta
   of **≥50 mm**… should be considered» — **IIa · C**

Nota c (factores adicionales): historia familiar de disección con diámetros pequeños (<50 mm),
hipertensión resistente (tres o más antihipertensivos) y crecimiento ≥3 mm al año.

⚠️ **EL INGLÉS DICE «SHOULD BE CONSIDERED» PARA EL ≥45 mm, Y LA APP YA LO DICE ASÍ.** Censado:
el único «puede considerarse» de la app con un umbral es el de **Turner >25 mm/m², que es Clase
IIb**, donde «may be considered» es la formulación correcta. **No hubo nada que corregir.**

**Tabla 66 — Loeys-Dietz — folio 3644.** «Aortic root replacement should be considered… if the
aortic root diameter **exceeds 45 mm**» — **IIa · C**; y ajustar el umbral según el gen —
**IIb · C**. ⚠️ **«Exceeds» es ESTRICTO**, así que el `> 45` de la app es correcto, y eso está
medido: 45,0 no indica y 45,1 sí.

**Tabla 67 — ACTA2 — folio 3645.** «Prophylactic aortic root surgery should be considered with an
aortic diameter **≥45 mm, or lower in cases with other risk factors**» — **IIa · C**.

**Tabla 58 — Turner — folio 3640.** «≥15 years of age, have an ascending **ASI >23 mm/m²**, an
**AHI >23 mm/m**, a **z-score >3.5**, and have associated risk factors… or are planning
pregnancy» — **IIa · C**; y «**ASI >25 mm/m²**, **AHI >25 mm/m**, **z-score >4**, and who do not
have associated risk factors» — **IIb · C**.

⚠️ **EL ÍNDICE SE CALCULA SOBRE LA AORTA ASCENDENTE**, que es lo que dice «ascending ASI»: por eso
el B2 lo deriva de `marfan_ao_ascendente` y no del seno.
⚠️ **LA TABLA PUBLICA DOS ÍNDICES Y LA APP APLICA UNO.** Además del ASI (diámetro ÷ superficie
corporal) está el **AHI** (diámetro ÷ talla, mm/m), y los dos cortes van con un **z-score**. La
app sólo tiene el ASI. Declarado en `docs/PENDIENTES.md` → **NOC-B-d**.

**Tabla 59 — Ehlers-Danlos vascular — folio 3641.** Vigilancia vascular regular — **I · C**; y
celiprolol — **IIa · B**. ⚠️ **No publica ningún umbral de diámetro**, que es lo que la app ya
dice.

### Lo que se buscó y NO está en la app

**La aspirina tras cirugía con preservación valvular.** La orden pedía corregirla al sentido de la
edición inglesa si la app la mencionaba. Censado el documento entero: los tres usos de «aspirina»
son de otra cosa —pericarditis posterior al infarto, placas aórticas y la Tabla 22 del
posoperatorio—. **No hubo nada que corregir.**

### Las tres fuentes del ⓘ del TRIV, que NO están en la biblioteca

Howard LS y cols., *Eur Respir Rev* 2012;21:239-248 (acceso libre); Cabrita IZ y cols., *Eur Heart
J Cardiovasc Imaging* 2013;14:51-55 (sólo resumen); Bréchot N y cols., *Eur J Echocardiogr*
2008;9:547-554 (sólo resumen). **Las leyó Cowork el 29/10/2026**, y por eso el globo dice de dónde
viene cada número y qué tipo de trabajo es cada uno, en vez de presentarlos como un criterio.
Referencias **no** gana una entrada: el globo entra en la lista de «tarjetas sin botón».

### Tabla «Cambios de evidencia» de esta parte

| Qué | Antes | Después | Fuente |
|---|---|---|---|
| Fila del TRIV en las referencias de VD/AD | no existía | «TRIV (DTI) — dato de referencia», con el mismo texto que la de Doppler tricúspide | ninguna nueva: el 75 es decisión de pantalla ya declarada |
| ⓘ del TRIV | no existía | las tres fuentes nombradas, diciendo que es un dato de apoyo y que no suma a la probabilidad de HTP | Howard 2012, Cabrita 2013, Bréchot 2008 |
| Corte del TRIV del informe firmado | 60 ms | **60 ms, sin tocar** | — |
| Índice de tamaño aórtico de Turner | campo TIPEADO | **calculado** con la aorta ascendente y la superficie corporal | Tabla 58, folio 3640 («ascending ASI») |
| iDA de la raíz | entero | **un decimal** | — (es una convención de presentación) |
| Informe y EN SUMA de la aortopatía hereditaria | umbral, clase, nivel y tabla con su folio | **el síndrome, el diámetro y «dilatada»**; el índice sólo en Turner | lo retirado vive en la pantalla y en la Evidencia |

---

# La TANDA CORRECCIONES (2026-10-30)

Seis commits de código. **Una sola fuente nueva**, leída en imagen; el resto de la tanda no
escribe contenido clínico.

## La fuente nueva, leída EN IMAGEN

| Clave | Documento | Dónde vive | Regla de folio |
|---|---|---|---|
| **`meier2014`** | Meier B, Blaauw Y, Khattab AA, et al. *EHRA/EAPCI expert consensus statement on catheter-based left atrial appendage occlusion.* Europace 2014;16:1397-1416 | `23_Orejuela_izquierda/Meier_2014_EHRA-EAPCI_consenso_orejuela_Europace.pdf` | folio = hoja + 1396, **comprobado en el pie impreso de la hoja 5: «1401»** |

**Apartado «Pre-procedural assessment», folio 1401, hoja 5, renderizada a 400 ppp.** Literal:

> «It is important to confirm the absence of LAA thrombi prior to LAA occlusion. The presence of
> mobile thrombi is a contraindication for percutaneous LAA occlusion, since dislodgement of
> thrombus may occur with manipulation of sheaths or devices in the LAA. Currently, TOE is
> considered the reference technique for the detection of thrombi in the LAA.»

⚠️ **Ese apartado NO lleva clase ni nivel de evidencia**: es texto de consenso y no una tabla de
recomendaciones. La fila de la Evidencia lo publica como tal.

⚠️ **La frase del consenso habla de trombos MÓVILES, y la aplicación no registra la movilidad
del trombo.** La línea de la Evidencia nombra la condición de la fuente sin afirmar que este
trombo la cumpla.

⚠️ **La primera oración de ese apartado ya estaba verificada** en este archivo, en la sección de
la orejuela («Descartar el trombo antes del cierre»). Lo que esta tanda agrega es la **segunda**,
que es la que sostiene el hecho que el informe dejó de decir.

## Lo que NO tiene fuente, y se rotula

**El corte de 75 ms del TRIV tricuspídeo sigue sin fuente verificada en la biblioteca**, y eso no
cambió: la ASE 2025 de corazón derecho publica **≤ 73 ms** (hoja 28, folio 168, y Tabla 6, hoja
29, folio 169) y lo hace para la **función diastólica del VD**, que es otra pregunta. Lo que
cambió es que ese mismo 75 gobierna ahora también el informe firmado, así que la declaración
pasa a importar más: está en `docs/PENDIENTES.md` → **Y-b**, y el ⓘ «El TRIV del ventrículo
derecho» sigue diciendo de dónde sale cada número (Howard 2012 y Cabrita 2013, ninguno en la
biblioteca, leídos por Cowork el 29/10).

**La frase «gradiente AD-VD probablemente subestimado por disfunción del VD» es un CRITERIO DEL
MÉDICO sin fuente verificada en la biblioteca.** Se pidió a Cowork una búsqueda y no hay nada
verificado. Va rotulada **«CRITERIO DE ECOSMART — sin fuente verificada en la biblioteca»** en
dos lugares:
- el ⓘ «El TRIV del ventrículo derecho», en su bloque de lectura;
- la Evidencia de hipertensión pulmonar (`_indHTP`), bloque **«Lo que esta aplicación agrega y la
  guía no publica»**, junto con el corte de 75 ms.

El **informe firmado no lleva ese rótulo**, y es la regla de la casa: el papel no lleva citas ni
notas metodológicas. El panel explica; el papel afirma.

## Lo que sí sale de una fuente ya verificada, y no se movió

**«La velocidad de la insuficiencia tricuspídea no llega a rango de hipertensión pulmonar» es
`HTP_VRT_BAJA_MAX`**, 2,8 m/s **inclusive**: la banda de probabilidad baja de la **Figura 5 de la
ESC/ERS 2022, folio 28**, que esta aplicación ya aplicaba. No es un corte nuevo.

**«Ventrículo derecho disfuncionante» es el `OR` de cinco parámetros** —TAPSE, onda S′, FAC,
índice de Tei y strain de pared libre, cada uno contra su banda de la **Tabla 1 de la ASE 2025**—
que el informe ya usaba para decir «disfunción sistólica». Lo único que cambió es que ahora tiene
un dueño único, `vdDisfPresente()`. No es un criterio nuevo.

## La demo aprobada, como referencia de dibujo

`docs/3d/demo_orejuela_esquema_aprobado.html` **no es una fuente clínica**: es la maqueta
aprobada por el médico. De ella salen, sin reinterpretar, la geometría de la aurícula izquierda,
la elipse de la vena pulmonar superior izquierda, los dos puntos del anillo mitral, el grosor y
la punta de la línea del ostium, las dos capas de la silueta y el **receso** donde se adhiere el
trombo. También sus dos colores, que entran a la aplicación como `--esq-superficie` y
`--esq-acento-bg` con los valores de la demo en los dos temas.

**«Manga de viento» es el nombre de la demo**, y es el que traduce *windsock* de la clasificación
descriptiva de la guía de ETE de la ASE que el ⓘ de la orejuela ya citaba (Glikson 2020, folio
1138, con sus cuatro frecuencias). «Veleta» no es esa traducción. **El valor guardado sigue
siendo `veleta`**: cambiarlo sería migrar estudios guardados.

## Cambios de evidencia

| Qué | Antes | Ahora | Fuente | Commit |
|---|---|---|---|---|
| El veredicto de aptitud de la orejuela en el informe firmado | «no apto para cierre percutáneo (trombo presente)» | **retirado**; el papel publica las medidas | — (la app no hace recomendaciones) | COR-1 |
| El hecho del trombo móvil | no estaba en ninguna superficie | fila de Evidencia, sin clase ni nivel | Meier 2014, folio 1401, **leído en imagen** | COR-1 |
| El corte del TRIV del informe firmado | 60 ms | **75 ms**, estricto | decisión del médico; **sin fuente**, declarado | COR-2 |
| El corte del TRIV de pantalla | 75 ms | **el mismo 75**, una sola constante | ídem | COR-2 |
| La frase con la IT no medida | «Presenta elementos indirectos de HTP (…)» | «Velocidad de la insuficiencia tricuspídea no medida; con elementos a favor…» / «Con elementos a favor…» | decisión del médico | COR-2 |
| El gradiente subestimado | no existía | paréntesis con IT baja + VD disfuncionante | **CRITERIO DE ECOSMART**, rotulado | COR-2 |
| «no llega a rango de HTP» | — | `HTP_VRT_BAJA_MAX` 2,8 m/s inclusive | ESC/ERS 2022, Figura 5, folio 28 (ya aplicada) | COR-2 |
| El rótulo de la morfología | «Veleta» | **«Manga de viento»** | la demo aprobada; *windsock* de Glikson 2020, folio 1138 | COR-6 |
| El valor guardado de esa morfología | `veleta` | **`veleta`**, sin cambio | — | COR-6 |

## Notas de trabajo (R1)

- **El ⓘ del TRIV y la Evidencia de HTP llevan el rótulo; el informe no.** No es una omisión:
  es la regla del panel de Evidencia de este repositorio.
- **No se abrió ningún PDF más que el de Meier.** Todo lo demás que esta tanda cita sale del
  registro verificado de este archivo, escrito por las tandas que leyeron el original.
- **El barrido de veredictos del papel firmado** (1c) está en
  `docs/mapa/cor-correcciones.md` § 1, con su denominador: 64 escenas y 1.315.598 caracteres.


---

# La tanda AJUSTES-1 (2026-10-30)

## La ASE 2025 de corazón derecho, folios 164 y 165 — leídos EN IMAGEN

**Mukherjee M, Rudski LG, Addetia K, et al.** *Guidelines for the Echocardiographic Assessment
of the Right Heart in Adults and Special Considerations in Pulmonary Hypertension:
Recommendations from the American Society of Echocardiography.* J Am Soc Echocardiogr
2025;38(3):141-186. Archivo: `03_VD_y_corazon_derecho/ASE-Right-Heart-Guidelines-May-2025.pdf`.

**La regla de folio se comprobó en el PIE IMPRESO de las dos hojas**, no se dedujo:
hoja 24 → «164   Mukherjee, M et al»; hoja 25 → «Mukherjee, M et al   165». Es la
`folio = hoja + 140` que la entrada `aseDer2025` del registro ya declaraba.

### Folio 164 — las fuentes de error de la presión sistólica estimada (literal)

> «Several hemodynamic factors may also influence RVSP accuracy. **In severe PH with right heart
> failure, reduced RV contractility and decreased PA compliance impair the ability of the RV to
> generate sufficient force, resulting in a diminished RV-PA pressure gradient and unreliable
> RVSP measurements.** Assessing RVSP in the context of hemodynamically significant TR is also
> nuanced. Inadequate TR signal strength may underestimate RVSP, while severe TR with turbulent
> flow can result in a high velocity regurgitant signal leading to potential overestimation of
> RVSP. In FTR and/or malcoaptation of the tricuspid leaflets, the Doppler envelope can be
> truncated due to early equalization of RA-RV pressures as evidenced by laminar TR flow and a
> triangular CW Doppler signal contour, leading to underestimation of the RA-RV gradient.»

⚠️ **El gradiente que esa oración dice que disminuye es el RV-PA**, no el RA-RV. La
subestimación del **RA-RV** que el mismo folio nombra está atribuida a otra cosa: al truncamiento
del sobre Doppler por igualación precoz de presiones en la insuficiencia tricuspídea funcional.

### Tabla 5, folio 165 — transcrita fila por fila, en imagen

**«Common sources of error for hemodynamic assessment»**

| Source of error | Underestimation | Overestimation |
|---|:---:|:---:|
| **Significant RV failure and contractile dysfunction** | **X** | |
| TR jet signal over-gaining | | X |
| High output or hyperkinetic RV | | X |
| Atrial fibrillation and velocity after a premature contraction or pause, if a higher velocity is used | | X |
| Pulmonic stenosis | | X |
| RAP estimation\* | X | X |
| Limitations of the simplified Bernoulli equation | X | X |
| Unfavorable Theta angle >20 degrees (angle between ultrasound beam and direction of blood velocity) | X | |

⚠️ **La tabla NO nombra ningún gradiente**: habla de la evaluación hemodinámica.

### Qué se escribió con esto, y qué NO

**Se escribió**: que la guía sostiene «en parte» la frase del gradiente AD-VD subestimado, con
los dos folios, y las **tres salvedades** —falla *significativa* contra cualquiera de los cinco
parámetros de `vdDisfPresente()`; el gradiente que el folio 164 nombra es otro; y el
«probablemente» es del médico—.

**NO se escribió** que la ASE 2025 respalde la frase sin reservas, ni se citó la ESC/ERS 2022,
que respalda sólo la insuficiencia tricuspídea grave y es otra cosa.

## Lo que se paró y se reportó

| Qué pedía la orden | Qué se encontró | Qué se hizo |
|---|---|---|
| El rótulo «CRITERIO DE ECOSMART — sin fuente verificada» sobre «Considerar mayor complejidad», *si existe en la Evidencia o en Referencias* | **No existe**: censado el documento entero, su única aparición era el papel | se retiró del papel y se declaró la pérdida (`AJ1-b`) |
| «Verificá Contractilidad y SGL: si ya tienen el resumen al lado, no los cambies; si no, reportalo» | su resumen va **debajo** del dibujo, con la leyenda de colores al costado | **reportado, no tocado** (`AJ1-c`) |
| El orden de los diagramas en la fila de miniaturas | exigiría inventar un orden y persistirlo, o sea un campo guardado nuevo | **parado** (`AJ1-d`) |
| «Cactus — riesgo intermedio» pierde el riesgo | **«Manga de viento — riesgo intermedio» también lo dice**, y la orden no la nombra | **reportado, no tocado** (`AJ1-a`) |

## Cambios de evidencia

| Qué | Antes | Ahora | Fuente | Commit |
|---|---|---|---|---|
| El riesgo del cactus en el selector de morfología | «Cactus — riesgo intermedio» | **«Cactus»** | ninguna fuente de la biblioteca se lo asigna; las otras dos superficies ya no lo decían | AJ1-1 |
| El riesgo de la manga de viento | «— riesgo intermedio» | **igual**, sin tocar | — (fuera de la orden) | — |
| El riesgo del ala de pollo y de la coliflor | menor / mayor | **igual** | Glikson 2020, folio 1138 (ya citada) | — |
| «Considerar mayor complejidad para el cierre percutáneo» en el papel | con 3+ lóbulos y sin trombo | **retirada** | — (la app no hace recomendaciones) | AJ1-1 |
| La pastilla «Medidas de la orejuela» con trombo | «NO apto — trombo presente» | «Medidas publicadas — sin veredicto de aptitud» | — (ídem) | AJ1-1 |
| El recuadro «Doppler pulsado» sin velocidad cargada | se dibujaba, con «sin velocidad cargada» | **no se dibuja**; el lienzo baja a 262 px | — (decisión del médico) | AJ1-1 |
| La línea de la bicúspide en el EN SUMA | no existía / «VAB fenotipo R-L (rafe calcificado).» | «Válvula aórtica bicúspide (fenotipo …)» | las MISMAS constantes del informe | AJ1-3 |
| El rótulo de la frase del gradiente AD-VD | «CRITERIO DE ECOSMART — sin fuente verificada en la biblioteca» | **«CRITERIO DE ECOSMART, respaldado en parte por la ASE 2025»**, con los folios 164 y 165 y tres salvedades | ASE 2025, folio 164 y Tabla 5 folio 165, **leídos en imagen** | AJ1-4 |
| La frase del gradiente en el papel | «(gradiente AD-VD probablemente subestimado por disfunción del VD)» | **igual**, sin tocar | — | AJ1-4 |
| El corte de 75 ms del TRIV | «sin fuente verificada» | **igual**: sigue sin fuente | — | — |

## Notas de trabajo (R1)

- **Esta tanda abrió UN solo PDF**, el de la ASE 2025 de corazón derecho, y las dos hojas se
  leyeron renderizadas a 500 y 600 ppp. Todo lo demás que cita sale del registro verificado de
  este archivo.
- **El pie impreso se leyó en las dos hojas antes de usar el folio**, que es la regla de este
  repositorio para no citar por número de página de PDF.
- **Las tres salvedades van en el texto que se publica**, no sólo acá: una cita sin ellas haría
  que la fuente respalde algo que no dice.

---

# La tanda AORTA-2 (2026-10-30)

Tres commits de código. **Fuente primaria: la edición INGLESA.** «ESC 2024 aorta.pdf» (carpeta
`06_Aorta`; Mazzolai L y col., *Eur Heart J* 2024;45:3538-3700, doi 10.1093/eurheartj/ehae179,
**163 hojas**), con **folio = hoja + 3537**, comprobado en el pie impreso de cada hoja citada. La
edición de la SEC («Mazzolai_2024_Aorta.pdf», 199 hojas, folio = hoja − 1) se usó sólo de cotejo.
Las citas nuevas llevan **los dos folios**.

## 1 · Figura 5 — hoja 26, folio 3563 (SEC: hoja 29, folio 28), LEÍDA EN IMAGEN a 200 ppp

Título: «Anatomy and aortic segments and **upper normal values** for aortic dimensions». Los ocho
recuadros, transcritos tramo por tramo (varón y mujer, en milímetros):

| Tramo | Varón | Mujer |
|---|---|---|
| Sinus of Valsalva (<22 mm/m²) | 40 | 34 |
| Sinotubular junction | 38 | 33 |
| Ascending aorta | 40 | 36 |
| Proximal aortic arch | 37 | 34 |
| Mid aortic arch | 34 | 31 |
| Proximal descending aorta | 29 | 26 |
| Distal descending aorta | 23 | 20 |
| Abdominal aorta | 23 | 19 |

**Los ocho coinciden con los que la orden anticipa.** Lo que la figura publica es el **límite
superior de lo normal**, no un umbral de gravedad ni una indicación quirúrgica: por eso la
aplicación afirma «por encima del límite superior de lo normal» y no «dilatada».

⚠️ **La figura le da al seno de Valsalva 34 mm en la mujer y la aplicación aplica 36**, del
apartado 9.2.1.1. Es la discrepancia que el AJ4-1 ya declaró y que **no se tocó**: es decisión de
Maicol y sigue vigente.

## 2 · Recommendation Table 68 — hojas 110 y 111, folios 3647 y 3648, LEÍDA EN IMAGEN

«Recommendations for bicuspid aortic valve-associated aortopathy management». Las diez filas, con
su clase y su nivel; en **negrita** las cinco que esta tanda publica como umbrales de cirugía:

| Recomendación | Clase | Nivel |
|---|---|---|
| Con el primer diagnóstico de válvula bicúspide, ecocardiografía transtorácica inicial para medir los diámetros de la aorta a varios niveles | I | B |
| **Cirugía de la aortopatía bicúspide con un diámetro aórtico máximo ≥ 55 mm** | **I** | **B** |
| **Cirugía de la aortopatía bicúspide de fenotipo de raíz^c con un diámetro máximo ≥ 50 mm** | **I** | **B** |
| Tomografía o resonancia de toda la aorta torácica en el diagnóstico inicial, ante discrepancias entre controles, o cuando el diámetro supera 45 mm | I | C |
| Cribado por ecocardiografía de familiares de primer grado con fenotipo de raíz^c o insuficiencia aórtica aislada | I | C |
| Vigilancia seriada por ecocardiografía con un diámetro máximo > 40 mm, sin indicación de cirugía o tras cirugía valvular aislada: al año y después cada 2 o 3 años si está estable | I | C |
| Cribado por ecocardiografía de los familiares de primer grado de TODOS los pacientes con válvula bicúspide | IIa | B |
| **Con riesgo quirúrgico bajo y fenotipo ascendente^d, cirugía a considerar con un diámetro máximo > 52 mm** | **IIa** | **B** |
| **Con riesgo quirúrgico bajo y fenotipo ascendente, cirugía a considerar con ≥ 50 mm si concurre alguno de los nueve factores** | **IIa** | **C** |
| **En el paciente que se opera de la válvula aórtica, reemplazo de la raíz o de la ascendente con ≥ 45 mm** | **IIa** | **C** |

**Los nueve factores**, literales de la hoja 111: `Age <50 years` · `Shorter stature^e` ·
`Ascending aortic length ≥11 cm^f` · `Aortic diameter growth rate ≥3 mm per year^g` ·
`Family history of acute aortic syndrome` · `Aortic coarctation` · `Resistant hypertension^h` ·
`Concomitant non-aortic-valve cardiac surgery` · `Desire for pregnancy`.

**Las notas al pie**, transcritas:

- **^c** Root phenotype = aortic dilatation with sinus diameter > tubular diameter.
- **^d** Ascending phenotype = aortic dilatation with tubular diameter > sinus diameter.
- **^e** Patient height between 1.50 and 1.69 m (yielding a CSA/h ratio >13 cm²/m).
- **^f** Curvilinear distance at aortic centreline between the ventriculo-aortic junction and the
  origin of the innominate artery.
- **^g** In order to ascertain real rapid growth, side-by-side re-evaluation of images obtained
  with the same modality and technique should be performed.
- **^h** Hypertension persisting notwithstanding three or more antihypertensive medications
  prescribed by a physician with experience in hypertension treatment, including diuretics.

### La diferencia de traducción, que decide el verbo

Texto del cuerpo, **fuera de la tabla**, hoja 110, folio 3647, literal:

> «Surgery at >50 mm **may also be considered** in a shared decision with the patient, taking
> lifestyle and psychological factors into consideration.»

«May be considered» es el verbo de la **Clase IIb**; la edición de la SEC lo traduce «**se debe**
considerar», que es el de la **IIa**. Se usa el sentido del **inglés**, y la aplicación no le pone
clase a esa línea: la tabla no se la da.

## 3 · Recommendation Table 38 — hoja 74, folio 3611, LEÍDA EN IMAGEN (sólo inventario)

«Recommendations for surgery in aortic root and ascending aorta dilatation associated with
**tricuspid** aortic valve». Ocho recomendaciones, y **el 50 mm aparece en TRES filas con
condiciones distintas**, así que no puede mostrarse como un umbral único:

| Recomendación | Clase | Nivel |
|---|---|---|
| Cirugía con dilatación de raíz o ascendente y diámetro máximo ≥ 55 mm | I | B |
| Reemplazo de raíz con **preservación valvular**, en centros con experiencia y resultados duraderos esperables | I | B |
| **AVK de por vida** en todo paciente con Bentall con prótesis mecánica | I | B |
| Ascendente tubular con riesgo quirúrgico bajo^c: reemplazo a considerar con **> 52 mm** | IIa | B |
| En cirugía de la válvula aórtica tricúspide con dilatación concomitante y riesgo bajo: reemplazo a considerar con **≥ 45 mm, otherwise ≥ 50 mm** | IIa | B |
| **Aspirina** 75-100 mg/día los primeros 3 meses tras cirugía con preservación valvular, sin otra indicación de anticoagulación | IIa | C |
| Cirugía cardíaca **no** valvular aórtica con dilatación concomitante ≥ **50 mm**: cirugía aórtica concomitante a considerar | IIa | C |
| Reemplazo a considerar con **≥ 50 mm** y riesgo bajo^c si concurre alguno de **ocho** factores | IIb | B |

**Los ocho factores de la Tabla 38** son una lista **distinta** de los nueve de la Tabla 68:
crecimiento ≥3 mm/año · hipertensión resistente^d · **talla baja < 1,69 m** (sin el rango
1,50-1,69 ni el cociente área/talla) · **fenotipo de raíz** · longitud aórtica **> 11 cm** (no
«≥ 11») · edad < 50 años · deseo de embarazo · coartación aórtica. **No** tiene historia familiar
de síndrome aórtico agudo ni cirugía cardíaca concomitante, que sí están en la 68.

⚠️ **La fila del «≥ 45 mm, otherwise ≥ 50 mm» es ambigua en el original** y así figura: la guía no
dice cuál es la condición que separa los dos números. **No se implementó nada de la tricúspide.**

## 4 · ESC 2020 de cardiopatías congénitas del adulto — hoja 42, folio 604, LEÍDA EN IMAGEN

Baumgartner H y col., *Eur Heart J* 2021;42:563-645, edición inglesa («ESC congenitos en ingles
2020.pdf», carpeta `08_Cardiopatias_congenitas`, 84 hojas). **Folio = hoja + 562**, comprobado en
el pie impreso de la hoja 42.

«Recommendations for intervention in coarctation and re-coarctation of the aorta», las cuatro
filas:

| Recomendación | Clase | Nivel |
|---|---|---|
| Reparación de coartación o recoartación en el **hipertenso**^c con gradiente no invasivo aumentado confirmado de forma invasiva (pico-pico ≥ 20 mmHg), con preferencia por el stent cuando sea técnicamente factible | I | C |
| Stent a considerar en el **hipertenso**^c con estrechamiento ≥ 50 % respecto del diámetro aórtico al diafragma, **aunque** el pico-pico invasivo sea < 20 mmHg | IIa | C |
| Stent a considerar en el **normotenso**^c con gradiente no invasivo aumentado confirmado de forma invasiva (pico-pico ≥ 20 mmHg) | IIa | C |
| Stent **puede** considerarse en el **normotenso**^c con estrechamiento ≥ 50 %, aunque el pico-pico sea < 20 mmHg | IIb | C |

**Nota ^c**, literal: «Right arm ambulatory blood pressure monitoring **should be considered** for
the diagnosis of hypertension.»

Y del apartado 4.6.3 de la misma hoja, literal:

> «Cardiac catheterization with manometry (a peak-to-peak gradient ≥20 mmHg) indicates a
> haemodynamically significant CoA **in the absence of well-developed collaterals** and is
> performed in the setting of interventional treatment. It should be noted that, in patients under
> general anaesthesia, invasive measurement of gradient may be underestimated.»

### Lo que a los tres textos de la pantalla les FALTABA, y que esta lectura destapó

1. **«En ausencia de colaterales bien desarrolladas»** no estaba en ningún lado de la pantalla, y
   es la condición que vuelve engañoso justo al paciente que más colaterales tiene.
2. **El 50 % de estrechamiento no es «Clase IIb» a secas**, que es lo que el hint decía: es **IIa
   en el hipertenso** y **IIb en el normotenso**. El código de `coaConclusion` ya repartía las dos
   ramas bien; el texto de al lado publicaba una sola.
3. El monitoreo de 24 h en brazo derecho **«se debe considerar»**, no es obligatorio.

## Cambios de evidencia

| Qué | Antes | Ahora | Fuente | Commit |
|---|---|---|---|---|
| Corte de la unión sinotubular | 38 mm, un solo valor para los dos sexos, criterio propio | **38 en el varón y 33 en la mujer** | Figura 5, folios 3563 / 28, en imagen | AO2-1 |
| Corte de la aorta ascendente | 40 mm, un solo valor, criterio propio | **40 en el varón y 36 en la mujer** | ídem | AO2-1 |
| Qué se afirma por encima de esos dos cortes | «dilatada» | **«por encima del límite superior de lo normal»** | ídem: la figura publica límites de normalidad, no gravedad | AO2-1 |
| Operador de esos dos cortes | `>` estricto | **`>` estricto**, sin mover | — (la rama por sexo tenía el `>=` de la raíz escrito; se derivó de `incRef`) | AO2-1 |
| Corte del seno de Valsalva | 40 / 36 (apartado 9.2.1.1) | **igual**, sin tocar | — (decisión de Maicol del AJ4-1; la figura dice 34 en la mujer) | — |
| Corte del cayado y de la descendente | 40 y 35, criterio propio | **igual**, y ahora lo **declara** el chip gris | — (la figura parte cada uno en dos tramos; no hay correspondencia directa) | AO2-1 |
| Ficha de los dos segmentos alineados | `AOR-001`, «criterio propio», por verificar | **`AOR-005`, guía, verificada** | Figura 5 | AO2-1 |
| Hint del gradiente pico-pico | «Criterio ESC 2020 para indicar intervención. Confirmar de forma invasiva; la anestesia general puede subestimarlo.» | línea corta + texto completo en el ⓘ, **con la ausencia de colaterales** | ESC 2020, folio 604, en imagen | AO2-2 |
| Hint del estrechamiento relativo | «Umbral Clase IIb: ≥50 % independiente del gradiente.» | línea corta + ⓘ con **IIa en el hipertenso y IIb en el normotenso** | ídem | AO2-2 |
| Hint de la hipertensión | «Diagnóstico por monitoreo ambulatorio de 24 h en brazo derecho.» | línea corta + ⓘ con «se debe considerar» | ídem, nota ^c | AO2-2 |
| La coartación en el EN SUMA sin integrar | no aparecía; el resumen decía «sin alteraciones» | **línea descriptiva**: situación, istmo, gradientes | — (decisión del médico; sin clase ni folio) | AO2-2 |
| «cirugía Clase I B **SI** el fenotipo es de raíz» | con la mayúscula en medio | **«si»** | — (regla R3) | AO2-2 |
| Los cinco umbrales de la bicúspide | repetidos hasta cuatro veces en la misma sección | **una vez cada uno**, en `VAB_T68` | Tabla 68, folios 3647-3648, en imagen | AO2-2 y AO2-3 |
| El «más de 50 mm» en decisión compartida | no estaba | **está, y sin clase** | texto del cuerpo, folio 3647; la SEC lo traduce con el verbo de la IIa y se usa el del inglés | AO2-3 |
| Los nueve factores | dos estados: marcada o «no cuenta» | **tres estados**: sí, no, sin dato | — (decisión del médico; la lista ya era la de la Tabla 68) | AO2-3 |
| Las cuatro notas al pie de la Tabla 68 | el rango 1,50-1,69 estaba en el código, sin publicarse | **publicadas** en una nota de la sección | Tabla 68, hoja 111, folio 3648 | AO2-3 |
| Los ocho factores de la Tabla 38 (tricúspide) | — | **sólo inventariados**, nada implementado | Tabla 38, folio 3611, en imagen | — |

## Notas de trabajo (R1)

- **Esta tanda abrió DOS documentos**, los dos en su edición inglesa y los dos renderizados a
  200 ppp: la ESC 2024 de aorta (hojas 26, 74, 110 y 111) y la ESC 2020 de cardiopatías
  congénitas del adulto (hoja 42). **El pie impreso se leyó en cada hoja antes de usar el folio.**
- **La regla de folio de la edición inglesa de la ESC 2024 se comprobó en cuatro hojas**:
  26 → 3563, 74 → 3611, 110 → 3647 y 111 → 3648. La de la ESC 2020, en la hoja 42 → 604.
- **Las citas viejas no se reescribieron.** Las fichas anteriores citan la traducción de la SEC,
  cuyo folio es «hoja menos uno»; reescribir una cita verificada sin volver a abrirla es
  inventarla. Las **nuevas** llevan los dos folios, que es lo que la orden pide.
- **Lo que la lectura desmintió se reporta y no se corrige**: el corte del seno de Valsalva en la
  mujer sigue siendo 36 por decisión de Maicol, aunque la Figura 5 diga 34.

---

## La tanda D2 (2026-10-30) — cardio-oncología: la Tabla 4 entera, las tablas HFA-ICOS y el monitoreo

**TODO lo de abajo se leyó EN IMAGEN**, renderizando la página del PDF a 170-420 ppp, no sobre
texto extraído. Documento: Lyon AR, López-Fernández T, Couch LS y col., «2022 ESC Guidelines on
cardio-oncology», *Eur Heart J* 2022;43(41):4229-4361, edición **inglesa**
(`12_Cardio_oncologia/Lyon_2022_Cardio_oncologia.pdf`, 133 hojas).

**REGLA DE FOLIO: folio = hoja + 4228**, comprobada en el pie impreso de **siete** hojas
(18→4246, 19→4247, 20→4248, 21→4249, 36→4264, 45→4273, 83→4311).

### Tabla 4 — «Heart Failure Association–International Cardio-Oncology Society baseline cardiovascular toxicity risk stratification», hojas 18 y 19, folios 4246 y 4247

Las **seis** columnas, transcritas celda por celda a 420 ppp. Sólo se listan las filas que la
aplicación puede leer de sus casillas; la tabla trae además «Arterial vascular disease»,
«Abnormal ankle-brachial pressure index», «PH», «Arterial thrombosis with TKI», «Venous
thrombosis (DVT/PE)», «QTc ≥480 ms», «450 ≤ QTc < 480 ms (men); 460 ≤ QTc < 480 ms (women)»,
«Prior PI CV toxicity», «Prior IMiD CV toxicity», «LV hypertrophy», «Cardiac amyloidosis»,
«CVD 10-year risk score >20%», «Chronic kidney disease», «Proteinuria», «Hyperlipidaemia»,
«Family history of thrombophilia», «Dexamethasone >160 mg/month», «Includes anthracycline before
HER2-targeted therapy», «Anthracycline», «Trastuzumab», «RT to left chest or mediastinum» y
«Non-anthracycline chemotherapy», que esta aplicación **no** tiene como campo.

| Fila de la tabla | Antraciclinas | Anti-HER2 | Anti-VEGF | BCR-ABL | Mieloma | RAF/MEK |
|---|---|---|---|---|---|---|
| HF/cardiomyopathy/CTRCD | VH | VH | VH | H | VH | VH |
| Severe VHD | H | H | – | – | – | H |
| MI or PCI or CABG | H | H | VH | – | – | H |
| Stable angina | H | H | VH | – | – | H |
| Arrhythmia (nota a) | – | M2 | M2 | M2 | M2 | M1 |
| LVEF <50% | H | H | H | H | H | H |
| LVEF 50–54% | M2 | M2 | M2 | – | M2 | M2 |
| Elevated baseline cTn (nota b) | M1 | M2 | M1 | – | M2 | M2 |
| Elevated baseline NP (nota b) | M1 | M2 | M1 | – | H | M2 |
| Age ≥80 years | H | H | – | – | – | M1 |
| Age 65–79 years | M2 | M2 | – | – | – | M1 |
| Age ≥75 years | – | – | H | H | H | M1 |
| Age 65–74 years | – | – | M1 | M2 | M1 | M1 |
| Age ≥60 years | – | – | – | M1 | – | – |
| Hypertension (nota c) | M1 | M1 | H | M2 | M1 | M2 |
| DM (nota e) | M1 | M1 | M1 | M1 | M1 | M1 |
| Current smoker or significant smoking history | M1 | M1 | M1 | H | M1 | M1 |
| Obesity (BMI >30 kg/m²) | M1 | M1 | M1 | M1 | M1 | M1 |

**Regla de combinación, al pie de la hoja 19, literal:**
> «Risk level: Low risk = no risk factors OR one moderate1 risk factor; moderate risk (M) =
> moderate risk factors with a total of 2–4 points (Moderate 1 [M1] = 1 point; Moderate [M2] = 2
> points); high risk (H) = moderate risk factors with a total of ≥5 points OR any high-risk
> factor; very-high risk (VH) = any very-high risk factor.»

**Notas al pie usadas:** ^a «AF, atrial flutter, ventricular tachycardia, or ventricular
fibrillation». ^b «Elevated above the ULN of the local laboratory reference range». ^c «Systolic
BP >140 mmHg or diastolic BP >90 mmHg, or on treatment». ^e «HbA1c >7.0% or >53 mmol/mol, or on
treatment». ^g «High risk if anthracycline chemotherapy and trastuzumab delivered concurrently».

**Contraste con lo transcripto en `docs/PENDIENTES.md` → D-b: coincide en todo.** No hubo una
sola discrepancia, y por eso no se paró ningún fármaco.

### Recomendaciones-tabla 10 — «Recommendations for baseline risk assessment and monitoring during vascular endothelial growth factor inhibitors», hoja 36, folio 4264

| Recomendación | Clase | Nivel |
|---|---|---|
| BP measurement is recommended for patients treated with VEGFi, bevacizumab, or ramucirumab at every clinical visit. | I | C |
| Daily home monitoring of BP for patients treated with VEGFi during the first cycle, after each increase of VEGFi dose, and every 2–3 weeks thereafter is recommended. | I | C |
| In patients treated with VEGFi at moderate or high risk of QTc prolongation, QTc monitoring is recommended monthly during the first 3 months and every 3–6 months thereafter (nota d). | I | C |
| Baseline echocardiography is recommended in high- and very high-risk patients treated with VEGFi or bevacizumab. | I | C |
| Baseline echocardiography should be considered in low- and moderate-risk patients treated with a VEGFi or bevacizumab. | IIa | C |
| Echocardiography may be considered every 4 months during the first year in moderate-risk patients receiving VEGFi or bevacizumab. | IIb | C |
| Echocardiography should be considered every 3 months during the first year in high- and very high-risk patients receiving a VEGFi or bevacizumab (nota e). | IIa | C |
| Echocardiography every 6–12 months should be considered in moderate- and high-risk patients with cancer who require long-term treatment with a VEGFi. | IIa | C |
| NP may be considered at baseline and then every 4 months during the first year in moderate-risk patients receiving a VEGFi. | IIb | C |
| NP should be considered at baseline, 4 weeks after starting treatment, and them every 3 months during the first year in high- and very high-risk patients receiving a VEGFi. | IIa | C |

**Nota d:** «Consider an ECG 2 weeks after starting treatment in high-risk patients and new
monitoring in the case of any dose increase». **Nota e:** «An additional echocardiography 4 weeks
after starting treatment should be considered in selected high- and very high-risk patients
according to local availability, especially if cardiac biomarker surveillance is not available».

### Figura 20 — «Immune checkpoint inhibitors surveillance protocol», hoja 45, folio 4273

Seis columnas: **Baseline · C2 · C3 · C4 · Every 3C ^c · Every 6 M–12 M ^d**. Las clases salen de
los colores de su leyenda: verde Clase I, amarillo Clase IIa, naranja Clase IIb.

| Estudio | Riesgo bajo | Riesgo alto ^b |
|---|---|---|
| CV assessment ^a | Baseline **I** · Every 3C **I** · Every 6-12M **IIb** | Baseline **I** · Every 3C **I** · Every 6-12M **I** |
| ECG | Baseline **I** · C2, C3, C4 y Every 3C **IIa** · Every 6-12M **IIb** | Baseline **I** · C2, C3, C4 y Every 3C **IIa** · Every 6-12M **I** |
| TTE | Baseline **IIb** | Baseline **I** |
| cTn | Baseline **I** · C2, C3, C4 y Every 3C **IIa** | Baseline **I** · C2, C3, C4 y Every 3C **IIa** |
| NP | Baseline **I** · Every 6-12M **IIb** | Baseline **I** · Every 6-12M **I** |

**Nota a:** «Including physical examination, BP, lipid profile, and HbA1c». **Nota b:** «Dual ICI,
combination ICI-cardiotoxic therapy, ICI-related non-CV events, prior CTRCD or CVD». **Nota c:**
«Every three cycles until completion of therapy to detect subclinical ICI-related CV toxicity».
**Nota d:** «In patients who require long-term (>12 months) ICI treatment».

⚠️ **EL RIESGO ALTO DE ESTA FIGURA NO ES LA CATEGORÍA DE LA CALCULADORA.** Su nota b lo define
por un criterio propio; mezclarlos haría que la banda de riesgo basal eligiera un calendario que
no le corresponde. El globo lo dice.

### Recomendaciones-tabla 1 — «Recommendations for a general approach to cardiovascular toxicity risk categorization», hoja 21, folio 4249

Releída para el punto 4b, que pedía **verificar y reportar**, no cambiar:

| Recomendación | Clase | Nivel |
|---|---|---|
| CV toxicity risk stratification ^c before starting potentially cardiotoxic anticancer therapy is recommended in all patients with cancer. | I | B |
| Communicating the results of the CV toxicity risk assessment to the patient and other appropriate healthcare professionals is recommended. | I | C |
| The use of HFA-ICOS risk assessment should be considered to stratify CV toxicity risk in patients with cancer scheduled to receive cardiotoxic anticancer therapy. | IIa | C |
| It is recommended that patients categorized to be at low CV toxicity risk should proceed to anticancer therapy without delay. | I | C |
| In patients categorized at moderate CV toxicity risk, cardiology referral ^d **may be considered** ^e. | IIb | C |
| Cardiology referral ^d **is recommended** in high-risk and very high-risk patients before anticancer therapy ^f. | I | C |

**La app coincide con las tres categorías**, y por eso no se tocó nada: en riesgo bajo no muestra
acción, en moderado dice «se puede considerar derivar» y en alto y muy alto «derivación antes de
iniciar el tratamiento, salvo urgencia oncológica».

### Notas de trabajo (regla R1)

- **La carpeta tiene DOS PDF de la guía** y sólo uno es la edición inglesa completa:
  `Lyon_2022_Cardio_oncologia.pdf` (133 hojas). El otro, `Guía_ESC_2022_Cardiooncologia.pdf`, no
  se usó.
- **«Tabla 10» de la orden es la Recomendaciones-tabla 10**, no la «Table 10» del cuerpo del
  artículo —que existe, está en la hoja 82, folio 4310, y es otra cosa—. Se verificó cuál era
  antes de citarla.
- **Las tablas de esta guía se leen bien a 170 ppp** y sus celdas se confirmaron a 420; no hizo
  falta el tratamiento de las tablas que son imágenes.

### Cambios de evidencia

| Dónde | Qué decía | Qué dice | Fuente |
|---|---|---|---|
| calculadora, sin fármaco | clasificaba con el puntaje propio | «Elegí el fármaco para calcular el riesgo» | Tabla 4: una columna por fármaco |
| `coT4Pesos`, anti-VEGF | sin columna | las once filas de su columna | Tabla 4, folios 4246-4247 |
| `coT4Pesos`, BCR-ABL | sin columna | las once filas de su columna | ídem |
| `coT4Pesos`, mieloma múltiple | ni siquiera estaba en el selector | las once filas de su columna | ídem |
| `coT4Pesos`, RAF/MEK | ni siquiera estaba en el selector | las once filas de su columna | ídem |
| `_coT4Edad` | dos filas, iguales para todos | cinco filas repartidas por columna | ídem |
| línea de alcance | dos textos | uno: «la guía no lo define para este fármaco» | ya no queda fármaco con columna sin aplicar |
| `hfaicosTexto` | nombraba «HER2» a toda columna que no fuera antraciclinas | el nombre de su propia columna | ídem |
| tabla A de HFA-ICOS | doce factores con puntos fijos | la matriz de la Tabla 4, dibujada desde el dueño | ídem |
| tabla C de HFA-ICOS | «≥4 puntos o fármaco de muy alto riesgo» | la regla de combinación de la tabla | pie de la hoja 19 |
| tabla B de HFA-ICOS | bandas de riesgo por fármaco | **sin tocar**, declarada como no vinculante | no tiene equivalente en la Tabla 4 |
| fila ICI de monitoreo (×3) | «ECG y troponina basal y ante síntomas» | basal completo y controles por ciclo | Figura 20, folio 4273 |
| fila anti-VEGF de monitoreo (×3) | «PA, eco si síntomas o FEVI límite» | PA en cada visita y domiciliaria diaria, eco por riesgo | Rec.-tabla 10, folio 4264 |
| globo `co-monitoreo` | no existía | el calendario completo por riesgo, con sus clases | las dos de arriba |
| globo `co-riesgo-basal` | «las que sí tiene … todavía no están implementadas» | las seis columnas aplicadas | — |
| derivación por categoría | — | **verificada y sin cambiar** | Rec.-tabla 1, folio 4249 |

---

## La tanda AJUSTES-2 (2026-10-31)

### Lo que se leyó EN IMAGEN

**ESC 2024 de enfermedad arterial periférica y aórtica (Mazzolai y cols.), edición INGLESA**
(`06_Aorta/ESC 2024 aorta.pdf`, 163 hojas). **Regla de folio comprobada contra el índice del
propio documento: folio = hoja + 3537.** La hoja 112 → folio **3649**, y el índice de la hoja 7
dice «Figure 44 Criteria for significant coarctation/re-coarctation of the aorta and management
algorithm ……… 3649». Coincide.

**Figura 44, hoja 112 (folio 3649)** — «Suspicion of significant (re)coarctation: **any of the
following**», con SEIS criterios rotulados A a F:

| | criterio, transcripto |
|---|---|
| A | Non invasive (right arm-to-leg) BP gradient >20 mmHg |
| B | >50% narrowing on any imaging modality |
| C | Abdominal antegrade diastolic flow on DUS |
| D | Diastolic run off in the descending thoracic aorta on DUS |
| **E** | **Mean gradient >20 mmHg across the CoA region on DUS** |
| F | Collateral flow >30% on phase contrast CMR |

Y el algoritmo: cateterismo → **≥20 mmHg** / **<20 mmHg** → medición de presión arterial e
investigación → hipertensión → *Intervention (Class I)* con hipertensión y ≥20; *(Class IIa)* sin
hipertensión y ≥20; *(Class IIa)* con <20, hipertensión y ≥50 % de estrechamiento; y si no,
*Surveillance: TTE every year and CMR or CCT 3–5 years*.

⚠️ **EL «>35 mmHg peak gradient» NO ES UN CRITERIO DE LA LISTA, y por eso esta fuente se lee en
imagen.** Es un **rótulo dentro de la imagen ecocardiográfica del panel E**, que ilustra el
trazado Doppler. La extracción de texto plano lo devuelve mezclado con los criterios —«…adient
>20 mmHg across the CoA region on DUS … >35 mmHg peak gradient >20 mmHg mean gradient…»— y hace
creer que el gradiente **máximo** es uno de los seis. **No lo es.** Confirma el comentario del
trabajo H: «El máximo no figura en esa lista».

⚠️ **La app cita esta figura como «folio 120», que es el de la edición de la SEC.** No se
reescribió ninguna cita: esta tanda **no agregó ninguna**. Es la misma inconsistencia preexistente
que la TANDA NOCTURNA Parte B declaró.

### Lo que NO se agregó, y por qué

**Nada.** El punto 1c pedía que la Evidencia y el ⓘ tuvieran, con su fuente, lo que salió del
papel. **Ya lo tenían**, verificado antes de tocar nada y medido después:

| lo que salió del papel | dónde ya estaba |
|---|---|
| el criterio por Doppler de más de 20 mmHg | nota de `_indCoAo`: «el criterio de SOSPECHA por Doppler de la ESC 2024 es el gradiente MEDIO por encima de 20 mmHg … (Figura 44, folio 120)» |
| que el criterio de indicación es el pico-pico invasivo | la fila «Gradiente máximo por Doppler», la lista `clinica`, el bloque `guia` y el ⓘ `coa-card` («Es el criterio de indicación: el Doppler no lo reemplaza») |
| la figura y el folio de la ESC 2024 | «Figura 44» ×4 y «folio 120» ×4 |
| la clase y el nivel de la ESC 2020 | «Clase I» ×10, «Clase IIa» ×5, «Clase IIb» ×1, «Nivel C» ×3, «folio 604» |

Medido en Chrome: la sección de Evidencia, la tarjeta `evTarjetaCoa` y la cápsula de pantalla
salen **idénticas a HEAD**, y el censo de esos diecisiete marcadores da **el mismo número en los
dos árboles**.

### Notas de trabajo (regla R1)

- La **edición inglesa** de la ESC 2024 de aorta tiene **163 hojas**; `Mazzolai_2024_Aorta.pdf`,
  en la misma carpeta, tiene **199** y es otra edición. Para la regla folio = hoja + 3537 vale la
  primera.
- El barrido 6a necesitó **ampliar la lista de palabras de la orden**: no cubría las citas por
  **autor** («et al.») ni por **revista** («año;volumen»), y la única cita bibliográfica que
  queda en el papel —Beaubien-Souligny, *Ultrasound J* 2020;12(1):16— sólo apareció al agregarlos.

### Cambios de evidencia

| # | qué | antes | después | fuente |
|---|---|---|---|---|
| 1 | informe de la coartación | «…Coartación nativa con criterios de significación por Doppler (gradiente medio 25 mmHg, por encima de los 20 mmHg de la ESC 2024) — medir el gradiente pico-pico invasivo…(Figura 44, folio 120).» | «Coartación de aorta nativa. … Gradiente medio 25 mmHg, con criterios de significación por Doppler (mayor de 20 mmHg).» | decisión del médico |
| 2 | EN SUMA no integrado | «Coartación de aorta nativa (istmo 8 mm, gradiente medio 25 mmHg).» | «…, con criterios de significación por Doppler (mayor de 20 mmHg).» | ídem |
| 3 | EN SUMA integrado, claves de indicación | «indicación de intervención Clase I ESC 2020» | los INSUMOS: pico-pico invasivo, estrechamiento e hipertensión | ídem · cierra AO2-b |
| 4 | hoja del PDF de la coartación | recuadro «!!Segun la guia: …» | sin recuadro | ídem · cierra AO2-c |
| 5 | PPT, fila «Conclusión según guías» de la coartación | «Clase I · Nivel C (ESC 2024, Tabla 69 · folio 121) … Preferir stent…» | la cláusula descriptiva; vacía ⇒ la fila no se pinta | ídem (revierte la decisión del 2026-09-10 sólo para la coartación) |
| 6 | `sin_indicacion` | «sin criterios de intervención actuales según la ESC 2024 (Tabla 69 · folio 121) — seguimiento recomendado» | «sin criterios de intervención actuales» | ídem |
| 7 | las cuatro ramas `limitrofe` | pedían un estudio y citaban la guía | dos describen, dos no publican nada | ídem |
| 8 | `<option>` de la orejuela | «Manga de viento — riesgo intermedio» | «Manga de viento» | ninguna fuente de la biblioteca le asigna riesgo · cierra AJ1-a |
| 9 | informe y PDF, VExUS | «El grado VEXUS debe integrarse con la clínica.» | retirada; ya estaba en la Evidencia | decisión del médico · cierra COR-a en parte |
| 10 | informe, insuficiencia mitral severa | «…requiere seguimiento ecocardiográfico periódico y evaluación de indicación de intervención según evolución clínica.» | «…hallazgo de relevancia clínica.» | ídem; la indicación con su clase ya vive en la Evidencia |
| 11 | ⓘ de función del VD y fila del Doppler tricúspide | no decían nada del TRIV | el mismo texto del ⓘ ya aprobado, por un dueño único | pedido del médico; Howard 2012, Cabrita 2013 y Bréchot 2008, **sin cambiar una palabra** |
| 12 | ⓘ de tamaño del VD | nada | una línea que remite al de función | ídem |

⚠️ **NINGÚN CORTE, UMBRAL, CLASE, NIVEL, TABLA NI FOLIO SE MOVIÓ.** Lo único que cambia es **en
qué superficie se publica**. El 20 mmHg del Doppler, el 20 del pico-pico invasivo, el 50 % del
estrechamiento, el 75 ms del TRIV y las cuatro clases de la coartación son los mismos.

---

## La tanda IMÁGENES-3 (2026-10-31)

**Notas de trabajo, no contenido clínico.** Esta tanda **no agregó ni movió un solo corte, un
umbral, una clase, un nivel, una tabla ni un folio del contenido clínico de la app.** Lo que
hizo fue mover texto de una superficie a otra y cambiar la composición de unas hojas del PDF.
Su tabla de «Cambios de evidencia» va vacía a propósito, con una sola excepción, que es la
única cita que se **agregó**.

### La única cita agregada: el ⓘ de la coartación

| dónde | qué dice | fuente |
|---|---|---|
| ⓘ `coa-card`, bloque «Criterio de sospecha por Doppler» | el gradiente MEDIO por encima de 20 mmHg a través de la coartación es el criterio de SOSPECHA; ante ese hallazgo corresponde medir el gradiente pico-pico invasivo, que es el de INDICACIÓN | ESC 2024 de aorta, **Figura 44** |

⚠️ **LOS DOS FOLIOS, CON SU EDICIÓN, PORQUE DISCREPAN.** La app cita «folio 120» en el panel de
Evidencia y en `IND_REFS.f44`, que es la **edición en español de la SEC**. La lectura en imagen
que la orden trae es la **edición inglesa**, donde la Figura 44 está en la hoja 112 y su folio
impreso es el **3649**. Son el mismo contenido en dos ediciones. El ⓘ cita los dos; el registro
no se movió. Declarado en `docs/PENDIENTES.md` → **IMG3-f**.

⚠️ **ESTA TANDA NO ABRIÓ NINGÚN PDF DE GUÍA.** Los dos folios salen del enunciado de la orden,
que a su vez los trae del AJUSTES-2, donde sí se leyó en imagen. El criterio de los 20 mmHg y
su texto ya estaban en el panel de Evidencia de la app desde esa tanda, verificado antes de
retirarlo de la pantalla.

### Lo que SALIÓ de una superficie, y a dónde sigue estando

| frase | salió de | sigue en |
|---|---|---|
| «…por encima de los 20 mmHg de la ESC 2024 — medir el gradiente pico-pico invasivo, que es el criterio de indicación de la ESC 2024 (Figura 44, folio 120).» | la cápsula de pantalla de la coartación | `c.txt`, que es lo que lee el panel de Evidencia, y el ⓘ de esa fila |
| «Clase I · Nivel C (ESC 2024, Tabla 69 · folio 121)… Preferir stent…» y sus hermanas de las ramas de indicación | la cápsula de pantalla | `c.txt` y la Evidencia |
| «Graduación de Beaubien-Souligny et al., Ultrasound J 2020;12(1):16.» | el informe y la hoja del PDF del VExUS | `IND_REFS.vexus2020`, entera, con su DOI y su Figura 1 leída en imagen |
| «— ASE 2025» y sus ocho hermanas | la fila del PPT de la función diastólica | el span `#dd-interp` de pantalla, el ⓘ y la Evidencia de la diastólica |
| «ESC 2020, Clase IIa», «Task Force 2010», «indicaciones de intervención» y las demás | el PPT de congénitas | el cuerpo del informe, el panel de Evidencia y el panel de criterios de cada módulo |

### Verificado antes de retirar
- la **ESC 2020** del Ebstein está en su sección del panel de Evidencia;
- el **Task Force 2010** de la miocardiopatía arritmogénica encabeza su propio panel de
  criterios («📋 Ver criterios») y el rótulo de pantalla «Interpretación Task Force 2010»;
- la cita de **Beaubien-Souligny** ya estaba entera en `IND_REFS.vexus2020` y la citan las cinco
  filas de VExUS del panel.
Ninguna de las frases retiradas era la única aparición de su fuente.

### Lecturas técnicas de esta tanda, que no son clínicas
- **PptxGenJS 3.12.0** — los 477.529 bytes del bundle de `cdn.jsdelivr.net` tienen **cero**
  apariciones de `repeatCount`, `p:timing`, `cMediaNode` y de cualquier `loop*`. El XML de un
  paquete generado de verdad tampoco los trae. Ver `PENDIENTES.md` → **IMG3-a**.
- **pdf.js 3.11.174** de cdnjs — se usó sólo en el arnés `_probe_img3raster.mjs`, para
  rasterizar el PDF generado y mirar las hojas. **No entra a la app.**
- **El tamaño de un `.pptx` con video** — medido: 13.411 bytes de video dan un paquete de
  129.834, o sea los bytes del video más unos 116 KB de mazo. Los videos entran al zip ya
  comprimidos y no se inflan.

### Cambios de evidencia
*(vacía a propósito: esta tanda no cambió ningún contenido clínico. La única fila es la cita
agregada al ⓘ, arriba.)*

---

# La tanda TGA (2026-10-31) — el diagrama 3D de la transposición

## Tabla «Cambios de evidencia»

**VACÍA A PROPÓSITO.** Esta tanda **no agregó, no quitó y no movió una sola cita, clase, nivel,
tabla, folio ni corte clínico.** Lo que publica es descripción de lo cargado: la anatomía y la
cirugía que el médico eligió, y las comunicaciones que ya viven en sus módulos. El globo ⓘ del
diagrama **no lleva una sola cita**, y el motivo está escrito abajo.

## Por qué el ⓘ del diagrama no cita nada

Las tres cosas que el dibujo necesitaría respaldar —la descripción anatómica de la d-TGA, la de la
L-TGA y la de cada cirugía— vienen de `docs/3d/demo_tga_3d_esquema_aprobado.html`, que es material
de referencia **del médico** y no una guía leída en texto completo. La regla de este repositorio es
que **lo que no se leyó no se cita**, así que el globo explica **qué muestra** el dibujo y **de
dónde saca cada cosa** —qué campo da la anatomía, qué campo da la cirugía, de qué pestaña sale cada
comunicación—, que es verificable en el código y no necesita fuente clínica.

Las oraciones «Qué mirar en la ecografía» de la demo **no se implementaron**: es la decisión (b) del
médico. Queda en `docs/PENDIENTES.md` → `TGA-b`.

## Notas de trabajo

### El hash SRI de three.js r128, verificado por dos caminos
El 2026-10-31, los dos **coinciden**:

```
sha512-dLxUelApnYxpLt6K2iomGngnHO83iUvZytA3YjDUCjT0HDOHKXnVYdf3hU4JjM8uEhxf9nD1/ey98U3t2vZ0qQ==
```

- `curl -s "https://api.cdnjs.com/libraries/three.js/r128?fields=sri"` → campo `three.min.js`
- `curl -s ".../r128/three.min.js" | openssl dgst -sha512 -binary | openssl base64 -A`

### El formato OOXML del bucle de video — lo leído y lo NO verificado
Para el experimento de la Parte C se leyeron tres páginas de Microsoft Learn y una reproducción de
esquema de tercero. **El valor del bucle no quedó verificado contra la norma**, y por eso el
resultado es un archivo para que el médico abra y no una implementación. El detalle completo —cada
pieza del XML con la página de la que sale, y la lista de lo que no se pudo verificar— está en
`docs/PENDIENTES.md` → `TGA-f`.

Lo que sí quedó establecido, con cita:
- **`p:cTn`** es el elemento que lleva `repeatCount`, y su descripción verbatim es «This attribute
  describes the number of times the element should repeat, in units of thousandths. The possible
  values for this attribute are defined by the *ST_TLTime* simple type (§19.7.38)» — Microsoft
  Learn, página de `CommonTimeNode`.
- **`p:timing`** es padre de **`p:tnLst`** — Microsoft Learn, página de `TimeNodeList`: «Parent
  Elements: timing (§19.3.1.48); tmpl (§19.5.84)».
- **`p:video`** tiene a **`p:cMediaNode`** como único hijo declarado (§19.5.29) — Microsoft Learn,
  página de `Video`.
- **`p:tgtEl` > `p:spTgt spid`** es cómo el nodo de medio apunta al shape del video; sale del
  **ejemplo** de esa página, no de una definición.

**No verificado**: que `repeatCount` admita el literal `indefinite`. Las páginas de Microsoft Learn
**no contienen esa palabra**; la única fuente leída que la admite es la reproducción del esquema de
datypic (`t-p_ST_TLTime.html`), que describe `ST_TLTime` como unión de `xsd:unsignedInt` y
`ST_TLTimeIndefinite` con valor válido `indefinite`. La página de `MediaNode` dio **404**.

### Dos censos de esta tanda, con su control positivo

**1 · La recomendación de desfibrilador de la miocardiopatía hipertrófica NO vive fuera del
papel.** Es lo que deja la Parte B parada:

| dónde | menciones |
|---|---|
| el papel | **2** ← control positivo |
| la Evidencia de la MCH | 0 |
| los 74 globos ⓘ | 0 |
| las 62 fichas de Referencias | 0 |

**2 · Las cuatro comunicaciones de la demo YA existen en la app**, así que por la condición expresa
de la orden no se agregó ninguna: CIA y CIV en `sacc-cc-shunt`, el foramen oval en `sacc-cc-fop` y
el ductus en `sacc-cc-dap`.

---

# La tanda TGA-2 (2026-10-31) — la Evidencia de congénitas y la muerte súbita de la MCH

Todo lo que sigue se leyó **EN IMAGEN a 220 ppp**. Ningún dato clínico de esta tanda sale de la
memoria ni de una extracción de texto plano.

## Las dos fuentes, y sus dos reglas de folio comprobadas en el pie impreso

### 1 · ESC 2020 de cardiopatías congénitas del adulto, edición INGLESA

`08_Cardiopatias_congenitas/ESC congenitos en ingles 2020.pdf` — Baumgartner H, De Backer J,
Babu-Narayan SV, et al. *Eur Heart J* 2021;42(6):563-645. **84 hojas.**

**Regla de folio: folio = hoja del PDF + 562.** Comprobada en el pie impreso de cuatro hojas:

| hoja | folio impreso |
|---|---|
| 10 | 572 |
| 42 | 604 |
| 50 | 612 |
| 60 | 622 |

### 2 · ESC 2023 de miocardiopatías, edición INGLESA

`11_Miocardiopatias/ehad194.pdf` — Arbelo E, Protonotarios A, Gimeno JR, et al.
*Eur Heart J* 2023;44(37):3503-3626. **124 hojas.**

**Regla de folio: folio = hoja del PDF + 3502.** Comprobada en el pie impreso:

| hoja | folio impreso |
|---|---|
| 10 | 3512 |
| 50 | 3552 |
| 80 | 3582 |

⚠️ **ES OTRA ENTRADA DEL REGISTRO, Y POR ESO SE AGREGÓ `esc2023miocEn`.** La entrada
`esc2023mioc` que la app ya tenía describe la **traducción al español de la SEC**, cuyo folio sale
de «hoja del PDF − 1». Citar los folios 3561 y 3562 bajo esa entrada mandaría al lector a otras
páginas. Es el mismo criterio con el que el registro ya tiene dos entradas de la ESC 2020 de
congénitas.

---

## ESC 2020 · TGA después del switch auricular — hoja 57, folio 619

«Recommendations for intervention in transposition of the great arteries after atrial switch
operation». **Once filas**, transcriptas una por una:

| # | Recomendación (literal, traducida) | Clase | Nivel |
|---|---|---|---|
| **Indicaciones de intervención quirúrgica** ||||
| 1 | En el paciente **sintomático** con obstrucción de la aurícula venosa pulmonar, se recomienda la reparación quirúrgica (la intervención por catéter rara vez es posible) | I | C |
| 2 | En el paciente **sintomático** con estenosis del túnel no abordable por catéter, se recomienda la reparación quirúrgica | I | C |
| 3 | En el paciente **sintomático** con fugas del túnel no abordables por cierre con catéter, se recomienda la reparación quirúrgica | I | C |
| 4 | Con insuficiencia severa de la válvula auriculoventricular sistémica (tricúspide) y sin disfunción sistólica ventricular significativa (FE > 40 %), debe considerarse la reparación o el reemplazo valvular, **independientemente de los síntomas** | IIa | C |
| 5 | El cerclaje de la arteria pulmonar en el adulto, como entrenamiento del ventrículo izquierdo con switch arterial posterior, **no se recomienda** | III | C |
| **Indicaciones de intervención por catéter** ||||
| 6 | En el paciente **sintomático** con estenosis del túnel, se recomienda el stent cuando es técnicamente factible | I | C |
| 7 | En el paciente **sintomático** con fugas del túnel y cianosis en reposo o con el ejercicio, o con sospecha firme de embolia paradójica, se recomienda el stent cubierto o el cierre con dispositivo cuando es técnicamente factible | I | C |
| 8 | Con fugas del túnel y síntomas debidos al cortocircuito izquierda-derecha, se recomienda el stent cubierto o el cierre con dispositivo cuando es técnicamente factible | I | C |
| 9 | En el paciente **asintomático** con fugas del túnel y sobrecarga de volumen ventricular sustancial por el cortocircuito izquierda-derecha, debe considerarse el stent cubierto o el cierre con dispositivo cuando es técnicamente factible | IIa | C |
| 10 | En el paciente con una fuga del túnel que necesita marcapasos o desfibrilador, debe considerarse cerrarla con un stent cubierto, cuando es técnicamente factible, **antes** de colocar los electrodos transvenosos | IIa | C |
| 11 | En el paciente **asintomático** con estenosis del túnel, puede considerarse el stent cuando es técnicamente factible | IIb | C |

## ESC 2020 · TGA después del switch arterial — hoja 58, folio 620

«Recommendations for intervention in transposition of the great arteries after arterial switch
operation». **Tres filas:**

| # | Recomendación | Clase | Nivel |
|---|---|---|---|
| 1 | Se recomienda el stent o la cirugía, según el sustrato, para la **estenosis coronaria que causa isquemia** | I | C |
| 2 | Debe considerarse la **cirugía de la raíz neoaórtica** cuando ésta supera los **55 mm**, con talla adulta media. Para el reemplazo de la válvula neoaórtica por insuficiencia severa, remite a las guías de valvulopatías «con consideraciones especiales» | IIa | C |
| 3 | Debe considerarse el **stent de una rama pulmonar**, independientemente de los síntomas, si hay **más del 50 %** de reducción del diámetro **y** una presión sistólica del ventrículo derecho **por encima de 50 mmHg** o una perfusión pulmonar reducida atribuible | IIa | C |

Nota al pie c: «al aplicar la guía ESC/EACTS 2017 de valvulopatías para decidir operar, hay que
tener en cuenta que se trata de una reoperación y es técnicamente más difícil».

## ESC 2020 · Rastelli — hoja 58, folio 620 (apartado 4.12.4.3)

Texto del cuerpo, **no tabla**: «Si el cortocircuito izquierda-derecha a través de una CIV residual
causa síntomas o una sobrecarga de volumen sustancial del ventrículo izquierdo, debe realizarse
tratamiento quirúrgico o por catéter (**recomendación I C**)». Para la estenosis del conducto,
remite al apartado 4.14.

El apartado **4.14.1** (hoja 60, folio 622) nombra el **procedimiento de Rastelli** entre los
defectos complejos que llevan conducto entre el ventrículo derecho y la arteria pulmonar, que es lo
que hace que la tabla de abajo sea la que gobierna su conducto.

## ESC 2020 · Conducto ventrículo derecho-arteria pulmonar — hoja 60, folio 622

«Recommendations for intervention in right ventricular to pulmonary artery conduits». **Dos filas:**

| # | Recomendación | Clase | Nivel |
|---|---|---|---|
| 1 | El paciente **sintomático** con presión sistólica del ventrículo derecho **> 60 mmHg** (puede ser menor si el flujo está reducido) o con **insuficiencia pulmonar severa**^c debe intervenirse, con preferencia por la vía percutánea (TPVI) si es anatómicamente factible | I | C |
| 2 | El paciente **asintomático** con obstrucción severa del tracto de salida del ventrículo derecho o insuficiencia pulmonar severa debe considerarse para intervención, preferentemente por catéter si es anatómicamente factible, cuando hay **al menos uno** de: caída de la capacidad de ejercicio objetivada (CPET); dilatación progresiva del VD a VTSVDi ≥ 80 mL/m² o VTDVDi ≥ 160 mL/m², o progresión de la insuficiencia tricuspídea a moderada o más; deterioro progresivo de la función sistólica del VD; presión sistólica del VD > 80 mmHg | IIa | C |

Nota al pie c: «fracción regurgitante por resonancia > 30-40 %».

## ESC 2020 · Transposición congénitamente corregida — hoja 59, folio 621

«Recommendations for intervention in congenitally corrected transposition of the great arteries».
**Cuatro filas:**

| # | Recomendación | Clase | Nivel |
|---|---|---|---|
| 1 | En el paciente **sintomático** con insuficiencia tricuspídea severa y función sistólica del VD sistémico conservada o levemente deprimida (**FE > 40 %**), **está indicado** el reemplazo de la válvula tricúspide | I | C |
| 2 | En el paciente **asintomático** con insuficiencia tricuspídea severa y dilatación progresiva del VD sistémico o función sistólica levemente deprimida (**FE > 40 %**), debe considerarse el reemplazo | IIa | C |
| 3 | Debe considerarse la **estimulación biventricular** ante bloqueo auriculoventricular completo o un requerimiento de estimulación ventricular **> 40 %** | IIa | C |
| 4 | En el paciente **sintomático** con insuficiencia tricuspídea severa y función sistólica del VD sistémico deprimida **más que levemente** (**FE ≤ 40 %**), puede considerarse el reemplazo | IIb | C |

## ESC 2020 · Seguimiento de la TGA y de la ccTGA

- **4.12.5** (hoja 58, folio 620), literal: «Todos los pacientes con TGA, cualquiera sea el tipo de
  operación, deben verse al menos una vez al año en un centro especializado en cardiopatías
  congénitas del adulto, con atención a los problemas específicos descritos previamente». **Sin
  clase**: es texto del cuerpo.
- **4.12.6** (hoja 58, folio 620): ejercicio, embarazo y profilaxis de endocarditis **se remiten** a
  los apartados 3.4.6, 3.5.5 y 3.5.7. **No hay recomendación propia de la transposición**, y por eso
  el panel lo dice en vez de inventar una.
- **4.13.6** (hoja 60, folio 622), literal: «Los pacientes con ccTGA necesitan seguimiento de por
  vida en un centro especializado en cardiopatías congénitas del adulto, a intervalos anuales, en
  particular por los trastornos de conducción y la disfunción del ventrículo subaórtico y de su
  válvula auriculoventricular».

⚠️ **LA GUÍA NO PUBLICA NINGUNA TABLA DE INTERVENCIÓN PARA LA d-TGA NO OPERADA DEL ADULTO.** Las
tres situaciones que trata en el adulto son el switch auricular (4.12.2), el switch arterial
(4.12.3) y el Rastelli (4.12.4). Censado sobre las 84 hojas: no hay otra tabla de recomendaciones
de transposición. Es un hallazgo, no un olvido, y el panel lo dice.

## ESC 2020 · Comunicación interauricular — hoja 30, folio 592

«Recommendations for intervention in atrial septal defect (native and residual)». **Nueve filas:**

| # | Recomendación | Clase | Nivel |
|---|---|---|---|
| 1 | Con **sobrecarga de volumen del VD**^c y **sin** hipertensión arterial pulmonar (sin signos no invasivos de PAP elevada, o con RVP **< 3 UW** confirmada por cateterismo si los hay) ni enfermedad del VI, se recomienda el cierre **independientemente de los síntomas** | I | **B** |
| 2 | El **cierre con dispositivo** se recomienda como método de elección para el **ostium secundum** cuando es técnicamente adecuado | I | C |
| 3 | En el paciente de **edad avanzada** no apto para el cierre con dispositivo, se recomienda sopesar con cuidado el riesgo quirúrgico contra el beneficio | I | C |
| 4 | Con signos no invasivos de PAP elevada, la **medición invasiva de la RVP es obligatoria** | I | C |
| 5 | Con **enfermedad del VI**, se recomienda hacer el **test con balón** y sopesar el beneficio de eliminar el cortocircuito contra el efecto negativo del cierre por el aumento de la presión de llenado, considerando cierre, cierre fenestrado y no cierre | I | C |
| 6 | Ante **sospecha de embolia paradójica** (excluidas las otras causas), debe considerarse el cierre **independientemente del tamaño**, si no hay HAP ni enfermedad del VI | IIa | C |
| 7 | Con **RVP 3-5 UW**, debe considerarse el cierre cuando hay cortocircuito izquierda-derecha significativo (**Qp:Qs > 1,5**) | IIa | C |
| 8 | Con **RVP ≥ 5 UW**, puede considerarse el **cierre fenestrado** cuando la RVP baja de 5 UW tras el tratamiento dirigido de la HAP y persiste Qp:Qs > 1,5 | IIb | C |
| 9 | El cierre **no se recomienda** en fisiología de Eisenmenger, con HAP y RVP ≥ 5 UW pese al tratamiento dirigido, o con desaturación en el ejercicio^d | III | C |

Nota al pie **c**: «agrandamiento del VD con volumen latido aumentado».
Nota al pie **d**: «hay pocos datos para un corte preciso, pero por experiencia clínica sería una
caída de la saturación arterial de oxígeno < 90 %».

**Seguimiento, apartado 4.1.6 (hoja 31, folio 593):** control del cortocircuito residual, tamaño y
función del VD, insuficiencia tricuspídea y PAP por ecocardiografía, y arritmias por historia, ECG
y —sólo si está indicado— Holter. El reparado antes de los 25 años sin secuelas ni residuos
relevantes no necesita seguimiento regular, aunque paciente y médico deben saber de las
taquiarritmias tardías. Con cortocircuito residual, PAP elevada o arritmias —antes o después de la
reparación— y el reparado en la edad adulta (en particular > 40 años), seguimiento regular con
evaluación en centros especializados. Tras el cierre con dispositivo, control regular los dos
primeros años y después cada 3-5 años.

## ESC 2020 · Comunicación interventricular — hoja 33, folio 595

«Recommendations for intervention in ventricular septal defect (native and residual)». **Seis
filas:**

| # | Recomendación | Clase | Nivel |
|---|---|---|---|
| 1 | Con **sobrecarga de volumen del VI**^c y **sin** HAP (sin signos no invasivos de PAP elevada, o RVP **< 3 UW** confirmada por cateterismo si los hay), se recomienda el cierre **independientemente de los síntomas** | I | C |
| 2 | **Sin** cortocircuito significativo pero con **episodios repetidos de endocarditis**, debe considerarse el cierre | IIa | C |
| 3 | Con **prolapso de una valva aórtica** asociado al defecto que causa **insuficiencia aórtica progresiva**, debe considerarse la cirugía | IIa | C |
| 4 | Con HAP y **RVP 3-5 UW**, debe considerarse el cierre si persiste Qp:Qs > 1,5 | IIa | C |
| 5 | Con HAP y **RVP ≥ 5 UW**, puede considerarse el cierre si persiste Qp:Qs > 1,5, **pero exige una decisión individual cuidadosa en un centro experto** | IIb | C |
| 6 | El cierre **no se recomienda** en fisiología de Eisenmenger ni con HAP severa (RVP ≥ 5 UW) que se presenta con desaturación en el ejercicio^d | III | C |

Notas al pie **c** y **d**: idénticas a las de la CIA.

**Seguimiento, apartado 4.2.5 (hoja 33, folio 595):** excluir o valorar por ecocardiografía la
aparición de insuficiencia aórtica o tricuspídea, el grado del cortocircuito residual, la
disfunción del VI, la elevación de la PAP y la aparición de un ventrículo derecho de doble cámara.
Atención al bloqueo auriculoventricular completo: el que desarrolla bloqueo bifascicular o
trifascicular transitorio tras el cierre queda en riesgo en años posteriores. Con defecto residual
más que pequeño, lesiones valvulares o repercusión hemodinámica, control anual con evaluación en
centros especializados. Con defecto pequeño (nativo o residual, VI y PAP normales, asintomático) y
sin otra lesión, intervalos de 3-5 años pueden ser razonables. Tras el cierre con dispositivo,
control regular los dos primeros años y después cada 2-5 años; tras el cierre quirúrgico sin
anomalía residual, intervalos de 5 años.

⚠️ **LA DIVERGENCIA DE LA CIV NO SE RESOLVIÓ, Y ESTA TRANSCRIPCIÓN LA HACE VISIBLE.** La entrada
`escGuchCiv` del registro de citas declara desde antes de esta tanda que el criterio que la app
aplica no es el de esta tabla —la guía indica el cierre por sobrecarga de volumen del VI sin HAP
con independencia de los síntomas; su Qp/Qs es «> 1,5» y sólo dentro de los escenarios con HAP
establecida; y el corte de DDVI indexado > 32 mm/m² **no figura en el documento**—. Corregirlo es
contenido clínico y es decisión del médico.

## ESC 2023 de miocardiopatías · prevención de muerte súbita en la MCH — hojas 59 y 60, folios 3561 y 3562

«Recommendation Table 23 — Additional recommendations for prevention of sudden cardiac death in
patients with hypertrophic cardiomyopathy». **Nueve filas:**

| # | Recomendación | Clase | Nivel |
|---|---|---|---|
| **Prevención secundaria** ||||
| 1 | Se recomienda implantar un desfibrilador en el paciente que **sobrevivió a una parada cardíaca** por taquicardia o fibrilación ventricular, o que tuvo **taquicardia ventricular sostenida espontánea con compromiso hemodinámico** | I | B |
| **Prevención primaria** ||||
| 2 | La **calculadora HCM Risk-SCD** se recomienda para estimar el riesgo de muerte súbita a 5 años en el paciente de **16 años o más** | I | B |
| 3 | Los **modelos pediátricos validados** (p. ej. HCM Risk-Kids) se recomiendan en el **menor de 16 años** | I | B |
| 4 | Se recomienda estimar el riesgo a 5 años en la **primera evaluación** y reevaluarlo **cada 1 o 2 años**, o cuando cambie la situación clínica | I | B |
| 5 | Debe considerarse el desfibrilador con riesgo estimado a 5 años **≥ 6 %**, tras una evaluación clínica detallada que considere (i) el riesgo de complicaciones de por vida; (ii) el riesgo de mortalidad competitiva por la enfermedad y las comorbilidades; **Y** (iii) el impacto del desfibrilador en el estilo de vida, la situación socioeconómica y la salud psicológica | IIa | B |
| 6 | Con **aneurisma apical del VI**, debe considerarse decidir el desfibrilador de prevención primaria con el HCM Risk-SCD o un modelo pediátrico validado, **y no sólo por la presencia del aneurisma** | IIa | B |
| 7 | Puede considerarse el desfibrilador en pacientes concretos con riesgo estimado a 5 años **≥ 4 % y < 6 %**, tras la misma evaluación clínica detallada | IIb | B |
| 8 | En la banda de **bajo riesgo (< 4 %)**, la presencia de **realce tardío extenso (≥ 15 %)** en la resonancia puede considerarse en una decisión compartida, reconociendo que faltan datos sólidos sobre el efecto de cuantificar la cicatriz en la estimación personalizada | IIb | B |
| 9 | En la banda de **bajo riesgo (< 4 %)**, la presencia de **FEVI < 50 %** puede considerarse en una decisión compartida, con la misma salvedad | IIb | B |

**La Figura 16** (hoja 59, folio 3561), en su cuadro de prevención secundaria, agrega la condición
**«expectativa de vida ≥ 1 año»**.

⚠️ **EL MISMO DOCUMENTO ESCRIBE EL UMBRAL DEL REALCE DE DOS FORMAS.** La fila 8 de la tabla dice
**«≥ 15 %»** y la nota a de la Figura 16 dice **«> 15 %»**. Se usa el de la tabla, que es la
recomendación, y la discrepancia queda dicha en las notas de la sección. **No se corrige nada**: es
una discrepancia de la fuente, no de la app.

---

## Cambios de evidencia

| # | Qué cambió | Dónde | Fuente |
|---|---|---|---|
| 1 | El informe y el EN SUMA de la d-TGA operada con **Jatene** o con **Rastelli** dejan de afirmar que el ventrículo derecho es el sistémico y dejan de publicar conducta | `tgaConclusion`, `ccSumaLinea('tga')` | decisión del médico, 31/10/2026 |
| 2 | Tres campos de esa sección (`tga_func_vd`, `vd_bas`, `it_grado`) dejan de publicarse con esas dos cirugías | ídem | ídem · declarado en **TGA2-a** |
| 3 | El bloqueo AV se publica **sin** la cláusula «complicación esperable en la ccTGA» | ídem | ídem |
| 4 | El título del acordeón y su párrafo pasan a redacción neutra | pantalla de la TGA | ídem · declarado en **TGA2-b** |
| 5 | **Sección nueva** del panel: «Transposición de grandes arterias — indicaciones y seguimiento», 11/3/4/4 recomendaciones según la cirugía, más las generales, y 7/4/6/3 preguntas | `_indTGA` | ESC 2020, hojas 57 a 60, folios 619 a 622 |
| 6 | El panel dice que la guía **no publica tabla** para la d-TGA no operada del adulto | ídem | ESC 2020, apartados 4.12.2 a 4.12.4 |
| 7 | El panel dice que el ejercicio, el embarazo y la profilaxis **no tienen recomendación propia** de la transposición | ídem | ESC 2020, apartado 4.12.6, hoja 58, folio 620 |
| 8 | La Evidencia de la **CIA** publica las nueve filas de su tabla con clase y nivel, agrupadas, y nueve preguntas de tres estados | `_indCIA` | ESC 2020, hoja 30, folio 592 |
| 9 | Su **seguimiento** entra como bloque propio | ídem | ESC 2020, apartado 4.1.6, hoja 31, folio 593 |
| 10 | La escalera de resistencias de la CIA sale de la prosa de `notas` y pasa al bloque visible | ídem | ídem — **no cambió ningún número** |
| 11 | La Evidencia de la **CIV** publica las seis filas de su tabla con clase y nivel, y siete preguntas | `_indCIV` | ESC 2020, hoja 33, folio 595 |
| 12 | Su **seguimiento** entra como bloque propio | ídem | ESC 2020, apartado 4.2.5, hoja 33, folio 595 |
| 13 | **Sección nueva** del panel: «Miocardiopatía hipertrófica — prevención de muerte súbita», nueve recomendaciones y tres preguntas | `_indMCHSCD` | ESC 2023, Tabla 23, hojas 59 y 60, folios 3561 y 3562 |
| 14 | **Entrada nueva del registro de citas**: `esc2023miocEn`, la edición inglesa de la ESC 2023 de miocardiopatías, con su regla de folio | `IND_REFS` | — |
| 15 | El panel declara que el umbral del realce se escribe de dos formas en el mismo documento | `_indMCHSCD`, notas | ESC 2023, Tabla 23 contra Figura 16 |

**Lo que NO cambió**: ni un corte, ni un umbral, ni un rótulo de grado, ni una frase del informe
fuera de las de la fila 1 a 4. El criterio de la CIV sigue siendo el de la app, con su divergencia
declarada. Los cortes de la CIA, de la TGA y del score de la MCH no se tocaron.

## Notas de trabajo

### Censo de la carpeta 08, que la orden pide reportar
Lo que hay está en `docs/PENDIENTES.md` → **TGA2-d**. En una línea: además de la ESC 2020 que se
usó, está la **ACC/AHA/HRS/ISACHD/SCAI 2025** de congénitas del adulto (*Circulation*
2026;153:e115-e251, 137 hojas, dos copias y un resumen), que **no se leyó ni se citó**.

### Censo de la carpeta 11, y la fuente que falta
La **AHA/ACC 2020** de miocardiopatía hipertrófica **no está**. Lo que hay es la de **2024** (Ommen
y cols., *Circulation* 2024;149:e1239-e1311). Por eso la poda del PPT de la Parte C quedó PARADA →
**TGA2-c**.

### El documento de estudio de la carpeta 08 se usó SOLO como índice
`Estudio/Tratamiento_08_Cardiopatias_congenitas_del_adulto.docx` no se cita en ninguna parte, que
es lo que la orden manda. De hecho esta tanda ni lo abrió: las hojas se ubicaron buscando los
títulos de las tablas en el texto del propio PDF y después se leyeron **en imagen**.

---

# La tanda AJUSTES-3 (2026-10-31)

Cinco commits de código y documentación sobre el cierre de TGA-2 (`8d37a65`). Cierra **IMG3-a**,
**TGA2-b** y, en parte, **IMG3-g**.

## La fuente nueva: AHA/ACC 2024 de miocardiopatía hipertrófica

**Ommen SR, Ho CY, Asif IM, y cols.** *2024 AHA/ACC/AMSSM/HRS/PACES/SCMR Guideline for the
Management of Hypertrophic Cardiomyopathy.* **Circulation 2024;149(23):e1239-e1311.**
DOI: 10.1161/CIR.0000000000001250.
Archivo: `11_Miocardiopatias/ommen-et-al-2024-…-hypertrophic-cardiomyopathy-a-report.pdf`,
73 hojas. Leída **EN IMAGEN a 200 ppp**.

### La regla de folio, comprobada en el pie impreso

**folio = hoja del PDF + 1238.** Verificada en dos hojas por su pie impreso:

| hoja del PDF | pie impreso | folio |
|---|---|---|
| 26 | «Circulation. 2024;149:e1239–e1311 … June 4, 2024  **e1264**» | e1264 |
| 29 | «Circulation. 2024;149:e1239–e1311 … June 4, 2024  **e1267**» | e1267 |

Y comprobada además contra los folios que cada página imprime en su encabezado de rango, en las
hojas 1, 5, 21, 31 y 41 (e1243, e1259, e1269, e1279).

### Apartado 7.2 «Patient Selection for ICD Placement» — hoja 29, folio e1267

Tabla **«Recommendations for ICD Placement in High-Risk Patients With HCM»**, transcripta fila por
fila de la imagen:

| # | COR | LOE | Recomendación (literal, traducida) |
|---|---|---|---|
| 1 | 1 | C-EO | Se recomienda aplicar el juicio clínico individual al valorar el peso pronóstico de los marcadores de riesgo convencionales dentro del perfil clínico del paciente, junto con una discusión completa y equilibrada de la evidencia, los beneficios y los riesgos estimados, para que el paciente, plenamente informado, participe activamente en la decisión sobre el desfibrilador |
| 2 | 1 | B-NR | Con parada cardíaca previa documentada o taquicardia ventricular sostenida, se recomienda implantar un desfibrilador |
| 3 | **2a** | **B-NR** | **En el paciente ADULTO con uno o más factores mayores de riesgo de muerte súbita, es razonable ofrecer un desfibrilador.** Esos factores mayores incluyen (Figura 3, Tabla 8): **a.** muerte súbita atribuida de forma definitiva o probable a la miocardiopatía hipertrófica en uno o más familiares de primer grado o cercanos de **50 años o menos**; **b.** hipertrofia masiva **≥30 mm** en cualquier segmento del ventrículo izquierdo; **c.** uno o más episodios recientes de síncope que la historia clínica haga sospechar **arrítmico** (es decir, improbablemente neurocardiogénico [vasovagal] o ligado a la obstrucción del tracto de salida); **d.** aneurisma apical del ventrículo izquierdo con cicatriz transmural o realce tardío; **e.** disfunción sistólica del ventrículo izquierdo (**FE <50 %**) |
| 4 | 2a | B-NR | En el NIÑO con uno o más factores de riesgo convencionales —síncope inexplicado, hipertrofia masiva, taquicardia ventricular no sostenida o antecedente familiar de muerte súbita precoz por la enfermedad—, el desfibrilador es razonable después de considerar las tasas relativamente altas de complicación del implante a largo plazo en pacientes jóvenes |
| 5 | 2a | B-NR | Con uno o más factores mayores, discutir el riesgo estimado de muerte súbita a 5 años y las tasas de mortalidad puede ser útil durante la decisión compartida sobre el desfibrilador |
| 6 | **2b** | **B-NR** | **En adultos seleccionados SIN factores mayores de riesgo tras la evaluación clínica, o en quienes la decisión de implantar siga siendo incierta, puede considerarse el desfibrilador si hay realce tardío extenso por resonancia con contraste o taquicardia ventricular no sostenida en el monitoreo ambulatorio** |
| 7 | 2b | B-NR | En pediatría puede ser útil considerar factores adicionales, como el realce tardío extenso y la disfunción sistólica, en la estratificación del riesgo para la decisión compartida |
| 8 | **3: Daño** | B-NR | En el paciente **sin factores de riesgo**, no debe implantarse un desfibrilador |
| 9 | **3: Daño** | B-NR | No debe implantarse un desfibrilador con el **solo propósito** de permitir la participación en deportes de competición |

### Lo que se coteja contra la app, y coincide

La app publica «AHA/ACC 2020: N factores mayores de 5 — desfibrilador razonable (Clase IIa)» y su
árbitro Clase IIb. Cotejado contra la recomendación 3 y la 6:

| la guía (folio e1267) | `mchAHA` | |
|---|---|---|
| a. muerte súbita en familiar de primer grado o cercano ≤50 años | `fam.aha.cumple` → «historia familiar de muerte súbita por MCH en familiar de primer grado o cercano ≤50 años» | ✓ |
| b. hipertrofia masiva ≥30 mm en cualquier segmento | `espH.valor >= 30` → «espesor máximo ≥30 mm» | ✓ |
| c. ≥1 síncope reciente sospechado arrítmico | `mch_sincope` → «síncope inexplicado reciente» | ✓ |
| d. aneurisma apical con cicatriz transmural o realce tardío | `mch_aneurisma_apical` → «aneurisma apical del ventrículo izquierdo» | ✓ |
| e. disfunción sistólica (FE <50 %) | `feviH.valor < 50` → «disfunción sistólica del VI (FEVI <50 %)» | ✓ |
| **cinco** factores | `MCH_AHA_N_MAYORES = 5` | ✓ |
| COR **2a**, «it is reasonable to offer an ICD» | «desfibrilador razonable (**Clase IIa**)» | ✓ |
| rec. 6, COR **2b**: realce tardío extenso **o** TVNS, sin factores mayores | los dos árbitros, clase `iib` | ✓ |

**La única discrepancia es el año de la etiqueta**: la app rotula «AHA/ACC 2020» y la edición
leída es la de **2024**. La de 2020 **no está en la biblioteca**, censada. **Reportado y sin
tocar** → `docs/PENDIENTES.md` → **AJ3-a**.

## La procedencia del árbol de tiempo del bucle

No es una fuente clínica y no se leyó de nuevo en esta tanda: la transcribió la tanda TGA desde
Microsoft Learn, y vive en `scripts/_exp_pptbucle.py`. Se repite acá porque es lo que el código
de `_pptxBucleVideos` implementa:

| etiqueta | de dónde sale |
|---|---|
| `p:timing` → `p:tnLst` | página de *TimeNodeList*: «Parent Elements: timing (19.3.1.48); tmpl (19.5.84)» |
| `p:par` | hijo declarado de `p:tnLst` en esa misma página |
| `p:video` | hijo de `childTnLst` / `subTnLst` / `tnLst`, según la página de *Video* |
| `p:cMediaNode` | único hijo declarado de `p:video` en esa página (19.5.29) |
| `p:cTn` con `repeatCount` | `p:cMediaNode` figura entre los padres de `p:cTn`; `repeatCount` es atributo suyo: «the number of times the element should repeat … defined by the ST_TLTime simple type (19.7.38)» |
| `p:tgtEl` → `p:spTgt spid` | del EJEMPLO de la página de *Video*: «its child spTgt element specifies that the shape which contains the video to be played has a shape ID of 4» |

⚠️ **LO QUE SIGUE SIN ESTAR VERIFICADO EN LA NORMA, Y SE REPITE ACÁ: el VALOR `indefinite`.** Las
páginas de Microsoft Learn no contienen esa palabra y remiten a `ST_TLTime` (19.7.38), que no se
pudo leer en el texto de ISO/IEC 29500-1. La única fuente leída que admite el literal es la
reproducción del esquema de **datypic**, que es un tercero.

**Lo que lo sostiene no es la norma: es la prueba.** La tanda TGA generó un `.pptx` con ese XML
fuera del producto y **el médico lo abrió en PowerPoint el 31/10/2026: no pidió reparar y el video
se repite sin parar.** Ese archivo —`~/Desktop/ceibo-experimento-ppt-bucle/experimento_bucle_video.pptx`,
fuera del repositorio— se leyó **sin modificarlo** y el `p:timing` que la app escribe es idéntico
al suyo carácter por carácter, salvo el valor del `spid`.

## La ESC 2020 que respalda el CONCEPTO de la cláusula de la IT sistémica

Ya transcripta en este registro: **ESC 2020 de congénitas del adulto, hoja 57, folio 619**, tabla
de intervención tras switch auricular, **recomendación 4, IIa · C** — «Con insuficiencia severa de
la válvula auriculoventricular sistémica (tricúspide) y sin disfunción sistólica ventricular
significativa (FE > 40 %), debe considerarse la reparación o el reemplazo valvular,
**independientemente de los síntomas**».

Ese «independientemente de los síntomas» es el criterio de una **mitral** y no el de una
tricúspide nativa, así que respalda el **concepto**. **No escribe la analogía**, y por eso la
cláusula va al ⓘ rotulada **«Criterio de EcoSmart»**, sin folio ni clase.

## Cambios de evidencia

| # | Qué cambió | Dónde | Fuente |
|---|---|---|---|
| 1 | El video de los **dos** PPT se marca para repetirse hasta detener | `_pptxBucleVideos` | el experimento verificado en PowerPoint; la procedencia del árbol, arriba |
| 2 | «Imágenes guardadas» incrusta el **clip completo** y no su primer cuadro | `igImgPptExportar` | decisión del médico, 31/10/2026 |
| 3 | El aviso de privacidad dice que el clip entra completo y que la tapa sólo cubre el primer cuadro | `igImgPptPedir` | lo anterior |
| 4 | Los botones de respuesta del panel llegan a 44 px también con mouse | media query `pointer:fine` | medición de `_probe_aj3btn.mjs` |
| 5 | El estado del botón deja de depender sólo del color (marca ✓) | `_indCtrlHTML` | — |
| 6 | **Vuelve** la cláusula de la IT sistémica, al ⓘ de la TGA, rotulada «Criterio de EcoSmart» | `VINFO['tga-3d'].ojo` | ESC 2020, folio 619, IIa · C (el concepto) |
| 7 | La línea de la MCH del **PPT** deja de recomendar, de nombrar guías y de publicar clase | `mchConclusion().papel` + `CC_PPT` | principio del médico: el papel describe |
| 8 | **Bloque nuevo** en la Evidencia de muerte súbita de la MCH: las cuatro recomendaciones de la AHA/ACC 2024 con su clase, su nivel y su folio | `_indMCHSCD` | AHA/ACC 2024, hoja 29, folio e1267 |
| 9 | Los cinco factores mayores, enumerados en la Evidencia | `_indMCHSCD` | la misma |
| 10 | **Entrada nueva del registro de citas**: `ahaMch2024`, con su regla de folio | `IND_REFS` | — |
| 11 | El panel declara que la app rotula «2020» y la edición leída es la de 2024 | `_indMCHSCD`, notas | — |

**Lo que NO cambió**: ni un corte, ni un umbral, ni un rótulo de grado, ni una frase del informe,
del EN SUMA o del PDF. El `resumen` de `mchConclusion` —que es lo que lee la hoja del PDF— quedó
**idéntico a HEAD en seis escenarios**, medido.

## Notas de trabajo

### El archivo de referencia no se tocó
`~/Desktop/ceibo-experimento-ppt-bucle/experimento_bucle_video.pptx` se leyó descomprimiendo una
**copia** en un temporal. No se modificó, ni se movió, ni se borró; verificado por su tamaño
(65.683 bytes) y su fecha.

### La AHA/ACC 2020 sigue sin estar, y por eso se leyó la 2024
Censada la carpeta `11_Miocardiopatias`: no hay ninguna edición de 2020 de esa guía. La decisión
del médico del 31/10/2026 fue verificar contra la **2024**, que sí está, y es lo que se hizo.

### Lo que la app aplica y la guía NO publica
Nada: las cinco filas, la clase, el nivel y el criterio coinciden. La única diferencia es el año
de la etiqueta, que se reporta sin tocar.

---

# La tanda CONG-2A (2026-10-31 y 2026-11-01)

**ESTA TANDA NO ABRIÓ UN SOLO PDF, Y SE DECLARA.** No agregó ninguna cita, ningún folio, ninguna
tabla y ninguna clase: todo lo que necesitaba verificar ya estaba cargado por las tandas
AJUSTES-3 y TGA-2. Lo único que hizo con la evidencia fue **retirarla del papel** después de
comprobar, en Chrome y con denominador, que su contenido está en la pestaña Evidencia.

## La verificación que habilitó el commit 5a

El principio del médico exige que, antes de retirar algo del papel, su contenido esté en la
Evidencia con su fuente. Medido sobre la sección **«Miocardiopatía hipertrófica — prevención de
muerte súbita»** del panel, con la cardiopatía cargada:

| Qué se verificó | Medido |
|---|---|
| Líneas que publica la sección | **18** |
| Menciones de desfibrilador o ICD | **9** |
| Clases de recomendación | **13** |
| Folio **e1267** de la AHA/ACC 2024 (Ommen y cols., *Circulation* 2024;149:e1239-e1311, hoja 29) | **presente** |
| Folios **3561** y **3562** de la ESC 2023 (Tabla de recomendaciones 23) | **los dos presentes** |
| La etiqueta «AHA/ACC 2024» | **presente** |

Las dos fuentes las cargaron **AJUSTES-3** (la AHA/ACC 2024, leída en imagen, con su regla de
folio comprobada en el pie impreso de dos hojas) y **TGA-2** (la ESC 2023). Esta tanda las leyó
del panel, no del PDF, y lo declara.

## Cambios de evidencia

Esta tabla lista lo que **salió del papel**. Ninguna fila agrega, mueve o reinterpreta una fuente.

| # | Qué salió | De dónde | Dónde sigue estando |
|---|---|---|---|
| 1 | «AHA/ACC 2020» | informe (3 estilos), EN SUMA (3), hoja del PDF | Evidencia, con la edición **2024** y su folio |
| 2 | «HCM Risk-SCD» y «ESC» | las mismas siete superficies | Evidencia |
| 3 | «desfibrilador razonable (Clase IIa, AHA)» | cuerpo del informe y `resumen` | Evidencia, Clase IIa · Nivel B-NR |
| 4 | «desfibrilador a considerar (Clase IIa, ESC)» | cuerpo del informe y `resumen` | Evidencia |
| 5 | «desfibrilador puede considerarse (Clase IIb, ESC)» | cuerpo del informe y `resumen` | Evidencia |
| 6 | «la ESC 2023 lo sitúa en Clase IIb dentro de esta banda» | cuerpo del informe | Evidencia |
| 7 | «la AHA/ACC 2020 sitúa el desfibrilador en Clase IIb en ese escenario» | cuerpo del informe | Evidencia |
| 8 | «desfibrilador no indicado de rutina» y «no indicado por este criterio» | cuerpo del informe | Evidencia |
| 9 | «en ese escenario el desfibrilador está indicado en prevención secundaria» | cuerpo del informe | Evidencia |
| 10 | «no es factor de decisión de desfibrilador en adultos en la AHA/ACC 2020 ni en la ESC 2023» | cuerpo del informe | el globo ⓘ del campo, que lo conserva entero |
| 11 | «no incluido en el conteo AHA/ACC 2020» | cuerpo del informe | ídem |

**Lo que NO cambió**: ni un corte, ni un umbral, ni una clase, ni un nivel, ni un folio, ni una
tabla de la Evidencia, ni el porcentaje del score, ni el recuento de factores, ni los cinco
factores mayores, ni el umbral de 15 mm, ni los 30 mmHg de obstrucción.

**Y ningún número medido desapareció**, verificado número por número en cuatro escenas y tres
superficies: el único que sale es **«2020»**, que es el año de la guía. Los dos que entran son
dos **«5»**, del «riesgo a 5 años» con que se nombra el score.

## Notas de trabajo

### La matriz de «desmarcar»: el denominador es la mitad del hallazgo
La primera versión barrió los 105 selectores con opción vacía de las diecinueve secciones de
congénitas sobre un formulario **vacío**, y 88 de los 105 no movieron ninguna superficie al
ponerse. Un campo que no mueve nada al ponerse **no puede probar nada al vaciarse**. Con cada
sección **sembrada** —todos sus demás controles cargados— los que mueven pasan de 17 a **45**, y
de ésos **44 quedan limpios** y **uno** sobrevive.

### Por qué la morfología aórtica no se tocó, con el control negativo
El estado posterior a desmarcar el tipo de fusión es **indistinguible** del de un médico que
eligió «Bicúspide» en Válvulas: las dos escenas publican «Válvula aórtica bicúspide, sin
estenosis ni insuficiencia.» en el informe y «Válvula aórtica bicúspide.» en el EN SUMA, carácter
por carácter. Retirarla sería escribir automáticamente en un campo del estudio, que es lo que la
regla «un dato, dos puertas» prohíbe.

### Las dos anatomías que no dibujan una comunicación, y por qué no es maqueta
- **Switch auricular y la CIA**: en Mustard y en Senning el tabique auricular se resecó y la
  sangre va por los dos túneles que esa rama dibuja. Un anillo interauricular encima de un
  tabique que ya no está afirma una anatomía que nadie midió.
- **Rastelli y la CIV**: esa rama ya pone un anillo en el tabique interventricular, en
  `[0.0,-0.7,0.3]`, que es el túnel del ventrículo izquierdo a la aorta. Un segundo anillo a 0,2
  de distancia no se puede leer como otra cosa, y decidir que una «CIV residual» es distinta del
  túnel es reinterpretar.

### La comparación con la demo aprobada
Los **cinco** escenarios en que la demo dibuja comunicaciones —`dtga/none/sh0` a `sh4`— siguen
**idénticos elemento por elemento**, y para que lo fueran el ductus bajó al bloque común con su
condición de siempre: así las tres quedan en el orden `asd`, `vsd`, `pda`, que es el de la demo.
De los 30 escenarios, **17 iguales y 13 distintos**, y los 13 son exactamente los que esta tanda
autoriza. El control contra HEAD da **30 de 30**, que es lo que la TGA-2 declara.

⚠️ **Y ese control costó una corrida.** `_probe_t2a_demo.mjs` y `_probe_tga2demo.mjs` **no
aceptan `--file`** y cargan siempre el `index.html` vivo, así que correrlos «contra HEAD» mide el
árbol de trabajo las dos veces y devuelve el **mismo número** —17 y 13 en los dos—, que en un
volcado se lee como «el commit no cambió nada». `_probe_cong2a_demo.mjs` acepta `--file`.

### Los 150 px de los dibujos TEER son una medición, no una preferencia
El valor va dentro del SVG con `font-size="26"` sobre un `viewBox` de 320, así que se ve a
26 × ancho / 320: a 110 px quedaría en **8,9 px** y a 150 px en **12,2**. El tope de 12 px es el
que el barrido de celular de este repositorio usa para «texto chico». Medido sobre la caja real
del texto: **41×15 px** a 1440 y 60×21 a 390, contra 79×29 y 89×32 antes.

### Las tres etiquetas de los criterios TEER sí llegan al papel
Decisión expresa del médico: no se tocan. Medido con su denominador —el módulo integrado,
`amiloEnInforme()` devolviendo `teer` y `am-txt-teer` con 665 caracteres—: la **hoja del PDF**
trae «NO apto» dos veces, «Heart Team» una y «anatomía compleja» una, sobre 3.274 caracteres. El
informe en los tres estilos y el EN SUMA en los tres dan **cero**.

### La mención de «guía» que queda en el papel y no es de la miocardiopatía
Una en el informe y dos en el PDF, **idénticas antes y después**. Salen de la **aurícula
izquierda** —«El grado de dilatación auricular no se informa: la guía lo gradúa sólo por volumen
indexado, que requiere el volumen de AI y la superficie corporal»— y las dispara el diámetro
anteroposterior de la escena, no la miocardiopatía: verificado que no están en `txt`, ni en
`resumen`, ni en `papel` de `mchConclusion`. Declarada en `docs/PENDIENTES.md`.

---

## La tanda POP-A — la pantalla del posoperatorio (2026-11-01)

### Tabla «Cambios de evidencia» — VACÍA A PROPÓSITO

**Esta tanda no agregó, movió ni retiró una sola cita, un solo corte, un solo umbral, una sola
clase ni un solo folio.** Es una tanda de **pantalla y de datos**: reparto en columnas, un
selector, rótulos de esta pestaña, campos nuevos sin interpretación y dos espejos a dueños que ya
existían. El único contenido clínico que se tocó son dos **rótulos** de la misma pestaña —`PAPs` a
`PSAP`, `PAPd` a `PDAP`, `PAPm` a `PmAP` y el `(PVC)` al lado de `PAD`—, que son nombres de la
misma magnitud y no un criterio.

Verificado por A/B contra `47ff639`, en **109 escenas, 120.429 claves y 48.069 celdas de Excel**:
las únicas diferencias de papel están en **ocho** escenas, las ocho con datos nuevos, y las líneas
que ganan o cambian son descripciones —«Tipo de cirugía | Revascularización y valvular»,
«Válvulas operadas | aórtica — Prótesis mecánica», «Drenajes | pleural derecho y mediastino»,
«Relleno capilar | 4 s», «Diuresis | 20 ml/h», «Azul de metileno 1.5» y la línea del derrame
pericárdico—. **Ninguna nombra una clase, un nivel, un folio, una tabla ni una sociedad.**

### Lo que NO se escribió, y por qué

| qué | por qué no |
|---|---|
| la unidad del **azul de metileno** | el pedido lo prohíbe expresamente: «no inventes ninguna: la unidad se define cuando se lea la guía». El campo va sin unidad, la línea de la dilución lo dice, y el papel publica el número solo → **PA-a** |
| su **fórmula por peso** | ídem. `POP_DROGAS_PESO` lo excluye, así que no escribe su dosis sola |
| su **uso hemodinámico** | espera la guía **EACTS 2024**, que el médico guardó en la carpeta de Hemodinámica y que esta tanda no abrió → **PA-b** |
| un **corte de relleno capilar** | ninguna de las fuentes de este módulo publica uno aplicable al posoperatorio de cirugía cardíaca. Se describe el valor y nada más → **PA-c** |
| un **corte de diuresis** | ídem |
| un **vocabulario único de pleura y pulmón** | los dos dueños se contradicen en seis puntos, medidos opción por opción. Traducir uno al otro inventa un dato o lo pierde → **PA-e** |

### Notas de trabajo (regla R1)

**El selector viejo de tipo de cirugía no se pudo ampliar, y la medición es la que lo decide.**
`_pptSpan` lee `e.textContent`, y en un `<select>` eso es la lista entera de opciones: la celda
«Tipo de cirugía» de la diapositiva publica hoy las **ocho**, sea cual sea el valor del campo.
Medido en HEAD. Agregarle una novena opción cambiaba esa celda en **toda** escena integrada, o
sea el papel firmado de cualquier estudio. Está en **PA-d**.

**El dibujo del esquema se verificó nodo por nodo, no por píxeles.** Con la misma escena cargada
y la animación **parada** antes de fotografiar, en los cuatro anchos: 77 nodos antes y después, la
firma del SVG —cada nodo con su etiqueta y sus atributos ordenados— idéntica, `viewBox` idéntico,
`aria-label` idéntico, texto y conclusión idénticos. Las coordenadas son del espacio del
`viewBox`, así que no dependen del ancho del contenedor.

**Lo que las opciones de cada válvula ofrecen hoy en la pestaña Válvulas**, censado antes de
clonarlas (el pedido pide «SOLO las opciones que hoy existen en Válvulas para esa válvula»):

| válvula | campo dueño | opciones |
|---|---|---|
| aórtica | `va_morf` | Trivalva normal · Bicúspide · Calcificada · Reumática · Prótesis biológica (SAVR) · Prótesis mecánica (SAVR) · TAVI · Endocarditis · Carcinoide |
| mitral | `vm_morf` | Normal · Mixomatosa / Barlow · Calcificada · Reumática · Prolapso / EVMS · Prótesis biológica · Prótesis mecánica · Endocarditis · Isquémica (disfunción/rotura músculo papilar) |
| tricúspide | `vt_morf` | Normal · Mixomatosa · Reumática · Prótesis biológica · Prótesis mecánica · Carcinoide · Endocarditis · Funcional / dilatación VD |
| pulmonar | `vp_morf` | Normal · Displásica (congénita) · Reumática · Carcinoide · Prótesis biológica · Prótesis mecánica · No especificada |

No hay **plastia** ni **TEER** en ninguna de las cuatro, y **TAVI** sólo en la aórtica, donde ya
existía. El pedido dice «no agregues plastia, TEER ni TAVI: es otra tanda», y por eso las
opciones se **clonan** en vez de transcribirse: una lista copiada a mano se desincroniza el día
que Válvulas agregue una etiología.

**Los dos dueños de pleura y pulmón, censados opción por opción**, están en `PENDIENTES.md`
**PA-e** y en `docs/mapa/pa-pantalla-posoperatorio.md` § 6.

---

## La tanda POP-B — el dibujo del posoperatorio y los arreglos de POP-A (2026-11-01)

### Tabla «Cambios de evidencia» — VACÍA A PROPÓSITO

**Esta tanda no agregó, retiró ni movió una sola cita, un solo corte clínico, un solo umbral ni un
solo rótulo de grado.** Lo que hizo es pantalla y dibujo, más dos arreglos de texto que no afirman
nada clínico. Se declara para que la próxima tanda no busque un cambio que no existe.

Lo único que podría leerse como un corte es `POP_ESQ_FC_MIN` / `POP_ESQ_FC_MAX` (20 a 240 por
minuto), y **no lo es**: es una **banda de plausibilidad** —rechaza lo que no puede ser una
medición, igual que `POP_IC_PLAUSIBLE_MIN`— y no gradúa nada. Va **sin cita**, que es la regla de
la casa para una banda de lo medible. Su único efecto es que el símbolo de una válvula no lata a
siete minutos por ciclo ni a sesenta milisegundos.

Lo mismo vale para `POP_ESQ_PLEURA_H` (22 / 44 / 72 unidades del `viewBox`) y para
`POP_ESQ_PLEURA_BASE` (268): son **geometría ilustrativa**, como el tamaño de las cavidades. No
hay ninguna fuente que convierta «moderado» en milímetros de pulmón, y lo único que esos números
afirman es el **orden** —leve < moderado < severo—, que es el dato que el médico cargó. El rótulo
de abajo del dibujo ya lo dice con todas las letras desde la G2.

### Notas de trabajo — los censos de esta tanda, con su control positivo

**1 · Las opciones de prótesis de cada válvula**, leídas del `<select>` dueño en el navegador y no
de memoria:

| dueño | prótesis | control positivo: nativas que el filtro deja afuera |
|---|---|---|
| `va_morf` | Prótesis biológica (SAVR) · Prótesis mecánica (SAVR) | Trivalva normal, Bicúspide, Calcificada, Reumática, **TAVI**, Endocarditis, Carcinoide |
| `vm_morf` | Prótesis biológica · Prótesis mecánica | Normal, Mixomatosa / Barlow, Calcificada, Reumática, Prolapso / EVMS, Endocarditis, Isquémica |
| `vt_morf` | Prótesis biológica · Prótesis mecánica | Normal, Mixomatosa, Reumática, Carcinoide, Endocarditis, Funcional / dilatación VD |
| `vp_morf` | Prótesis biológica · Prótesis mecánica | Normal, Displásica (congénita), Reumática, Carcinoide, No especificada |

El control positivo importa: sin él, «el selector no ofrece nativas» pasaría también si el dueño
no tuviera ninguna. Está fijado como condición **(B4)** de TC-583.

**2 · El dibujo del posoperatorio NO entra al PDF.** Censado `PDF_DIAG_REG`: siete entradas
—`contr`, `lv3d`, `eteqx`, `tavi`, `vab`, `oai`, `cia`, `tga3d`— y ninguna es `pop`. → **POPB-e**.

**3 · El grosor del anillo del derrame pericárdico, medido grado por grado** con
`dptTamano().clave` confirmando cada escena: **8 px** con leve, **8** con moderado y **8** con
severo; **14** sólo con compromiso hemodinámico. La premisa del pedido —«su grosor ya sigue el
tamaño»— es **falsa**, reportada y no tocada → **POPB-d**.

**4 · Las tres superposiciones de texto del dibujo**, medidas con `getBBox` cruzando todos los
pares en la escena completa a 1440 px, en el árbol de POP-A:

| uno | otro | solape |
|---|---|---|
| «derrame pleural D moderado · I severo» | «AP 100/50» | 61 × 12 px |
| «Presión arterial» | «aumento diastólico (timing verificado)» | 35 × 17 px |
| «aumento diastólico (timing verificado)» | «PAM 78 mmHg · medida (Swan-Ganz)» | 25 × 17 px |

Las dos primeras las había visto el médico; la tercera no estaba reportada. Después de la tanda:
**cero** superposiciones y **cero** textos fuera del lienzo en las treinta escenas del arnés.

**5 · El bisect de «Integrar al informe»** —los ocho árboles, las dos escenas, con click real— está
en `PENDIENTES.md` → **POPB-a** y en el mensaje del commit `POP-B-1`.

**Lo que NO se escribió en pantalla**: ninguna frase clínica nueva. Los textos que esta tanda
agrega son tres —el aviso de reemplazo de morfología, la fila «Cirugía y drenajes» de las
características del esquema y el `title` del botón— y los tres describen lo que el médico cargó o
lo que la app va a hacer, sin nombrar una guía, una clase ni un folio.

---

## La tanda MARFAN-1 (2026-11-01)

**Fuente única de lo clínico, y la ÚNICA que esta tanda abrió:**
Loeys BL, Dietz HC, Braverman AC, Callewaert BL y cols. **«The revised Ghent nosology for the
Marfan syndrome»**. *J Med Genet* 2010;47:476-485. doi:10.1136/jmg.2009.072785.
Archivo: `~/Desktop/EcoSmart_Biblioteca_Fuentes/06_Aorta/The Revised Ghent nosology for the
Marfan syndrome.pdf`, 11 hojas.

**REGLA DE FOLIO: FOLIO = HOJA + 474**, comprobada **en el pie impreso** de cuatro hojas —la 3
publica «477» abajo a la derecha, la 4 «478» abajo a la izquierda, la 5 «479» y la 6 «480»—.
Leídas **en imagen a 200 ppp**: hojas 3, 4, 5, 6, 7 y 8.

### Box 1 — criterios revisados de Ghent (hoja 3, folio 477), transcripto

```
In the absence of family history:
(1) Ao (Z >=2) AND EL = MFS*
(2) Ao (Z >=2) AND FBN1 = MFS
(3) Ao (Z >=2) AND Syst (>=7pts) = MFS*
(4) EL AND FBN1 with known Ao = MFS

In the presence of family history:
(5) EL AND FH of MFS (as defined above) = MFS
(6) Syst (>=7 pts) AND FH of MFS (as defined above) = MFS*
(7) Ao (Z>=2 above 20 years old, >=3 below 20 years) + FH of MFS (as defined above) = MFS*

* Caveat: without discriminating features of SGS, LDS or vEDS (as defined in table 1) AND after
TGFBR1/2, collagen biochemistry, COL3A1 testing if indicated.
```

⚠️ **EL ASTERISCO ESTÁ EN 1, 3, 6 Y 7 — NO en 2, 4 ni 5**, verificado glifo por glifo.

Definiciones del mismo Box: **Ao** = diámetro aórtico en los senos de Valsalva por encima del
Z-score indicado **o disección de la raíz aórtica**; **FBN1 with known Ao** = mutación de FBN1
identificada en un individuo con aneurisma aórtico; **FBN1 not known with Ao** = la que no se
asoció previamente a aneurisma o disección de la raíz.

### Box 2 — puntaje de los rasgos sistémicos (hoja 4, folio 478), transcripto

```
Wrist AND thumb sign - 3 (wrist OR thumb sign - 1)
Pectus carinatum deformity - 2 (pectus excavatum or chest asymmetry - 1)
Hindfoot deformity - 2 (plain pes planus - 1)
Pneumothorax - 2
Dural ectasia - 2
Protrusio acetabuli - 2
Reduced US/LS AND increased arm/height AND no severe scoliosis - 1
Scoliosis or thoracolumbar kyphosis - 1
Reduced elbow extension - 1
Facial features (3/5) - 1 (dolichocephaly, enophthalmos, downslanting palpebral fissures,
                           malar hypoplasia, retrognathia)
Skin striae - 1
Myopia > 3 diopters - 1
Mitral valve prolapse (all types) - 1
Maximum total: 20 points; score >=7 indicates systemic involvement
```

**La suma de los trece da 20 exactos.** **La ectopia lentis NO está en este Box.**

### Lo que se confirmó y lo que NO coincidió con la orden

| lo que la orden decía | lo que la hoja dice | veredicto |
|---|---|---|
| Box 2, máximo 20, corte 7 | idéntico | **confirmado** |
| la ectopia lentis sale del score | no está en el Box 2 | **confirmado** |
| «que requiere cirugía» y «moderado» eliminados | folio 480 lo dice expresamente | **confirmado** |
| asteriscos en 1, 3, 6 y 7 | idéntico | **confirmado** |
| miopía: el Box 2 dice >3 y el folio 480 una vez ≥3 | **el folio 480 lo dice de las DOS formas** | **confirmado y ampliado** |
| neumotórax espontáneo | el Box 2 no lo califica; el folio 480 sí | **confirmado** |
| historia familiar = familiar diagnosticado por separado | folio 479, idéntico | **confirmado** |
| las catorce definiciones del punto 5a | idénticas, una por una | **confirmado** |
| «el artículo empieza en la hoja 2 = folio 476» | correcto, y la regla folio = hoja + 474 también | **confirmado** |
| el último caso de la suite es TC-580 | **es TC-585**; 585 numéricos + 15 TC-GR = 600 | **FALSO, medido** |

### Los epónimos

El artículo **describe los dos signos de la mano sin nombrarlos**: no dice Walker-Murdoch ni
Steinberg. El **único** epónimo que la fuente trae es la **línea de Köhler**, en la protrusión
acetabular (folio 480), y por eso ése sí se usa.

### Frases que el artículo publica y que esta tanda NO escribió en pantalla

- Las categorías **MASS**, **síndrome de prolapso mitral**, **trastorno no específico del tejido
  conectivo**, **Marfan potencial** y **síndrome de ectopia lentis**: fuera del alcance por orden
  expresa. La nota de los menores de 20 años sin historia familiar (folio 479) entra en el globo
  de las reglas **sólo como texto informativo, sin lógica**, que es lo que la orden pide.
- La segunda mitad del caveat —el estudio de TGFBR1/2, la bioquímica del colágeno y COL3A1— se
  **dice en el globo** y no tiene campo: la lista autorizada cubre sólo la primera mitad.

### Cambios de evidencia

| qué | antes | ahora | folio |
|---|---|---|---|
| ectopia lentis en el puntaje | 3 puntos | fuera del puntaje, criterio aparte | 478 |
| máximo del puntaje | 20 declarado, 19 real | 20 declarado y 20 real | 478 |
| rasgos del puntaje | once | **trece** | 478 |
| deformidad del retropié | no existía | 2 puntos, distinta del pie plano simple | 478 y 480 |
| pectus | «que requiere cirugía» / «moderado» | carinatum 2 · excavatum o asimetría 1 | 478 y 480 |
| signos de la mano | con epónimos | descritos, sin epónimos | 478 y 480 |
| reglas diagnósticas | cinco vías inventadas | **las siete del Box 1** | 477 |
| asterisco de exclusión | no existía | en 1, 3, 6 y 7 | 477 |
| regla con historia familiar | «basta un criterio mayor», con FBN1 | las tres del Box 1, sin FBN1 | 477 |
| umbral del Z por edad | «Z≥3 sin historia familiar» | Z≥2 desde los 20, Z≥3 por debajo, **con** historia familiar | 477 y 479 |
| las dos variantes de FBN1 | una sola casilla | dos campos independientes | 477 y 479 |
| «Ao» | sólo el Z | el Z **o la disección** | 477 |
| veintiún globos con la definición del rasgo | no existían | con su folio y diciendo lo no definido | 478, 479 y 480 |

### Lo que NO se citó porque no se pudo verificar

Nada: las catorce definiciones, los dos Box, el Box 3 y las dos notas se leyeron en imagen sobre
la hoja. **Ninguna frase del artículo se copia**: todo el texto de pantalla está parafraseado en
español, que es la regla de la orden.

---

# La tanda MARFAN-2 (2026-11-02)

**Esta tanda NO agregó una sola cita a la pantalla, y no movió un corte, un umbral ni una frase
clínica.** Lo que hizo con las citas es **moverlas de lugar**: la lista de factores de riesgo
pasó de debajo del campo al globo de la sección, y la cita del artículo pasó del pie de la
tarjeta a los globos. El texto es el mismo, palabra por palabra.

## Lo que se leyó en imagen

**Loeys BL, Dietz HC, Braverman AC y cols., «The revised Ghent nosology for the Marfan
syndrome», J Med Genet 2010;47:476-485**, en `~/Desktop/EcoSmart_Biblioteca_Fuentes/06_Aorta/`.
**FOLIO = HOJA + 474**, comprobado otra vez en el pie impreso de la **hoja 9** («J Med Genet
2010;47:476−485 … 483»).

### La bibliografía — hojas 9 y 10, folios 483 y 484 (punto 4e)

Leídas en imagen a 200 ppp, con recorte de la columna izquierda de la hoja 10.

> **13.** Roman MJ, Devereux RB, Kramer-Fox R, O'Loughlin J. Two-dimensional echocardiographic
> aortic root dimensions in normal children and adults. *Am J Cardiol* 1989;**64**:507−12.

> **14.** Lin FY, Devereux RB, Roman MJ, Meng J, Jow VM, Jacobs A, Weinsaft JW, Shaw LJ, Berman
> DS, Gilmore A, Callister TQ, Min JK. Assessment of the thoracic aorta by multidetector computed
> tomography: age- and sex-specific reference values in adults without evident cardiovascular
> disease. *J Cardiovasc Comput Tomogr* 2008;**2**:298−308.

**Dónde las cita el artículo** (hoja 5, folio 479, apartado «Cardiovascular criteria»):

- la **13**, para las ecuaciones del Z con el diámetro medido de **borde de ataque a borde de
  ataque en diástole**, en **todos** los grupos de edad;
- la **14**, para la **tomografía y la resonancia** con imágenes de doble oblicuidad y el uso de
  los mismos nomogramas.

El mismo folio aclara que para las medidas de **pared interna a pared interna en sístole** en
personas de **25 años o menos** remite a una calculadora en línea de marfan.org, y que **el método
empleado tiene que coincidir con el de los datos normativos o el Z no vale**.

## El censo del artículo de Devereux 2012 — NO ESTÁ

La orden condiciona el cálculo automático del Z a que **Devereux RB y cols., Am J Cardiol
2012;110:1189-94** esté en `06_Aorta`. Censado **por contenido**, no por nombre de archivo:

| qué se buscó | en cuántos de los 245 PDF |
|---|---|
| «Normal limits in relation to age» (título del artículo) | 5, **las cinco son guías** de 29 a 199 hojas |
| «am j cardiol 2012;110:1189» | 2, y las dos lo **citan** en su bibliografía |
| **control positivo** — «revised Ghent nosology» | **6**, el artículo entre ellos |

`06_Aorta` tiene **cuatro** PDF: ESC 2024 aorta (163 hojas), Isselbacher 2022 ACC-AHA (149),
Mazzolai 2024 (199) y el Ghent nosology (11). Los **68** PDF de catorce hojas o menos de toda la
biblioteca —los candidatos a artículo de revista— se listaron uno por uno y ninguno es él.
**Roman 1989 tampoco está.**

**Consecuencia:** el cálculo automático se **paró** (regla R6: no se escribe una ecuación que no
se haya leído en la hoja). Queda el campo manual. → `docs/PENDIENTES.md` **MF2-a**.

## Cambios de evidencia

| qué | antes | después | dónde vive ahora |
|---|---|---|---|
| lista de factores de riesgo, con su guía, tabla y folio | debajo del campo «Factores de riesgo» | **igual, palabra por palabra** | globo `mf-conducta` |
| cita del artículo (Box 2 folio 478, Box 1 folio 477) | pie de la tarjeta | **igual** | globos `mfs-puntaje` y `mfs-reglas` |
| «(Box 1)» como rótulo de la banda de reglas | en el cuerpo de la tarjeta | **retirado del cuerpo** | globo `mfs-reglas` |
| las diecinueve definiciones de los rasgos, con su folio | un globo por rasgo | **igual, leídas de `VINFO`** | globos `mfs-puntaje` y `mfs-aparte`, por zona |
| apertura del globo de la sección | «El veredicto de la izquierda sale de…» | **descriptiva**: lo que la guía fija y lo que la app hace | globo `mf-conducta` |
| el método de medición del Z (folio 479) | no estaba | **nuevo texto parafraseado** | globo `mfs-aparte` |
| «Z calculado: no disponible (falta la fuente del método)» | no existía | **declarado** | globo `mfs-aparte` |
| enunciado completo de las siete reglas | en la tarjeta | la tarjeta da el **breve**; el completo | globo `mfs-reglas` |

## Lo que NO se citó porque no se pudo verificar

La **ecuación del Z**. No hay ninguna en la aplicación y no se escribió ninguna: el artículo que
la orden nombra no está en la biblioteca, y el que el Loeys cita para el método que la orden
espera —su referencia 13, Roman 1989— tampoco.

---

## La tanda POP-C (2026-11-02)

Dos fuentes nuevas, las dos **leídas en imagen**, y un censo que dio vuelta una premisa.

### 1 · Devereux 2012 — el modelo del Z de la raíz aórtica

**Devereux RB, de Simone G, Arnett DK, Best LG, Boerwinkle E, Howard BV, Kitzman D, Lee ET,
Mosley TH Jr, Weder A, Roman MJ. «Normal Limits in Relation to Age, Body Size and Gender of
Two-Dimensional Echocardiographic Aortic Root Dimensions in Persons ≥15 Years of Age».
Am J Cardiol 2012;110(8):1189-94.**

Archivo: `06_Aorta/ Devereux RB, de Simone G, … 110(8)-1189-94..pdf` — **el nombre empieza con un
espacio**. Lo guardó el médico el **2026-11-01**; MARFAN-2 lo había censado por contenido sobre
los 245 PDF de las 28 carpetas y **no estaba**, y por eso aquella tanda paró el cálculo (MF2-a).

⚠️ **EL FOLIO DE REVISTA NO ES DERIVABLE Y SE DECLARA.** El PDF es el **manuscrito de autor de
NIH-PA**, de **catorce hojas**, cuyo pie impreso dice «Devereux et al. Page N» — la numeración
del manuscrito, no la de la revista, que son seis páginas (1189-94). No hay regla de offset que
comprobar, así que se cita **por hoja con su pie impreso**.

| qué | hoja | transcripto en imagen, glifo por glifo |
|---|---|---|
| población | 1 | «Among 1,207 apparently normal individuals ≥15 years old (54% female)» |
| técnica | 3 | «Aortic root diameter was measured … at **end-diastole by the leading-edge convention** in the parasternal or occasionally apical long-axis view that showed the maximum diameter parallel to the aortic annular plane» |
| superficie corporal | 2 | «body surface area (BSA) was calculated by the **Dubois and Dubois** method: BSA (m²) = 0.007184 × H^0.725 × W^0.425 with H height in cm, W weight in kg» |
| ecuación (abstract) | 1 | «for BSA: 2.423+(age [yrs]*0.009) + (bsa [m²]*0.461) -(sex [1=M, 2=F]*.267) SEE = 0.261 cm» |
| ecuación (abstract, altura) | 2 | «for height: 1.519+(age [yrs]*0.010) + (ht [cm]*.010)-(sex [1=M, 2=F]*.247) SEE = 0.215 cm» |
| desvío | 4 | «The standard errors of the estimate, **upon which calculation of z-scores is based**, were 0.261 and 0.215 cm» |
| bandas | 4 | «mild, moderate and severe aortic dilatation can be recognized by positive z-score values from these models of **1.97–3.0, 3.01–4.0 and >4.0**» |

**Tabla 1, hoja 13** («Page 13»), leída en imagen rotada:

| Modelo con superficie corporal | B | SE | β | T | p |
|---|---|---|---|---|---|
| Intercept | 2.423 | 0.261 | | | |
| Age (decade) | 0.090 | 0.0044 | 0.387 | 20.3 | <0.0001 |
| Body Surface Area (m²) | 0.461 | 0.036 | 0.467 | 21.7 | <0.0001 |
| Gender: Male | −0.267 | 0.025 | −0.219 | −10.4 | <0.0001 |
| Gender: Female | −0.534 | | | | |

| Modelo con altura | B | SE |
|---|---|---|
| Intercept | 1.519 | 0.215 |
| Age (decade) | 0.10 | 0.004 |
| Height (cm) | 0.010 | 0.001 |
| Gender: Male | −0.247 | 0.017 |
| Gender: Female | −0.494 | |

**Nota:** 0.090 por **década** = 0.0090 por año, idéntico al 0.009 del abstract. Las dos formas
coinciden. **Se implementa el modelo con superficie corporal** y no el de altura: dos Z del mismo
paciente en la misma pantalla se leen como un error.

**Las tres cuentas a mano, hechas fuera de la página y verificadas contra la app con diferencia
menor que 1e-9:**

| caso | BSA DuBois | predicho (cm) | Z |
|---|---|---|---|
| hombre 40 años, 70 kg, 170 cm, 38 mm | 1.8097 | 3.3503 | **+1.7231** |
| mujer 55 años, 62 kg, 160 cm, 36 mm | 1.6448 | 3.1423 | **+1.7538** |
| borde, 15 años, 55 kg, 165 cm, 30 mm | 1.5984 | 3.0279 | **−0.1068** |
| 14 años | — | — | **no se calcula** |

### 2 · Consenso de Shock Cardiogénico, SAC 2024 — la hemodinámica del posoperatorio

**Rev Argent Cardiol 2024;92 Supl. 3**, sección **6.14 «Síndrome de bajo gasto posoperatorio»**.

⚠️ **ARCHIVADO EN LA CARPETA EQUIVOCADA:** `19_Pulmon_POCUS/COMPLETO-B-52.pdf`. **No se movió ni
se renombró**, que es lo que la orden pide. POP-V2 ya lo había documentado.
**Regla de folio: folio = hoja − 8**, comprobada en el encabezado impreso de las hojas 91, 92 y 93.

| qué | hoja / folio | transcripto en imagen |
|---|---|---|
| los cinco criterios | 91 / 83 | «hipotensión arterial (PAS < 90 mm Hg) … oligoanuria (diuresis < de 0,5 mL/kg/hora) … ácido láctico elevado (> de2 mm/L), SvO₂ (saturación venosa mixta) < 65% …» |
| el índice cardíaco | 91 / 83 | «El patrón hemodinámico clásico del SBVM de origen cardíaco se objetiva por un **índice cardíaco (IC) < 2,2 L/min/m²** acompañado de presiones de fin diástole elevadas» |
| las presiones de llenado | 92 / 84 | «La utilización de las variables hemodinámicas **estáticas** (PVC, W) como únicos elementos para predecir el grado óptimo de precarga es **poco útil**; se prefieren las variables **dinámicas** (VPP, VVS)» |
| el ETE | 93 / 85 | «Se recomienda la utilización del ETE en todo paciente con sospecha de taponamiento cardíaco posoperatorio» — **Clase I · Nivel B** |

**El «de2» sin espacio es del original**, verificado en imagen. **El operador del índice cardíaco
es ESTRICTO.** Los cinco criterios coinciden uno por uno con lo que la orden anticipaba: **no hubo
que parar ningún ítem**.

### 3 · El censo que dio vuelta una premisa: el corte de 21 mm del pericardio

La orden pide alinear a 20 mm «sólo si el 21 es el corte de gravedad del derrame». **No lo es, y
no hay nada que alinear:**

| dónde | valor hoy | fuente |
|---|---|---|
| `DPT_VCI_PLETORA_MM` (plétora de la cava) | **20** | ESC 2025 de pericarditis, Tabla 17, folio 62 |
| `DPT_TAM` (tamaño del derrame) | severo **>20**, moderado 10-20, leve <10 | ya alineado |
| el `vciD > 21` de la probabilidad de HTP | 21 | **ESC/ERS 2022**, Tabla 10, folio 28 — otra guía, otro módulo |

El único 21 mm de la aplicación es el de la categoría C del HTP, y el código **ya declara** esa
divergencia como deliberada. **Parado y reportado.**

### Cambios de evidencia

| qué | antes | ahora | fuente |
|---|---|---|---|
| el Z de la raíz | sólo manual | manual **o** estimado, con el manual mandando | Devereux 2012, Tabla 1, hoja 13 |
| el globo de los criterios aparte | «Z calculado: no disponible (falta la fuente del método)» | explica el método, su límite de edad y su salvedad de técnica | ídem |
| el corte de bajo gasto del posoperatorio | «2,2 o menos» | **«por debajo de 2,2»** | SAC 2024, hoja 91, folio 83 |
| la precarga | banda de 12 a 18, con veredicto | el valor con su salvedad, sin graduar | SAC 2024, hoja 92, folio 84 |
| el globo de señales | sin el consenso | nombra la sección 6.14 con sus folios | ídem |
| el ETE ante sospecha de taponamiento | no se decía | en el globo, parafraseado y sin imperativos | SAC 2024, hoja 93, folio 85 |
| la línea de Marfan | enumeraba las ausencias | sólo lo positivo | decisión del médico, sin fuente nueva |
| los cortes del VD del posoperatorio | sin rótulo | «cortes de la cápsula de TEP» | ya eran de la AHA/ACC 2026 |

⚠️ **NINGÚN CORTE CLÍNICO SE INVENTÓ.** Los tamaños del dibujo —las cavidades, el anillo del
derrame, el tamaño de los chorros— son **geometría ilustrativa** y lo único que afirman es el
**orden**: no hay fuente que convierta «dilatación moderada» en un factor de escala. Van sin cita,
igual que el nivel de líquido pleural desde POP-B.

## La tanda TGA-3 (2026-11-01)

**Esta tanda NO abrió un solo PDF de guía, y se declara.** No hacía falta: su contenido clínico
—el recorrido de la sangre en cada escenario— ya está en la aplicación, verificado por las tandas
TGA y TGA-2, y lo que esta tanda hace es **retirar** citas del papel, no agregarlas.

### La tabla «Cambios de evidencia» — vacía a propósito

**Ni un corte, ni un umbral, ni una clase, ni un nivel, ni una tabla, ni un folio se movió.**
No se agregó ninguna cita a ninguna superficie. Lo único que cambia de lugar es **lo que el papel
dice**, y siempre en la dirección de decir menos.

### El respaldo de los seis recorridos del esquema: `TGA3D_CIRC`, de la app

La demo de concepto trae, en prosa, el recorrido de cada escenario. **Esas frases las redactó
quien armó la demo y NO estaban en la aplicación**, así que la orden prohíbe usarlas como
respaldo. El respaldo es **`TGA3D_CIRC`**, la constante que la propia app ya publica en el párrafo
de la circulación del diagrama 3D. Transcrita textual, tal como está en el código:

| clave | `TGA3D_CIRC` |
|---|---|
| `norm` | «AD → VD → arteria pulmonar → pulmones → AI → VI → aorta → cuerpo» |
| `dtga` | «AD → VD → AORTA → cuerpo · AI → VI → ARTERIA PULMONAR → pulmones → AI (dos circuitos en paralelo)» |
| `ltga` | «AD → VI morfologico → arteria pulmonar → pulmones · AI → VD morfologico → aorta» |
| `mus` | «cavas → tunel → valvula mitral → VI → arteria pulmonar · venas pulmonares → valvula tricuspide → VD → aorta» |
| `jat` | «AD → VD → arteria pulmonar (neopulmonar) · AI → VI → aorta (neoaorta)» |
| `ras` | «AI → VI → tunel por la CIV → aorta · AD → VD → conducto → arteria pulmonar» |

**Los seis recorridos dibujados coinciden con esa tabla**, comparados uno por uno; la comparación
está en `docs/mapa/tga3-esquema-circulacion.md` § 3 y la mide `scripts/_probe_tga3circ.mjs`, que
lee la secuencia **del dibujo** y no de una constante escrita a mano. Por eso ningún escenario
quedó parado. El mecanismo de parada (`_tgaEsqBase` más la nota «Esquema pendiente de revisión
para esta cirugía») **existe y tiene cobertura** —la mutación M13 lo ejercita—, así que está listo
para el día que haga falta.

### Lo que salió del papel, y dónde sigue estando

Censo de once marcadores por las once superficies de papel de cada escena: **381 apariciones
antes, 0 después.**

| lo que salió | de dónde | dónde sigue estando |
|---|---|---|
| «seguimiento anual» | informe (3 estilos), PDF (6 plantillas), PPT | la **pantalla**, y `TGA_CONDUCTAS` en el Laboratorio |
| «cirugía sobre la válvula a considerar (ESC 2020)» | ídem | la **pantalla**, y la **Evidencia**: tablas `aur` (IIa · C) y `cc` (I, IIa y IIb · C) de `TGA_IND_RECS`, con hoja y folio |
| «optimización del tratamiento médico de IC y evaluación de resincronización» | ídem | la **pantalla**. ⚠️ **La Evidencia NO la respalda por disfunción**: su tabla `cc` publica la estimulación biventricular por **bloqueo** o por requerimiento de estimulación. → `T3-f` |
| «intervención a considerar» por gradiente subaórtico > 50 mmHg | ídem | la **pantalla**. ⚠️ **Sin equivalente en la Evidencia.** → `T3-f` |
| «seguimiento estrecho» | ídem | la **pantalla** |
| «completar la evaluación» · «vigilancia de la progresión» | ídem | la **pantalla** |
| «No consta la situación clínica, de la que dependen las indicaciones» | ídem | la **pantalla**, y la fila «Síntomas» de la Evidencia lo dice con sus palabras |

⚠️ **LA CONDICIÓN DE LA ORDEN SE CUMPLE POR LA PANTALLA, Y ESO ES DELIBERADO.** El commit 1b pide
que el contenido de la conclusión **no cambie** y el commit 2 acepta que el contenido retirado viva
«en la pantalla, el ⓘ, Referencias o la Evidencia». Verificado en Chrome: la cápsula publica la
conclusión entera —261 caracteres, con «seguimiento anual»— mientras el papel publica 214 sin ella.

### Los tres colores del esquema no son nuevos

`#2f6fd0` (sangre poco oxigenada), `#d8433b` (oxigenada) y `#e08a1e` (suturas y comunicaciones)
son **exactamente** los que la leyenda del recuadro del 3D ya publica y los que la geometría del
3D usa. Nacen como variables propias —`--tga-esq-azul`, `--tga-esq-rojo`, `--tga-esq-naranja`—
porque la app no tiene ninguna equivalente, con el mismo valor en los dos temas; lo que cambia por
tema son las superficies y el texto, que salen de `--bg`, `--bg3`, `--border`, `--text` y
`--text2`.

### El censo de la dirección del shunt

Censado el documento entero: la aplicación guarda la dirección de la **comunicación
interauricular** (`ete_cia_dir`: izquierda→derecha, derecha→izquierda, bidireccional) y del
**ductus** (`dap_dir`, los mismos tres valores). **Para la comunicación interventricular no existe
ningún campo de dirección.** Por eso la CIA y el ductus llevan punta de flecha y la CIV no, que es
exactamente lo que la orden pide. Medido: 6 puntas sin dirección, 7 con la de la CIA, 8 con la del
ductus; y el control negativo `!!document.getElementById('ete_civ_dir') === false`.

---

# La tanda VAL-PPT (2026-11-02) — las opciones de plastia, TEER y TAVI, y el PPT

## Las cuatro fuentes, leídas EN IMAGEN, con su regla de folio comprobada en el pie impreso

| documento | regla de folio | comprobada en |
|---|---|---|
| ASE 2019 de intervenciones percutáneas — Zoghbi WA y cols., *J Am Soc Echocardiogr* 2019;32:431-75 | folio = hoja + 430 | pies «Zoghbi et al 449» (h19), «451» (h21), «458» (h28), «460» (h30) |
| ETE para decisiones quirúrgicas — Nicoara A y cols., *J Am Soc Echocardiogr* 2020;33:692-734 | folio = hoja + 691 | pie «702 Nicoara et al» (h11) |
| ASE 2024 de prótesis — Zoghbi WA y cols., *J Am Soc Echocardiogr* 2024;37:2-63 | folio = hoja + 1 | pie «20 Zoghbi et al» (h19) |
| ESC/EACTS 2025 de valvulopatías — `ehaf194` | folio = hoja + 4634 | la regla que CLAUDE.md ya trae; hoja 53 → folio 4687 |
| AHA/ACC 2024 de miocardiopatía hipertrófica — Ommen SR y cols., *Circulation* 2024;149:e1239-e1311 | folio = hoja + 1238 | pie «June 4, 2024 e1267» (h29) |

## Lo transcrito

### Nicoara 2020, hoja 11 = folio 702 — la estenosis mitral iatrogénica
> «Evaluation for iatrogenic MS after MV repair should include measurement of pressure gradients
> and direct measurement or calculation of the MV area. The criteria for MS include a mean
> gradient more than 6 mm Hg and a MV area less than 1.8 cm².»

La misma hoja agrega tres salvedades que el globo recoge: que la fibrilación auricular, la
taquicardia y el gasto cardíaco alto o bajo mueven el gradiente; que **hay controversia** sobre
si el tiempo de hemipresión sirve para calcular el área de una válvula reparada; y que en una
sutura borde a borde (Alfieri) el gradiente puede medirse por cualquiera de los dos orificios.

⚠️ **Esos dos cortes NO se aplican en la app**: son de la evaluación **en el quirófano**, al
salir de circulación extracorpórea. La orden lo pide y el contexto lo justifica.

### ASE 2019, hoja 30 = folio 460 — los tres grados
> «For these reasons and because of the errors involved in quantitation, a three-grade system is
> proposed (mild, moderate, and severe).»

### ASE 2019, Table 5, hoja 20 = folio 450 — el PISA tras el borde a borde
Fila «EROA by PISA»:
> «Not recommended after edge-to-edge repair because assumption of hemispheric proximal flow
> convergence is violated by the device.»
> «PISA often underestimates MR severity in the presence of multiple jets or markedly eccentric
> jets.»

Confirmado además por otros dos caminos independientes: hoja 21 = folio 451 («the requirement
for angle correction and the frequent presence of 2 or more jets makes PISA less reliable and
therefore, it is not recommended for flow quantitation») y hoja 28 = folio 458 («PISA is
unsuitable for MR quantification…»).

### ASE 2019, hojas 22 y 29 = folios 452 y 459 — el gradiente de 5 mmHg
> «a post-procedure mean gradient of ≥5 mm Hg is predictive of elevated mean gradient at
> discharge.»
> «After edge-to-edge repair, a mean mitral valve gradient of <5 mm Hg at a normal heart rate is
> considered acceptable.»

**Es un predictor, no un corte de estenosis**, y la fuente no publica ninguno.

### ESC/EACTS 2025, hoja 53 = folio 4687 — el T-TEER
**Recommendation Table 9**, última fila:
> «Transcatheter TV treatment should be considered to improve quality of life and RV remodelling
> in high-risk patients with symptomatic severe TR despite optimal medical therapy in the absence
> of severe RV dysfunction or pre-capillary PH.» — **Clase IIa · Nivel A**

**No publica cortes de graduación propios.** La clase y el nivel **no** van al globo: el globo
dice qué define y qué no, sin conducta (regla fija del médico).

### ASE 2024, Table 6, hoja 19 = folio 20 — el estudio de base de la TAVI
> «Increase in mean transvalvular gradient ≥10 mm Hg resulting in a mean gradient ≥20 mm Hg with
> concomitant decrease in EOA ≥0.3 cm² or ≥25% and/or decrease in DVI ≥0.1 or ≥20% compared with
> the baseline (1-3 months) postprocedural assessment»

### ASE 2019, Table 4, folio 440 — la fuga paraprotésica
«Evaluation of severity of prosthetic aortic regurgitation after TAVR», tabla propia.

### AHA/ACC 2024, hoja 29 = folio e1267 — los cinco factores mayores
**Recomendación 3, COR 2a · LOE B-NR**: «For adult patients with HCM with ≥1 major risk factors
for SCD, it is reasonable to offer an ICD. These major risk factors include:»
a) muerte súbita atribuible a la MCH en uno o más familiares de primer grado o cercanos de 50
años o menos; b) hipertrofia masiva de 30 mm o más en cualquier segmento del VI; c) uno o más
episodios recientes de síncope de sospecha arrítmica; d) aneurisma apical del VI con cicatriz
transmural o realce tardío; e) disfunción sistólica del VI con fracción de eyección por debajo
del 50 %.
**Recomendación 6, COR 2b · B-NR**: realce tardío extenso por resonancia **o** taquicardia
ventricular no sostenida.

**Los cinco coinciden uno por uno con `mchAHA`**, y los dos árbitros también. Por eso el rótulo
pasó de 2020 a 2024; el score no se movió.

## Premisas de la orden que NO se confirmaron

| lo que la orden anticipaba | lo que se leyó |
|---|---|
| «TAVI: … esperado ASE 2024, **tabla 5**» | el «baseline (1-3 months)» está en la **Table 6** (folio 20). La Table 5 es «Doppler parameters of prosthetic valves in the aortic valve position» |
| «TEER mitral: … el seguimiento es anual (esto va a la Evidencia)» | **NO ENCONTRADO**. El único «annually» del documento está en la hoja 36 (folio 466) y es de la **válvula pulmonar transcatéter**. Parado y no escrito en ninguna parte |
| «el Resumen de la VAB no muestra VAB cuando la morfología viene de Válvulas» | **no se reproduce**: sí lo muestra, en seis escenarios con su control negativo → VP-b |

## Censo por contenido de la biblioteca

246 PDF censados, con **control positivo** (la misma búsqueda encuentra «three-grade system» en
dos hojas y «Not recommended after edge-to-edge» en una). Los cortes de 6 mmHg y 1,8 cm²
aparecen en **dos** archivos, que son el mismo documento de Nicoara 2020 duplicado.

## Cambios de evidencia

| dónde | antes | ahora |
|---|---|---|
| globo `vm-morf-tipos` | no existía | la plastia y el TEER mitral, con sus folios 702 y 450-460 |
| globo `vt-morf-tipos` | no existía | la plastia y el T-TEER, con el folio 4687 |
| globo `va-morf-tipos` | no existía | la TAVI, con los folios 20 y 440 |
| rótulo de MCH | «AHA/ACC 2020 · factores mayores» | «AHA/ACC 2024 · factores mayores» |
| título de la tarjeta de criterios de MCH | «… AHA/ACC 2020 y ESC 2023» | «… AHA/ACC 2024 y ESC 2023» |
| Referencias, la fila del esquema americano | «AHA/ACC 2020» | «AHA/ACC 2024» |
| hoja del PDF del TEER | «18mm <20mm — NO apto», «NO apto para TEER», «Evaluar cirugía o Heart Team» | «18mm <20mm», «5 criterio(s) no cumplido(s).», «Faltan 2 criterio(s) por ingresar: …» |

**Ninguna cita nueva entra al papel.** Las tres nuevas viven en los globos.

---

## La tanda CORR-EVID (2026-11-02) — la ACC/AHA 2025 de congénitas entra en la Evidencia

**Es la primera vez que esta guía se lee y se cita en la aplicación.**

### El documento, y cuál de las dos copias se usó

**2025 ACC/AHA/HRS/ISACHD/SCAI Guideline for the Management of Adults With Congenital Heart
Disease: A Report of the American College of Cardiology/American Heart Association Joint Committee
on Clinical Practice Guidelines.** Gurvitz M (Chair), Krieger EV, Fuller S y cols.
*Circulation* 2026;153:e115–e251. DOI: 10.1161/CIR.0000000000001402. 137 hojas.

⚠️ **Hay DOS copias de contenido idéntico en `08_Cardiopatias_congenitas` y se usó la primera**,
`gurvitz-et-al-2025-…-congenital-heart-disease-a.pdf` (8.088.723 bytes, 17 de octubre). La otra,
`…-a-2.pdf` (8.088.531 bytes, 24 de octubre), sólo difiere en el sello de descarga.

⚠️ **El año del título es 2025 y el de la revista 2026.** La guía se llama «2025 … Guideline» y se
publicó en *Circulation* en 2026; su cabecera corriente dice «2026 ACHD Guideline». Se cita por el
nombre de la guía, que es como se la busca, y se rotula **«ACC/AHA 2025»**.

### La regla de folio, comprobada en el pie impreso de DIEZ hojas

**folio = e(hoja + 114).**

| hoja | 1 | 34 | 39 | 68 | 74 | 77 | 81 | 84 | 120 | 137 |
|---|---|---|---|---|---|---|---|---|---|---|
| folio | e115 | e148 | e153 | e182 | e188 | e191 | e195 | e198 | e234 | e251 |

### La regla de folio de la ESC 2020, comprobada en NUEVE cabeceras

**folio = hoja + 562.** ⚠️ En la ESC el folio va en la **cabecera**, no en el pie.

| hoja | 20 | 30 | 33 | 54 | 57 | 58 | 59 | 60 | 61 |
|---|---|---|---|---|---|---|---|---|---|
| folio | 582 | 592 | 595 | 616 | 619 | 620 | 621 | 622 | 623 |

### Las hojas leídas EN IMAGEN, y qué publica cada una

| Guía | Hoja | Folio | Contenido |
|---|---|---|---|
| ACC/AHA 2025 | 35 | e149 | apartado 4.1.1, comunicación interauricular — **13** recomendaciones |
| ACC/AHA 2025 | 39 | e153 | apartado 4.1.2, comunicación interventricular — recomendaciones 1 a 7 |
| ACC/AHA 2025 | 40 | e154 | comunicación interventricular — recomendaciones 8 a 10 |
| ACC/AHA 2025 | 75 | e189 | apartado 4.3.7, conducto ventrículo derecho-arteria pulmonar — recomendaciones 5 a 8 |
| ACC/AHA 2025 | 77 | e191 | apartado 4.4.1.1, switch auricular — **15** recomendaciones |
| ACC/AHA 2025 | 81 | e195 | apartado 4.4.1.2, switch arterial — **7** recomendaciones, y la Tabla 37 |
| ACC/AHA 2025 | 82 | e196 | el texto de apoyo de la recomendación 7 |
| ACC/AHA 2025 | 83 | e197 | apartado 4.4.1.3, Rastelli — **UNA sola** recomendación, y la Tabla 38 |
| ACC/AHA 2025 | 84 | e198 | apartado 4.4.2, transposición congénitamente corregida — **8** recomendaciones, y la Tabla 39 |
| ESC 2020 | 30 | 592 | tabla de intervención en la comunicación interauricular — **9** recomendaciones |
| ESC 2020 | 33 | 595 | tabla de intervención en la comunicación interventricular — **6** recomendaciones |
| ESC 2020 | 56 | 618 | apartado 4.12.2.3, tratamiento médico — texto **sin clase** |
| ESC 2020 | 57 | 619 | intervención tras el switch auricular |
| ESC 2020 | 58 | 620 | intervención tras el switch arterial; apartado 4.12.4.3; apartado 4.12.5 |
| ESC 2020 | 59 | 621 | intervención en la ccTGA; apartado 4.13.4 |
| ESC 2020 | 60 | 622 | intervención en el conducto ventrículo derecho-arteria pulmonar; apartado 4.13.6 |
| AHA/ACC 2024 (MCH) | 29 | e1267 | apartado 7.2, selección para desfibrilador — Recomendación 3, **COR 2a · B-NR**, **cinco** factores mayores |

### Frases verificadas que sostienen una decisión de esta tanda

> **ACC/AHA 2025, recomendación 4 de la comunicación interventricular (hoja 39, folio e153):** la
> condición se escribe «in the absence of PAH (PVR **≤2** Wood units)».
> **Su propio texto de apoyo 4 (hoja 40, folio e154)** la escribe «In the absence of PAH (PVR
> **<2** Wood units)».
> **La guía no coincide consigo misma**, y por eso la pregunta de la aplicación va **sin cifra**.

> **ACC/AHA 2025, texto de apoyo 7 del switch arterial (hoja 82, folio e196):** «rapid aortic
> dilatation (>3 mm/year)». Es **texto de apoyo**, no lleva clase, y por eso acá no se convierte
> en corte.

> **ESC 2020, apartado 4.12.5 (hoja 58, folio 620):** todos los pacientes con transposición,
> cualquiera sea el tipo de operación, deben verse **al menos una vez al año** en un centro
> especializado. Es texto del cuerpo y **no lleva clase**.

> **ESC 2020, apartado 4.12.2.3 (hoja 56, folio 618):** no hay datos que sostengan que los
> inhibidores de la enzima convertidora, los antagonistas del receptor, los betabloqueantes o los
> antialdosterónicos mejoren el pronóstico, y **no puede hacerse una recomendación sólida**.
> También **sin clase**.

> **ESC 2020, apartado 4.13.4 (hoja 59, folio 621):** la prescripción de rutina de esos fármacos
> para prevenir la insuficiencia cardíaca **no se recomienda** en la transposición congénitamente
> corregida. ⚠️ Es lo **contrario** de la recomendación 7 de la ACC/AHA 2025 (Clase 2b · B-NR), y
> por eso esa pregunta lleva su línea de referencia.

> **ACC/AHA 2025, nota al pie de la tabla de la comunicación interauricular (hoja 35, folio
> e149):** «Significant LV disease: any condition resulting in chronically elevated left atrial
> pressure ≥15 mm Hg».

> **ESC 2020, nota al pie d de las dos tablas (hojas 30 y 33):** hay datos limitados para un corte
> preciso de la desaturación con el ejercicio, pero por experiencia clínica correspondería a una
> caída de la saturación arterial de oxígeno **por debajo del 90 %**.

### Dónde el ÍNDICE no coincidió con las hojas

| El índice decía | La hoja dice |
|---|---|
| C3 «¿Síntomas?» — «el índice no la trae: verificala; si no está, PARÁ» | **SÍ está**: recomendaciones 6 y 7 del apartado 4.3.7 (hoja 75, folio e189) |
| D2 «¿Síntomas?» — ídem | **SÍ está**: recomendaciones 4, 6 y 8 del apartado 4.4.2 (hoja 84, folio e198) |
| G2 «rec 9: con menos de 1,5 y sin otra indicación; **rec 3**: sin beneficio» | la de «3: Sin beneficio · B-NR» es la **recomendación 9**; la 3 es la del seguimiento por especialistas (Clase 1 · C-LD) |

Todo lo demás que el índice afirma —clase, nivel, hoja y folio de cada pregunta— **coincidió**.

### Cambios de evidencia

| Qué | Antes | Ahora | Fuente |
|---|---|---|---|
| La Evidencia de la transposición | sólo ESC 2020 | **ACC/AHA 2025 + ESC 2020**, en dos bloques | h75, h77, h81, h83, h84 |
| Preguntas del switch auricular | 7 | **18** | h77 e191 y h57 f619 |
| Preguntas del switch arterial | 4 | **12** | h81 e195 y h58 f620 |
| Preguntas del Rastelli y el conducto | 6 | **12** | h75 e189, h83 e197 y h60 f622 |
| Preguntas de la ccTGA | 3 | **8** | h84 e198 y h59 f621 |
| Preguntas de la comunicación interauricular | 9 | **14** | h35 e149 y h30 f592 |
| Preguntas de la comunicación interventricular | 7 | **14** | h39 e153, h40 e154 y h33 f595 |
| El seguimiento de la transposición | sólo el «al menos anual» de la ESC | **más** los intervalos por estadio de las Tablas 37, 38 y 39 | h81, h83, h84 |
| `acc2025achd` | no existía | entrada propia en el registro de citas | — |

**Ningún corte, umbral, clase ni nivel de los que la aplicación ya aplicaba se movió.** Lo que se
agrega son recomendaciones y preguntas de una guía que antes no estaba.

---

## La tanda TGA-4 (2026-11-02)

### El corte de 50 mmHg de la obstrucción subaórtica — LEÍDO EN IMAGEN, y la respuesta es que SÍ existe, pero NO para la transposición

El médico sostiene que el corte existe y no quiere que se pierda. Se buscó en las **dos guías
completas** de cardiopatías congénitas del adulto de `08_Cardiopatias_congenitas`, no sólo en las
hojas de la transposición: el capítulo de estenosis subaórtica, los apartados de obstrucción del
tracto de salida del ventrículo izquierdo y los capítulos de la transposición enteros.

**Las tres hojas se leyeron EN IMAGEN a 190 ppp y el folio se comprobó en el pie impreso de cada
una.** La regla de folio de la ACC/AHA es **folio = hoja + 114**, verificada en las dos hojas que
se leyeron (hoja 43 → e157, hoja 53 → e167); la de la ESC 2020 es **folio = hoja + 562**,
verificada en la hoja 41 → 603.

#### ACC/AHA 2025 — Gurvitz y cols., *Circulation* 2026;153:e115-e251

**Hoja 43, folio e157** — capítulo del **defecto septal auriculoventricular**, en
«Recommendation-Specific Supportive Text», punto 3. Parafraseado: la reparación quirúrgica se
recomienda cuando el paciente tiene síntomas o cae la función del ventrículo izquierdo; el
ecocardiograma puede subestimar el gradiente real y a veces hace falta cateterismo. Y entonces,
textual (14 palabras):

> «gradients of peak ≥50 mm Hg (subaortic stenosis) ... suggested as cutoffs for severe LVOT obstruction»

O sea: **gradiente PICO de 50 mmHg o más, para la ESTENOSIS SUBAÓRTICA, como corte de GRAVEDAD de
la obstrucción del tracto de salida.** Es **texto de apoyo** y **no tiene clase ni nivel propios**.
La recomendación con clase de esa misma página —la 7, COR 2b · Nivel C-LD— es para el defecto
septal auriculoventricular asintomático con insuficiencia aórtica progresiva, y **no publica el
número**.

**Hoja 53, folio e167** — capítulo de la **estenosis subaórtica**, también texto de apoyo. Ahí el
50 mmHg es **pronóstico y no una indicación**: con un gradiente del tracto de salida de 50 mmHg o
más la supervivencia libre de intervención es menor, y en el adulto un gradiente pico de 50 mmHg o
más se asocia a mayor probabilidad de insuficiencia aórtica. **La misma hoja dice expresamente que
no hay dato que identifique un umbral de gradiente** a partir del cual el paciente desarrolla
síntomas ni uno en el que la resección los alivie.

#### ESC 2020 — Baumgartner y cols., edición inglesa

**Hoja 41, folio 603** — «Recommendations for intervention in subaortic stenosis», leída tabla por
tabla en imagen:

| recomendación | clase | nivel |
|---|---|---|
| Sintomático (espontáneo o en ejercicio) con gradiente Doppler **medio ≥40 mmHg** o insuficiencia aórtica severa: cirugía recomendada | **I** | C |
| Asintomático con: medio <40 mmHg y fracción de eyección <50 %; o insuficiencia aórtica severa con diámetro telesistólico >50 mm (o 25 mm/m²) y/o fracción <50 %; o medio ≥40 mmHg con hipertrofia marcada; o medio ≥40 mmHg con caída de la presión arterial en el ejercicio | **IIa** | C |
| Asintomático con medio ≥40 mmHg, ventrículo normal, ergometría normal y riesgo quirúrgico bajo; o progresión documentada de la insuficiencia aórtica a más que leve | **IIb** | C |

Nota ^c de esa tabla: los gradientes por Doppler pueden **sobrestimar** la obstrucción y pueden
necesitar confirmación por cateterismo.

**Hoja 10, folio 572** — entre los cambios de la edición 2020, la guía dice que **baja el umbral de
gradiente Doppler medio para la intervención del tracto de salida de 50 a 40 mmHg**. O sea que la
ESC 2020 **retiró** el 50 mmHg a propósito.

#### En el capítulo de la TRANSPOSICIÓN: ninguna de las dos publica un corte de gradiente

Censadas las hojas 54 a 60 de la ESC (folios 616 a 622) y las hojas 73 a 86 de la ACC (folios e187
a e200). La obstrucción del tracto de salida se nombra como complicación del Rastelli y de la
transposición congénitamente corregida, y «aliviarla» es la segunda causa de reoperación, pero
**no hay ningún número**. La única recomendación es la **8 de la ccTGA de la ACC/AHA, hoja 84,
folio e198, COR 2b · Nivel B-NR**, cuyo criterio es **sintomático + estenosis SEVERA del tracto de
salida**, sin gradiente.

#### Qué se hizo, y qué NO

- **NO se aplica el 50 mmHg a la transposición** y **no se agregó ninguna pregunta nueva a la
  Evidencia**: la hoja no lo respalda para ese contexto, que es la condición que la orden pone.
  La recomendación 8 de la ccTGA **ya está** en la Evidencia desde CORR-EVID, así que no falta
  nada que agregar; lo que falta es el número, y el número no existe para esta cardiopatía.
- **El corte de la cascada NO se tocó.** `gradS > 50` sigue eligiendo la rama `obstr_subaortica`,
  que es lo que el Laboratorio clasifica. Cambiar un corte es contenido clínico y se reporta.
- Lo que sí sale es la **frase de conducta** de la pantalla, con el resto (commit 4b).
- ⚠️ **La propia aplicación ya aplica el 40 de la ESC en su sección de Estenosis subaórtica**:
  `ESUB_MEDIO_SEVERO = 40`, con el rótulo «obstrucción severa del tracto de salida izquierdo por
  el criterio de la ESC 2020 (medio ≥40 mmHg a flujo normal)». O sea que la aplicación tiene hoy
  **dos cortes distintos para la misma lesión**: 40 en su sección propia y 50 en la transposición.
  Declarado en `docs/PENDIENTES.md` → **T4-a**.
- ⚠️ **El año del rótulo.** El PDF de la ACC/AHA lleva el encabezado «2026 ACHD Guideline» y se
  publica en *Circulation* 2026, mientras el título del documento y el registro de la aplicación
  dicen «2025». No se cambió nada: el rótulo `acc2025achd` lo fijaron TGA-2 y CORR-EVID.

### Tabla «Cambios de evidencia»

| qué | antes | hoy | por qué |
|---|---|---|---|
| Recuadro de la hoja de congénitas del PDF | «Segun la guia: <conclusión>» | «<conclusión>» | el papel no nombra guías; sale de las nueve secciones que lo emitían |
| Bloqueo auriculoventricular en la TGA | «… completo, complicación esperable en la ccTGA por la disposición del sistema de conducción» | «… completo» | la cláusula nombraba otra anatomía en dos de los tres tipos de esa rama |
| Caja «Tricúspide / PSAP» del PDF | un solo título | «Tricúspide / PSAP / Válv. pulmonar» cuando hay datos de válvula pulmonar | las cuatro filas `VP` son la válvula pulmonar y el encabezado no la nombraba |
| Conclusión de pantalla de la TGA | descripción + conducta | sólo descripción | la pantalla tampoco da indicaciones (regla fija del 2026-11-02) |
| Corte de 50 mmHg de la obstrucción subaórtica | publicado en la conducta de la TGA | **no se publica**; no se aplica a la TGA y no entra a la Evidencia | no está en el capítulo de la transposición de ninguna de las dos guías |

**Ninguna cita nueva se agregó a la pantalla.** Las dos recomendaciones que respaldan lo que se
retiró ya estaban en la Evidencia desde CORR-EVID y VAL-PPT.

## La tanda PANT-2 (2026-11-02) — el color del esquema en el PDF, el ⓘ del panel y las frases de la transposición

### Lo que se leyó EN IMAGEN

**AHA/ACC 2024 de miocardiopatía hipertrófica** — Ommen SR y cols., *Circulation* 2024;149:e1239-
e1311. **Hoja 29**, cuyo **pie impreso dice «June 4, 2024  e1267»**, así que la regla de folio
—folio = hoja + 1238— queda comprobada contra el papel y no contra una cuenta.

**Recomendación 3** (apartado 7.2), leída en imagen a 320 ppp:

> For adult patients with HCM with ≥1 major risk factors for SCD, it is reasonable to offer an
> ICD. These **major risk factors include** (Figure 3, Table 8):
> **a.** Sudden death judged definitively or likely attributable to HCM in ≥1 first-degree or
> close relatives who are ≤50 years of age;
> **b.** Massive LVH ≥30 mm in any LV segment;
> **c.** ≥1 recent episodes of syncope suspected by clinical history to be arrhythmic (ie,
> unlikely to be of neurocardiogenic [vasovagal] etiology, or related to LVOTO);
> **d.** LV apical aneurysm with transmural scar or LGE;
> **e.** LV systolic dysfunction (EF <50%).

**Recomendación 6**, misma hoja:

> In select adult patients with HCM and **without major SCD risk factors** after clinical
> assessment, or in whom the decision to proceed with ICD placement remains otherwise uncertain,
> ICD **may be considered** in patients with **extensive LGE** by contrast-enhanced CMR imaging
> **or NSVT** present on ambulatory monitoring (Figure 3, Table 8).

**Qué dice eso del conteo de factores mayores**, que es lo que la orden manda verificar:

| afirmación | la hoja |
|---|---|
| los **cinco** factores mayores de `mchAHA` | **coinciden uno por uno** con los cinco (a-e) de la recomendación 3 |
| el **realce tardío extenso (LGE)** cuenta en el conteo de mayores | **NO**: es árbitro de la recomendación 6, para pacientes **sin** factores mayores |
| la **TVNS (NSVT)** cuenta en el conteo de mayores | **NO**: el otro árbitro de la recomendación 6 |
| la **respuesta tensional anormal al ejercicio** | **NO APARECE** ni en la 3 ni en la 6 |

**El código de la aplicación aplica exactamente eso**: `mchAHA` tiene cinco factores en `pres` y
los dos árbitros en `arb`, y su clase IIb exige `pres.length === 0`. La respuesta tensional no
entra en ninguna de las dos listas.

⚠️ **UN TEXTO DE LA PANTALLA SE PARÓ, y es lo que la orden manda hacer.** El párrafo de los
factores de riesgo de muerte súbita dice:

> «La respuesta tensional anormal se registra y el informe la menciona, pero no suma al conteo de
> la AHA/ACC 2024: salió de la lista en esa edición. **El realce tardío sí cuenta para la AHA** y
> no para la ESC — el eco no lo evalúa.»

En el mismo párrafo que dice «no suma al conteo» para la tensional, decir que el realce «sí
cuenta» se lee como que **sí suma al conteo**, y eso la hoja **no lo respalda**: el realce tardío
es árbitro de la recomendación 6, no uno de los cinco factores mayores. **El texto se dejó como
está y no se movió al ⓘ.** Ver `docs/PENDIENTES.md` → **P2-f**.

### Las dos copias de la ACC/AHA 2025 de congénitas (commit 1c)

**Son la misma versión publicada.** Comparadas las 137 hojas de `…-a.pdf` y `…-a-2.pdf`
normalizando el sello de descarga: **cero** hojas difieren, con el **control positivo** de que sin
normalizar difieren las 137. El texto normalizado tiene el mismo largo exacto —**828.516**
caracteres— y es idéntico; «LOE» 64 = 64, «Level of Evidence» 4 = 4, «mm Hg» 43 = 43, «%»
209 = 209. El encabezado impreso de la hoja 1 es el mismo palabra por palabra: *Circulation*
2026;153:e115-e251, 24 de febrero de 2026.

La única diferencia es el **sello de descarga** —«by on October 17, 2026» contra «October 24,
2026»— y la `modDate` de los metadatos. **Cero diferencias que cambien una clase, un nivel, un
número o una condición.**

### Cambios de evidencia

| qué | dónde estaba | dónde está ahora |
|---|---|---|
| el escenario del esquema en el recuadro del PDF | dicho **dos veces**: en `tga3dLineaPDF` y en la línea del esquema | **una sola vez**, en `tga3dLineaPDF`, su dueño único |
| «Circulación esquemática: …» en el PDF | la línea del esquema | **retirada del papel**; sigue en la **pantalla**, bajo el dibujo |
| «La CIA no se dibuja con el switch auricular» en el PDF | la línea del esquema | **retirada del papel**; sigue en la **pantalla** |
| «Función del ventrículo derecho sistémico con disfunción N» | informe, PDF y PPT | **«Disfunción del ventrículo derecho sistémico N»**, mismas palabras de las opciones de la app |
| «— función del VD sistémico no consignada» | EN SUMA | **retirada**: sin dato no se dice nada |
| los cinco factores mayores de la AHA/ACC | — | **verificados en imagen** contra la hoja 29, folio e1267: coinciden uno por uno |

**Ninguna cita nueva se agregó a la pantalla**, y ningún corte, umbral, clase ni nivel se movió.

---

## La tanda PANT-4 (2026-11-03)

Seis commits de código. Todo lo clínico de esta entrada se **leyó en imagen**, con la regla de
folio **comprobada en el pie o el encabezado impreso** de cada hoja que se cita.

### Las reglas de folio, comprobadas

| documento | regla | comprobada en |
|---|---|---|
| ESC 2020 de cardiopatías congénitas del adulto, **edición inglesa** (84 hojas) | folio = hoja + 562 | hojas 39 → 601, 40 → 602 y 41 → 603 |
| ACC/AHA 2025 de cardiopatías congénitas del adulto (137 hojas) | folio = e(hoja + 114) | hojas 52 → e166, 53 → e167, 55 → e169 y 56 → e170 |
| AHA/ACC 2020 de valvulopatías (156 hojas) | folio = e(hoja + 71) | hojas 57 → e128 y 61 → e132 |
| AHA/ACC 2024 de miocardiopatía hipertrófica (73 hojas) | folio = hoja + 1238 | hoja 29 → e1267 |
| ESC 2024 de aorta, **edición inglesa** (163 hojas) | folio = hoja + 3537 | hojas 101 → 3638, 103 → 3640, 105 → 3642, 107 → 3644 y 111 → 3648 |
| ESC/EACTS 2025 de valvulopatías (102 hojas) | el folio **coincide** con la hoja | hojas 27 y 28 |
| te Riele y cols., *J Cardiovasc Magn Reson* 2014;16:50 (15 hojas) | el pie dice «Page N of 15» | hojas 3 y 7 |

### 1 · Estenosis subaórtica — ESC 2020, hoja 41, folio 603

**«Recommendations for intervention in subaortic stenosis»**, tres filas:

- **Clase I · Nivel C** — paciente sintomático, espontáneamente o en la prueba de esfuerzo, con
  gradiente medio por Doppler **≥40 mmHg**ᶜ **o** insuficiencia aórtica severa.
- **Clase IIa · Nivel C** — asintomático, con una o más de: gradiente medio <40 mmHg pero FEVI
  <50 %; insuficiencia aórtica severa con DSVI >50 mm (o 25 mm/m²) y/o FEVI <50 %ᵈ; gradiente
  medio ≥40 mmHg con hipertrofia marcada; gradiente medio ≥40 mmHg con caída de la presión
  arterial por debajo del basal en el esfuerzo.
- **Clase IIb · Nivel C** — asintomático, con una o más de: gradiente medio ≥40 mmHg con VI
  normal (FEVI >50 % y sin hipertrofia), prueba de esfuerzo normal y riesgo quirúrgico bajo; o
  progresión documentada de la insuficiencia aórtica a más que leve.

Nota al pie **c**: los gradientes derivados del Doppler pueden sobrestimar la obstrucción y
pueden necesitar confirmación por cateterismo cardíaco. Nota al pie **d**: remite a la guía
ESC 2017 de valvulopatías.

**Seguimiento (apartado 4.5.3.5, hojas 40 y 41):** control regular **de por vida**, con
ecocardiografía, en el no operado y también después de operar; incluye evaluación en centros
especializados **y su frecuencia depende de la progresión esperada de la enfermedad**. ⚠️ **No
publica un intervalo anual.**

### 2 · Estenosis subaórtica — ACC/AHA 2025, hoja 52, folio e166

**«Recommendations for Subaortic Stenosis»**, cuatro filas: **2b · C-EO** la prueba de esfuerzo
con síntomas dudosos; **1 · C-EO** la reparación quirúrgica con síntomas atribuibles; **2b · C-LD**
la reparación en el asintomático con disfunción o hipertrofia del VI; **2b · C-LD** la reparación
en el asintomático con insuficiencia aórtica al menos leve.

⚠️ **Esta guía no pone ningún umbral de gradiente en sus recomendaciones**, y su texto de apoyo lo
dice: ningún dato identifica un umbral ecocardiográfico al que el paciente desarrolle síntomas ni
uno al que se alivien con la resección. Y sus recomendaciones se aplican a la **membrana discreta
«simple»**, no a la obstrucción tunelizada «compleja».

**Tabla 21, hoja 53, folio e167 — intervalos por estadio fisiológico A/B/C/D, en meses:** consulta
36/24/6-12/3-6; electrocardiograma 36/24/12/12; ecocardiograma transtorácico 36/24/12/12.
En la misma hoja: un gradiente **pico ≥50 mmHg** se asoció a menor supervivencia libre de
intervención y a mayor probabilidad de insuficiencia aórtica.

### 3 · Estenosis supravalvular aórtica — ESC 2020, hoja 40, folio 602

**«Recommendations for intervention in supravalvular aortic stenosis»**, tres filas:
**I · C** síntomas + gradiente medio ≥40 mmHg; **I · C** gradiente medio <40 mmHg con una o más de
—síntomas atribuibles a la obstrucción (disnea de esfuerzo, angina, síncope); disfunción sistólica
del VI (FEVI <50 % sin otra explicación); cirugía necesaria por enfermedad coronaria significativa
o valvular—; **IIb · C** gradiente medio ≥40 mmHgᶜ **sin** síntomas, **sin** disfunción sistólica,
**sin** hipertrofia y con prueba de esfuerzo normal, cuando el riesgo quirúrgico es bajo.

**Seguimiento (apartado 4.5.2.5):** control de por vida y regular, con ecocardiografía; evaluación
en centros especializados. ⚠️ **Tampoco publica un intervalo anual.**

### 4 · Estenosis supravalvular aórtica — ACC/AHA 2025, hojas 55 y 56, folios e169 y e170

**«Recommendations for Supravalvar Aortic Stenosis»**, cinco filas: **1 · C-LD** imagen aórtica
basal con sospecha o con síndrome de Williams; **1 · C-LD** imagen coronaria basal con Williams y
estenosis supravalvular; **1 · B-NR** reparación quirúrgica con síntomas o función sistólica
disminuida por la estenosis; **1 · C-LD** revascularización coronaria con estenosis de los ostios y
síntomas de isquemia; **2b · C-EO** reparación en la severa asintomática con tamaño y función
ventricular normales y prueba de esfuerzo normal.

**Hoja 56, folio e170:** la estenosis ocurre distal a los orificios coronarios, en la unión
sinotubular, y **las coronarias quedan expuestas a la presión alta** que genera la obstrucción;
la estenosis ostial aumenta el riesgo de muerte súbita, sobre todo con la anestesia.
⚠️ **Y gradúa distinto que la ESC:** moderada con gradiente medio **20 a 40 mmHg** y severa con
**más de 40**, y advierte que extrapolar esos cortes de la estenosis valvular aórtica **puede ser
inexacto** por la variabilidad anatómica. **Tabla 23, hoja 56:** consulta 24/24/6-12/3-6;
electrocardiograma y ecocardiograma 24/24/12/12, con la salvedad de que el ecocardiograma de
rutina puede no hacer falta si se hace resonancia.

⚠️ **LA APP NO MOVIÓ NINGÚN CORTE.** Sigue graduando con el ≥40 de la ESC 2020, que es el que ya
sostiene el informe, y la diferencia con la ACC/AHA 2025 **se muestra** en la Evidencia sin
resolverla.

### 5 · La miocardiopatía arritmogénica — te Riele 2014

**Hoja 7 de 15** (pie impreso «Page 7 of 15»), apartados «Late gadolinium enhancement in ARVC
evaluation» y «Misdiagnosis of ARVC using CMR»:

- la resonancia **puede considerarse el estándar de referencia para evaluar la morfología y la
  función del ventrículo derecho**, pero la resonancia **sola no es el patrón de oro** del
  diagnóstico: los criterios prescriben varias pruebas, y hay que ser cauto cuando la única
  anomalía de un paciente con sospecha aparece en la resonancia;
- el **realce tardío NO está incorporado** a los criterios vigentes, con tres limitaciones: la
  detección en la pared delgada del VD es difícil, distinguir grasa de fibrosis depende de la
  experiencia del observador, y el realce del VI es inespecífico. En la práctica se considera
  **confirmación diagnóstica, no prueba única**.

⚠️ **Eso invierte lo que la app afirmaba** —«estándar de referencia para la caracterización
tisular del miocardio»— y cierra **P3-m**: con el texto corregido la frase **ya tiene fuente**, así
que ahora se cita.

**Tabla 1, hoja 3 de 15** (pie impreso «Page 3 of 15»), leída a 300 ppp — las cuatro
discrepancias de **P3-l**, las cuatro confirmadas:

| criterio | la hoja dice | la app decía |
|---|---|---|
| tisular mayor | miocitos residuales **<60 % por morfometría (o <50 % si se estima)** | «<60 % en biopsia» |
| tisular menor | **60 a 75 % por morfometría (o 50 a 65 % si se estima)** | «60-75 % en biopsia» |
| repolarización, las TRES filas | «en individuos **>14 años**», y la mayor además «en ausencia de bloqueo completo de rama derecha con QRS ≥120 ms» | no lo decía |
| despolarización menor | potenciales tardíos **en ausencia de un QRS ≥110 ms** en el ECG estándar | no decía la condición |
| arritmias menor | TV de **configuración del TSVD**, morfología de BRI con eje inferior o desconocido | sin «configuración del TSVD» |
| cortes indexados | PLAX/BSA ≥19 y PSAX/BSA ≥21 mm/m² (mayor); 16 a <19 y 18 a <21 (menor) | **no los aplica, y ya lo decía en su globo con los seis números** |

### 6 · El realce tardío en la miocardiopatía hipertrófica — AHA/ACC 2024, hoja 29, folio e1267

**Recomendación 3 (COR 2a · B-NR)**, los cinco factores mayores: muerte súbita atribuida de forma
definitiva o probable en ≥1 familiar de primer grado o cercano de ≤50 años; hipertrofia masiva
≥30 mm en cualquier segmento; ≥1 episodio reciente de síncope sospechado arrítmico; **aneurisma
apical del VI con cicatriz transmural o realce tardío**; disfunción sistólica (FEVI <50 %).
**Recomendación 6 (COR 2b · B-NR)**: en adultos seleccionados **sin** factores mayores, o cuando la
decisión sigue incierta, puede considerarse el desfibrilador con **realce tardío extenso o TVNS**.
Y su sinopsis: los marcadores más nuevos —aneurisma apical, realce tardío con cicatriz transmural y
disfunción sistólica— **no entran en la calculadora de riesgo a 5 años**.

⚠️ **La premisa de P2-f era falsa, y está medido:** el texto que esa entrada cita —«El realce
tardío sí cuenta para la AHA» y «salió de la lista en esa edición»— **no existe** en el árbol,
verificado con grep sobre el `index.html` de `1e4b70c`. PANT-3 ya lo había reescrito.

### 7 · La insuficiencia aórtica con aorta dilatada — ESC/EACTS 2025, hoja 28, folio 28

**Tabla de recomendaciones 3**, bloque «Concomitant surgery of the ascending aorta»:
**Clase I · Nivel B** el reemplazo de la raíz con preservación valvular en el paciente joven con
dilatación de la raíz, en centros con experiencia, cuando se esperan resultados duraderos; y
**Clase IIa · Nivel C** el reemplazo de la raíz o de la aorta ascendente con diámetro máximo
**≥45 mm** cuando la cirugía valvular está indicada y el riesgo es bajo, con su nota al pie **d**
—edad, superficie corporal, etiología, válvula bicúspide y forma y espesor intraoperatorios—.
De la misma tabla, **Clase I · Nivel C** la cirugía valvular en el que va a cirugía de la aorta
ascendente. Y en la misma hoja: con diámetro basal **>45 mm**, repetir el ecocardiograma a los
6 meses y después cada año; todo aumento **>3 mm** se valida con angiotomografía o resonancia.

### 8 · Marfan — ESC 2024, hoja 105, folio 3642

**Recommendation Table 62 «Recommendations for aortic surgery in Marfan syndrome»**, cuatro filas:
**I · B** con diámetro máximo de los senos **≥50 mm**; **I · B** el reemplazo con preservación
valvular cuando la anatomía lo permite y el cirujano tiene experiencia; **IIa · C** con senos
**≥45 mm** y factores de riesgo adicionalesᶜ; **IIa · C** aneurisma de ascendente, arco,
descendente torácica o abdominal **≥50 mm**. Su nota al pie **c**: historia familiar de disección
con dimensiones pequeñas (<50 mm), hipertensión resistente y crecimiento ≥3 mm al año en el adulto.
**En la misma hoja**, la Tabla 60 (imagen vascular) y la Tabla 61 (tratamiento médico).

⚠️ **LA APP YA APLICABA ESOS DOS CORTES.** Lo que se reconcilió es **la cita**: los folios que la
tabla de fuentes usaba son los de `Mazzolai_2024_Aorta.pdf` —199 hojas, otra edición—, y el resto
del repositorio usa la **inglesa de 163 hojas**. Las quince entradas se unifican a la inglesa.

### 9 · Los estadios — AHA/ACC 2020 de valvulopatías

**Tabla 13 «Stages of AS», hoja 20, folio e91.** A: en riesgo —bicúspide u otra anomalía
congénita, o esclerosis valvular; Vmax <2 m/s—. B: progresiva —leve Vmax 2,0-2,9 o gradiente medio
<20; moderada Vmax 3,0-3,9 o gradiente medio 20-39—. C1: severa asintomática con FEVI normal.
C2: severa asintomática con FEVI <50 %. D1: severa sintomática de gradiente alto. D2: severa
sintomática de bajo flujo y bajo gradiente con FEVI <50 %. D3: severa sintomática de bajo
gradiente con FEVI ≥50 % —pide además índice de volumen latido <35 ml/m², medido normotenso—.

**Tabla 15 «Stages of Chronic AR», hoja 34, folio e105.** A: en riesgo —insuficiencia ausente o
trivial—. B: progresiva —leve o moderada, con función sistólica normal—. C: severa asintomática,
con **C1** FEVI >55 % y DSVI <50 mm y **C2** FEVI ≤55 % o DSVI >50 mm o DSVI indexado >25 mm/m².
D: severa sintomática.

⚠️ **El estadio C2 de la insuficiencia aórtica usa FEVI ≤55 % y la app usa 50 % para su
indicación.** Son dos preguntas distintas; la tabla publica la suya y **ningún corte de la app se
movió**.

### Notas de trabajo (regla R1)

- El espía de jsPDF de `_probe_pant4tf.mjs` devolvió **cero** caracteres de PDF: ese censo probó
  el informe y el EN SUMA y **no** el PDF. Las dos últimas apariciones del nombre del criterio
  vivían en `resumen`, que lee la hoja del PDF y la diapositiva, y **las encontró el A/B**.
- `pdftoppm` no está instalado en esta máquina; las hojas se renderizaron con **PyMuPDF**, a
  entre 190 y 300 ppp.

### Cambios de evidencia

| # | qué | antes | después | fuente |
|---|---|---|---|---|
| 1 | informe de la estenosis subaórtica | «… No se gradúa la severidad: el criterio de la ESC 2020 es el gradiente MEDIO y no consta. … Seguimiento ecocardiográfico anual … Derivación a cirugía cardíaca …» | «Estenosis subaórtica (membrana subaórtica). Insuficiencia aórtica asociada moderada.» | decisión del médico |
| 2 | EN SUMA de la subaórtica | hasta DOS líneas | UNA línea con la asociación principal | ídem |
| 3 | informe de la supravalvular | con la guía, la conducta y «Ostios coronarios no evaluados en este estudio» | sólo los hallazgos | ídem |
| 4 | conclusión de pantalla de las dos | con cuadro «Seguimiento» y la interpretación quirúrgica | descriptiva | ídem |
| 5 | Evidencia de las dos lesiones | **no existía** | dos secciones con 7 y 8 preguntas | ESC 2020 hojas 40-41 y ACC/AHA 2025 hojas 52-56 |
| 6 | papel de la miocardiopatía arritmogénica | «Puntaje Task Force 2010: N puntos» y 17 frases más | «Puntaje de criterios diagnósticos: N puntos» | decisión del médico |
| 7 | la resonancia, en el globo y en el papel | «estándar de referencia para la caracterización tisular» | «método de referencia para la morfología y la función del VD, pero por sí sola no establece el diagnóstico» | te Riele 2014, hoja 7 |
| 8 | el realce tardío, en el globo de MCH | sin decir dónde sí aparece | dentro del cuarto factor mayor, y fuera de la calculadora | AHA/ACC 2024, folio e1267 |
| 9 | los cuatro rótulos de la Tabla 1 | sin morfometría, sin los 14 años, sin el QRS, sin el TSVD | los cuatro con lo que la hoja dice | te Riele 2014, hoja 3 |
| 10 | las quince citas de aorta | paginación de la edición de 199 hojas | hoja y folio de la edición inglesa | ESC 2024 inglesa |
| 11 | Evidencia de la insuficiencia aórtica con aorta dilatada | **no existía** | bloque con sus dos clases | ESC/EACTS 2025, hoja 28 |
| 12 | el estadio de las dos válvulas aórticas | **no existía** | fila «Estadio (AHA/ACC 2020)» en la Evidencia | AHA/ACC 2020, Tablas 13 y 15 |

---

# La tanda PANT-5 (2026-11-03)

## La fuente de los estadios: AHA/ACC 2020 de valvulopatías

**Otto CM y cols., *Circulation* 2021;143:e72-e227.** Archivo:
`04_Valvulopatias/AHA 2020 Valvulopatias.pdf`, 156 hojas.

**Regla de folio: folio = e(hoja + 71)**, y esta tanda la **comprobó en el pie impreso de las
cuatro hojas** que leyó, no sólo en dos: la hoja 42 imprime «e113», la 50 «e121», la 57 «e128» y
la 61 «e132». Las cuatro páginas se renderizaron a **200 ppp** y se leyeron en imagen.

### Tabla 16 · «Stages of MS» — hoja 42, folio e113

| estadio | definición | anatomía | hemodinámica | consecuencias | síntomas |
|---|---|---|---|---|---|
| A | At risk of MS | domo valvular leve en diástole | velocidad transmitral normal | ninguna | ninguno |
| B | Progressive MS | cambios reumáticos con fusión comisural y domo diastólico; **área planimetrada >1,5 cm²** | velocidades aumentadas; **área >1,5 cm²**; **THP <150 ms** | AI de leve a moderadamente agrandada; presión pulmonar normal en reposo | ninguno |
| C | Asymptomatic severe MS | ídem; **área ≤1,5 cm²** | **área ≤1,5 cm²**; **THP ≥150 ms** | AI severamente agrandada; **PSAP >50 mmHg** | ninguno |
| D | Symptomatic severe MS | ídem | ídem que C | ídem que C | disminución de la tolerancia al ejercicio; disnea de esfuerzo |

**Nota al pie, parafraseada:** el gradiente medio transmitral debe obtenerse para determinar el
efecto hemodinámico y suele estar por encima de 5 y hasta 10 mmHg en la estenosis severa; **por
su variabilidad con la frecuencia cardíaca y el flujo anterógrado NO se incluyó entre los
criterios de severidad.**

### Tabla 17 · «Stages of Chronic Primary MR» — hoja 50, folio e121

| estadio | hemodinámica valvular | consecuencias |
|---|---|---|
| A | sin chorro o chorro central <20 % de la AI; vena contracta <0,3 cm | ninguna |
| B | chorro central 20-40 % o excéntrico telesistólico; **vena contracta <0,7 cm**; **volumen <60 ml**; **fracción <50 %**; **ORE <0,40 cm²**; grado angiográfico 1+ a 2+ | AI levemente agrandada; VI no agrandado; presión pulmonar normal |
| C | chorro central >40 % u holosistólico excéntrico; **vena contracta ≥0,7 cm**; **volumen ≥60 ml**; **fracción ≥50 %**; **ORE ≥0,40 cm²**; grado 3+ a 4+ | AI moderada o severamente agrandada; VI agrandado; **C1: FEVI >60 % y DSVI <40 mm** · **C2: FEVI ≤60 % y/o DSVI ≥40 mm** |
| D | ídem que C | ídem, con hipertensión pulmonar presente; disminución de la tolerancia al ejercicio y disnea de esfuerzo |

**Nota al pie:** se dan varios criterios hemodinámicos y **no todos estarán presentes en cada
paciente**; la categorización depende de la calidad del dato y de integrarlos con el resto.

### Tabla 18 · «Stages of Secondary MR» — hoja 57, folio e128

| estadio | hemodinámica | síntomas |
|---|---|---|
| A | sin chorro o central <20 %; vena contracta <0,30 cm | atribuibles a isquemia coronaria o a insuficiencia cardíaca, **que pueden responder** a la revascularización y al tratamiento médico |
| B | **ORE <0,40 cm²**; **volumen <60 ml**; **fracción <50 %** | ídem |
| C | **ORE ≥0,40 cm²**; **volumen ≥60 ml**; **fracción ≥50 %** | ídem |
| D | ídem que C | **los síntomas de insuficiencia cardíaca PERSISTEN incluso después de la revascularización y de optimizar el tratamiento médico**; disminución de la tolerancia al ejercicio; disnea de esfuerzo |

**Notas al pie:** † la superficie proximal de isovelocidad por eco bidimensional **subestima** el
orificio regurgitante efectivo verdadero en la insuficiencia secundaria, por la forma creciente
de la convergencia proximal. ‡ el volumen regurgitante puede ser menor en los estados de bajo
flujo.

⚠️ **ES LA DIFERENCIA CLAVE CON LA PRIMARIA**: acá los síntomas **no** separan C de D.

### Tabla 20 · «Stages of TR» — hoja 61, folio e132

⚠️ **ESTA TABLA NO TIENE FILA A** en esta edición: arranca en B. Verificado en imagen.

| estadio | hemodinámica | consecuencias | síntomas |
|---|---|---|---|
| B | chorro central <50 % de la AD; **vena contracta <0,7 cm**; **ORE <0,40 cm²**; **volumen <45 ml** | ninguna | ninguno |
| C | chorro ≥50 %; **vena contracta ≥0,7 cm**; **ORE ≥0,40 cm²**; **volumen ≥45 ml**; señal de onda continua densa y de forma triangular; inversión del flujo sistólico de la vena hepática | VD y AD dilatados; AD elevada con onda «c-V» | presión venosa elevada, **sin síntomas** |
| D | ídem que C | ídem | presión venosa elevada; disnea de esfuerzo, fatiga, ascitis, edema |

## Notas de trabajo (R1)

- **La demo del dibujo del VD** es `docs/3d/demo_sobrecarga_vd_v4_a4c_concepto.html`, aprobada
  por el médico. No es una fuente clínica: es la referencia de geometría y de lógica del dibujo.
  La comparación da **10 de 10 escenarios idénticos** (cinco escenarios × dos fases), con
  tolerancia declarada de 0,011 —los dos lados redondean a dos decimales con la misma función—.
- **Los cortes que el dibujo usa son los que la app ya tenía**: VD/VI mayor de 0,9
  (`TEP_VDVI_DILAT_MIN`, AHA/ACC 2026 Tabla 4 folio e989) y TAPSE por debajo de 17 mm
  (`TEP_TAPSE_BAJO_MAX`). El dibujo **no gradúa** ni asigna categorías de riesgo.
- **El criterio de la estenosis subaórtica no se movió**: sigue siendo `ESUB_MEDIO_SEVERO = 40`,
  gradiente **medio** a flujo normal, ESC 2020 hoja 41 = folio 603 (Clase I · Nivel C) y hoja 10
  = folio 572. Lo que cambió es **dónde se dice**: salió de la conclusión de pantalla y se quedó
  en el globo `esub-grad`, que ya lo tenía entero.
- **La atribución a la edición AHA/ACC 2020 de miocardiopatía hipertrófica se retiró** de la
  pantalla (cierra P4-d): esa edición **no está en la biblioteca** —lo que hay es la de 2024— así
  que no se puede verificar ni que la retirada fuera explícita ni en qué edición ocurrió. Se
  conserva lo verificado: que la respuesta tensional **no cuenta en ninguno de los dos conteos**
  y que la app la registra y la informa aparte.
- **La insuficiencia pulmonar no se gradúa por eco en esta aplicación**, y lo declara el registro
  de autograduación de válvulas: «La estenosis tricuspídea … y la insuficiencia pulmonar (grado
  sólo manual) NO autogradúan». No hay fuente que citar porque no hay corte que aplicar.

## Cambios de evidencia

| # | qué | antes | ahora | fuente |
|---|---|---|---|---|
| 1 | estadio de la estenosis mitral | **no existía** | fila «Estadio (AHA/ACC 2020)» en la Evidencia | AHA/ACC 2020, Tabla 16, hoja 42, folio e113 |
| 2 | estadio de la insuficiencia mitral primaria | **no existía** | ídem, con C1 y C2 | Tabla 17, hoja 50, folio e121 |
| 3 | estadio de la insuficiencia mitral secundaria | **no existía** | ídem, con «C o D según la respuesta al tratamiento» | Tabla 18, hoja 57, folio e128 |
| 4 | estadio de la insuficiencia tricuspídea | **no existía** | ídem, **sin fila A** | Tabla 20, hoja 61, folio e132 |
| 5 | la válvula pulmonar | sin fila de estadio, sin decir por qué | lo dice: la guía no publica estadios para esa lesión | las cuatro tablas de arriba |
| 6 | la estenosis tricuspídea | ídem | lo dice en la nota del estadio de la insuficiencia | ídem |
| 7 | conclusión de pantalla de la estenosis subaórtica | «severa (ESC 2020)» + el criterio + la interpretación | «severa» y el hallazgo asociado | el criterio queda en `esub-grad` |
| 8 | conclusión de la supravalvular | ídem | ídem | el criterio queda en `easv-grad` |
| 9 | la respuesta tensional en la tarjeta de MCH | «la AHA/ACC la retiró explícitamente en 2020» | «no está en ninguno de los dos» | la edición 2020 no está en la biblioteca |
| 10 | el mensaje de lo que falta del Forrester | tres veces, una tapando los rótulos | dos; la del SVG se fue | — |

## La tanda PANT-6 (2026-11-03) — la columna «Symptoms» de las cinco tablas de estadios

**TODO ESTO SE LEYÓ EN IMAGEN** a 220–230 ppp, y **el folio se comprobó en el pie impreso de cada
hoja**, no se derivó de la regla. La regla de folio de esta guía es **folio = «e» + (índice
0-based del PDF + 72)**, o sea folio = «e» + (hoja 1-based + 71), que es la que este repositorio
ya tenía escrita; las cinco hojas la confirman.

**Documento:** Otto CM y cols., *2020 ACC/AHA Guideline for the Management of Patients With
Valvular Heart Disease*, **Circulation** 2021;143:e72-e227.

### Las cinco tablas, con su hoja, su folio impreso y lo que dice su columna de síntomas

| tabla | título | hoja | folio impreso | columna |
|---|---|---|---|---|
| 13 | Stages of AS | 20 | **e91** | «Symptoms» |
| 15 | Stages of Chronic AR | 34 | **e105** | «Symptoms» |
| 16 | Stages of MS | 42 | **e113** | «Symptoms» |
| 17 | Stages of Chronic Primary MR | 50 | **e121** | «Symptoms» |
| 18 | Stages of Chronic Secondary MR | 57 | **e128** | «Symptoms» |
| 20 | Stages of TR | 61 | **e132** | «Clinical Symptoms and Presentation» |

**Transcripción de lo que cada una enumera**, que es lo único que entró a los seis globos:

- **Tabla 13 (estenosis aórtica, folio e91).** En el estadio **D1** —alto gradiente— la columna
  lista: disnea de esfuerzo, disminución de la tolerancia al ejercicio o insuficiencia cardíaca,
  angina de esfuerzo, y síncope o presíncope de esfuerzo. En **D2** y **D3** —los dos de bajo
  gradiente— los nombra **sin** el calificativo de esfuerzo: insuficiencia cardíaca, angina, y
  síncope o presíncope. En el estadio **C1** —severo asintomático con fracción de eyección
  normal— la misma columna considera razonable la **prueba de esfuerzo** para confirmar el estado
  sintomático.
  ⚠️ **Son MÁS DE TRES, y el rótulo de la pregunta de la app nombra tres.** La diferencia se
  declara en el globo y **ningún corte se movió**.
- **Tabla 15 (insuficiencia aórtica, folio e105).** El estadio **D** queda definido por disnea de
  esfuerzo, angina o síntomas más severos de insuficiencia cardíaca. En el estadio **C** la misma
  columna considera razonable la prueba de esfuerzo para confirmar que el paciente está realmente
  asintomático.
- **Tabla 16 (estenosis mitral, folio e113).** El estadio sintomático queda definido por
  **disminución de la tolerancia al ejercicio** y **disnea de esfuerzo**. Son los **dos únicos**
  síntomas que esa tabla nombra.
- **Tabla 17 (insuficiencia mitral primaria, folio e121).** El estadio **D** queda definido por
  disminución de la tolerancia al ejercicio y disnea de esfuerzo. Los tres estadios anteriores
  figuran **sin ningún síntoma**.
- **Tabla 18 (insuficiencia mitral secundaria, folio e128).** ⚠️ **ACÁ LA DIFERENCIA NO ES DE
  REDACCIÓN SINO CLÍNICA, y es la que PANT-5 ya había declarado:** los **cuatro** estadios admiten
  síntomas. En los tres primeros la tabla dice que pueden estar presentes síntomas atribuibles a
  isquemia coronaria o a insuficiencia cardíaca **que responden** a la revascularización y al
  tratamiento médico apropiado. El estadio **D** queda definido porque los síntomas de
  insuficiencia cardíaca atribuibles a la insuficiencia mitral **PERSISTEN** aun después de la
  revascularización y de optimizar el tratamiento médico; la misma celda nombra la disminución de
  la tolerancia al ejercicio y la disnea de esfuerzo.
  **Por eso esa sección de la app pregunta los síntomas y el tratamiento médico optimizado por
  separado.**
- **Tabla 20 (insuficiencia tricuspídea, folio e132).** El estadio sintomático queda definido por
  **disnea de esfuerzo, fatiga, ascitis y edema** — son cuatro.
  ⚠️ **Y SU COLUMNA NO ES SÓLO DE SÍNTOMAS:** se titula «Clinical Symptoms and Presentation», y en
  el estadio asintomático y en el sintomático lista además la **presión venosa elevada**, que es un
  hallazgo del examen y no un síntoma. Lo que separa los dos estadios son los cuatro de arriba.

### Lo que la ESC/EACTS 2025 dice de lo mismo

**No los define en ninguna de las cinco válvulas**: sus filas de intervención hablan del paciente
«sintomático» sin enumerar cuáles. En la **estenosis mitral** los cuenta entre los factores
clínicos del enunciado de severidad —junto con el riesgo tromboembólico alto y la descompensación
hemodinámica—, **también sin definirlos** (Recommendation Table 8, PDF 48, folio 4682; el
enunciado de severidad en el folio 4680). En la **insuficiencia mitral secundaria** sus filas
hablan de clase funcional II a IV y evalúan la severidad **después** de optimizar el tratamiento
médico, sin enumerar qué síntomas cuentan.

### La regla que esto sigue, y por qué no se resuelve la diferencia

**Discrepancia entre la fuente y la app, o entre dos fuentes: no se corrige — se muestra y la
decide quien informa.** Los seis globos dicen las dos cosas —qué enumera la guía que usa estadios
y que la otra no enumera— y cierran con «Qué hace esta aplicación: no resuelve la diferencia y no
mueve ningún corte. "Sin dato" no cuenta como "No"». **Ningún umbral, ningún corte y ninguna clase
se movió en esta tanda.**

⚠️ **Y NINGUNA DE LAS CINCO TABLAS SE PUDO LEER CON EXTRACCIÓN DE TEXTO:** son tablas de celdas con
viñetas dentro de cada celda, y el texto plano las devuelve en un orden que no respeta la columna,
así que una celda del estadio D puede salir pegada a la del C. **Se renderizó la hoja y se leyó la
imagen**, columna por columna, que es lo que este archivo manda.

## Cambios de evidencia

| # | qué | antes | ahora | fuente |
|---|---|---|---|---|
| 1 | pregunta de síntomas en la estenosis mitral | existía, pero **sólo con etiología reumática o sin consignar** | existe **con cualquier etiología** | AHA/ACC 2020, Tabla 16, hoja 42, folio e113 |
| 2 | ⓘ de esa pregunta | **no existía** | los dos síntomas de la tabla y que la ESC no los define | ídem |
| 3 | ⓘ de síntomas de la insuficiencia aórtica | **no existía** | los tres de la tabla + la prueba de esfuerzo del estadio C | Tabla 15, hoja 34, folio e105 |
| 4 | ⓘ de síntomas de la estenosis aórtica | **no existía** | los cuatro de D1, los tres de D2/D3 y la prueba de esfuerzo de C1 | Tabla 13, hoja 20, folio e91 |
| 5 | ⓘ de síntomas de la insuficiencia mitral primaria | **no existía** | los dos de la tabla, y que los tres estadios anteriores no nombran ninguno | Tabla 17, hoja 50, folio e121 |
| 6 | ⓘ de síntomas de la insuficiencia mitral secundaria | **no existía** | que los cuatro estadios los admiten y que el D es el que **persiste** tras el tratamiento | Tabla 18, hoja 57, folio e128 |
| 7 | ⓘ de síntomas de la insuficiencia tricuspídea | **no existía** | los cuatro, y que su columna incluye además un hallazgo del examen | Tabla 20, hoja 61, folio e132 |
| 8 | el estadio en las seis secciones con molde | fila en la lista de preguntas | **franja ámbar arriba**, al lado de la categoría | los mismos folios |
| 9 | la frase de dato faltante del Forrester | en el informe, en la hoja del PDF y en la diapositiva | **sólo en la pantalla** | — (cierra lo que PANT-5 dejó parado en P5-b) |

---

## La tanda PANT-7 (2026-11-03 y 04) — el índice de Tei, el signo 60/60 y los grados del tiempo de aceleración

Todo lo de esta sección se leyó **en imagen**, con el folio **comprobado en el pie impreso** de
cada hoja. Lo que no se pudo leer así no se escribió en la aplicación.

### Los CUATRO documentos y sus OCHO ubicaciones, con su folio comprobado

Son cuatro documentos distintos —la ASE 2025 de corazón derecho, Lang 2015, la ESC 2019 de
tromboembolia pulmonar en su edición inglesa y la ESC/ERS 2022 de hipertensión pulmonar— leídos
en ocho hojas:

| documento | ubicación | pie impreso | para qué |
|---|---|---|---|
| **ASE 2025 de corazón derecho** (Mukherjee) | hoja 18 | «158 Mukherjee, M et al» | la fórmula del índice de Tei y el significado de cada intervalo |
| ídem | hoja 19 | «Mukherjee, M et al 159» | el recuadro con los cortes por método |
| ídem, **Tabla 1** | hoja 5 | «145» | los cuatro grados por Doppler tisular y por pulsado; el tronco de la arteria pulmonar y los tres diámetros del tracto de salida del VD |
| ídem | hoja 17 | «157» | el índice es menos confiable con frecuencia cardíaca < 60 o > 100 lpm |
| **Lang 2015**, traducción al español de la biblioteca, apartado 8.1 | hoja 23 | «23» | los cortes de disfunción por el índice de Tei. **En ese documento folio = hoja.** |
| **ESC 2019 de tromboembolia pulmonar, EDICIÓN INGLESA**, apartado 4.9 | hoja 15 | «557» | las dos condiciones del signo 60/60 y el ~12 % de los TEP no seleccionados |
| ídem, **Figura 3, panel E** | hoja 16 | «558» | la muesca mesosistólica y el gradiente «ligeramente elevado» |
| **ESC/ERS 2022 de hipertensión pulmonar**, traducción al español, **Tabla 10** | hoja 29 | «28» | la muesca mesosistólica como signo de probabilidad; el corte de 25 mm del tronco y el cociente tronco / raíz aórtica |

### El índice de Tei — lo verificado

- **Los cortes por método, con sus cuatro grados** (Tabla 1 de la ASE 2025, columna de Doppler
  **tisular**, que es la que la app aplica y **no se movió**): normal por debajo de 0,55, leve
  hasta 0,62, moderado hasta 0,70 y severo desde 0,70. Por Doppler **pulsado**: 0,40, 0,49 y 0,57.
- **Las dos guías difieren y la diferencia se muestra, con la más nueva primero:** Lang 2015 marca
  disfunción por encima de **0,43** por pulsado y de **0,54** por tisular.
- ⚠️ **La propia fuente se contradice en la UNIDAD, y el globo lo dice:** el cuerpo del folio 158
  declara el índice **adimensional** y el recuadro del folio 159 escribe «<0.40 ms» y «<0.55 ms»,
  con una unidad que un cociente no tiene.
- **Las limitaciones**, verificadas: la precarga y la congestión derecha alargan los dos tiempos
  isovolumétricos y suben el índice; la hipertensión pulmonar y la poscarga también, y con
  independencia de la función sistólica; la insuficiencia tricuspídea severa acorta la relajación
  isovolumétrica sin tocar la contracción; una presión auricular derecha alta puede dar un índice
  falsamente bajo; y con intervalos R-R variables el tiempo de eyección y el de cierre-apertura
  varían.
- ⚠️ **SIN valor normal del Tei del ventrículo IZQUIERDO:** ninguna fuente de la biblioteca lo
  trae, censado. No se escribió nada.

### El signo 60/60 — lo verificado

- **Las dos condiciones**, en el apartado 4.9 (folio 557): tiempo de aceleración pulmonar por
  debajo de 60 ms **y** gradiente máximo tricuspídeo por debajo de 60 mmHg.
- **Su frecuencia:** ~12 % de los TEP no seleccionados, contra el 20 % del signo de McConnell.
- ⚠️ **El texto y la figura no dicen lo mismo, y la diferencia se muestra y no se resuelve:** la
  Figura 3, panel E (folio 558) agrega la **muesca mesosistólica** y describe el gradiente como
  «ligeramente elevado».
- **Censado:** ni la AHA/ACC 2026 de tromboembolia pulmonar ni la ASE 2025 de corazón derecho lo
  nombran. Por eso la ficha nueva lleva **una guía por ficha**, que es la convención del registro.
- **Sin conducta y sin la palabra «positivo»**, que es la regla fija de la casa.

### Los grados del tiempo de aceleración pulmonar

De la Tabla 1 de la ASE 2025 (hoja 5, folio 145): **normal > 105 ms, leve ≥ 80, moderada ≥ 60,
severa** por debajo de 60. ⚠️ **El corte de arriba se nombra «105» y no «106»**: con el piso de la
banda normal y `op:'>'` sale 106, así que se nombra por el **techo** de la banda leve, que es como
la guía lo escribe. **`UMBRAL_TAP_HTP` sigue valiendo 105** y `vdTapCat` no se tocó: son dos
preguntas sobre el mismo número.

### Lo que quedó LEÍDO Y VERIFICADO pero NO aplicado (punto 10a)

El punto 10a no se hizo —ninguna línea de la app se tocó por él— y queda en
`docs/PENDIENTES.md`. **Para que la próxima tanda no lo relea**, esto ya está verificado en
imagen con su folio comprobado en el pie impreso:

- **Tronco de la arteria pulmonar** (ASE 2025, Tabla 1, hoja 5, folio 145): normal ≤ 2,5 cm; leve
  > 2,5 a 3,0; moderado > 3,0 a 3,5; severo > 3,5.
- **Tracto de salida del VD**, los tres diámetros, cada uno con sus tres grados (misma tabla): eje
  largo < 3,3; eje corto proximal < 3,4; eje corto distal < 2,9.
- **ESC/ERS 2022** (hoja 29, folio 28): el corte de **25 mm** del tronco y el cociente tronco /
  raíz aórtica.

Lo que **falta** leer para cerrarlo: la **Tabla 2** y las hojas 10 y 11 de la ASE 2025, y las
hojas 18 y 20 de Lang 2015 —las ramas de la arteria pulmonar—.

### Lo que esta tanda retiró del papel, y dónde sigue estando

| qué | de dónde salió | dónde sigue |
|---|---|---|
| la línea de corrido de los bordes de la CIA | hoja avanzada del PDF | los cinco valores, **dentro de su sector** del diagrama; la dirección y el Qp/Qs, en el centro |
| «borde mínimo» y «Qp/Qs» de esa línea | ídem | el borde mínimo es **derivado** de los cinco valores; el Qp/Qs, en el centro del diagrama |
| «vel. del jet» de esa línea | ídem | **entra como «Velocidad pico del jet N m/s» sólo cuando el párrafo de la CIA no se emite** — ningún número medido desaparece |
| «Perfil de Forrester (estimado por eco): **no determinable**» | informe, hoja del PDF (×6) | con el dato resuelto la línea **vuelve**, idéntica |
| «Perfil hemodinámico (estimado por eco): **no determinable**» | ídem | ídem |
| el rótulo «PAPs» | cuatro emisores de papel | **«PSAP»**, el mismo valor |

### Cambios de evidencia

| qué | antes | después |
|---|---|---|
| globo del índice de Tei | no existía | `VINFO['vd-tei']`, con los cortes por método y sus cuatro grados, las dos guías y las limitaciones |
| globo del signo 60/60 | no existía | `VINFO['tep-6060']`, con las dos condiciones, el ~12 % y la muesca mesosistólica |
| `FUN-VD-006` (índice de Tei) | sin grados | los **cuatro** grados y la nota de la frecuencia cardíaca < 60 o > 100 lpm |
| `FUN-VD-009` | no existía | signo 60/60 — ESC 2019 inglesa, folios 557 y 558 |
| `FUN-VD-010` | no existía | muesca mesosistólica — ESC/ERS 2022, Tabla 10, folio 28 |
| barra del tiempo de aceleración | 3 rectángulos, un corte («105 ms») | **5 rectángulos, tres cortes** («60 ms · 80 ms · 105 ms») y una nota de dos renglones |
| `ASE25_T1.vd_tap` | no existía | normal > 105, leve ≥ 80, moderada ≥ 60, severa |
| registro de globos | 120 claves | **122** |
| mapeo a Referencias (`VINFO_REF`) | 48 entradas | **50** |
| **ningún corte, umbral, clase ni nivel se movió** | — | verificado uno por uno |

---

## La tanda PANT-8 (2026-11-04)

Todo lo que sigue se leyó **EN IMAGEN**, con el **folio comprobado en el pie impreso** de cada
hoja. Nada se parafrasea de memoria y ninguna frase se copia del original.

### Reglas de folio comprobadas en esta tanda

| documento | regla | comprobada en |
|---|---|---|
| ESC/EACTS 2025 de valvulopatías (`ehaf194`, edición publicada de 102 hojas) | folio = hoja + 4634 | hojas 29→4663, 32→4666, 34→4668, 35→4669, 36→4670, 63→4697, 66→4700 |
| ASE 2025 de estandarización del informe (Taub, *JASE* 2025;38(9)) | folio impreso | hoja 5 → **739** |
| ASE 2025 de corazón derecho (Mukherjee) | folio = hoja + 140 | hojas 5→145, 9→149, 11→151 |
| Lang 2015 de cuantificación de cámaras, **traducción al español** | folio = hoja | hoja 27 → **27** |
| ESC 2020 de congénitas del adulto (Baumgartner), edición **inglesa** | folio = hoja + 562 | hojas 29→591, 46→**608** |

⚠️ **EL ARCHIVO DE LA ESC/EACTS 2025 QUE SE USÓ ES EL PUBLICADO Y NO EL PREPRINT.** La biblioteca
tiene dos PDF de 102 hojas: el que lleva el folio impreso en el pie —4668 en la hoja 34— y uno
cuyo pie numera 1 a 102, que es el *advance article*. **Se cita del primero.**

### El puntaje de calcio de la válvula aórtica — ESC/EACTS 2025, hoja 29, folio 4663

> Por encima de **2000 unidades Agatston en el varón** y de **1200 en la mujer**: estenosis
> aórtica severa, con sensibilidad y especificidad cercanas al **85 %**. Umbrales más
> específicos: por encima de **3000** en el varón y de **1600** en la mujer. La estenosis severa
> es **poco probable** por debajo de **1600** en el varón y de **800** en la mujer. Hace falta
> interpretarlo con cautela en la válvula **bicúspide**, en la **amiloidosis** concomitante y en
> la estenosis predominantemente **fibrótica** —posreumática, por radiación e inflamatoria—,
> donde puede haber estenosis severa sin calcificación pronunciada.

La misma hoja, apartado de planificación del procedimiento: la **tomografía** es la herramienta de
elección para evaluar la anatomía valvular, incluido el tamaño del anillo, las dimensiones de la
raíz y de la aorta ascendente, y **la extensión y la distribución de la calcificación de la
válvula y del tracto de salida**, más la distancia de los ostios coronarios al plano anular.

⚠️ **UNA PREMISA DE LA ORDEN NO SE REPRODUCE, Y ESTÁ MEDIDA.** La orden sitúa esos cortes en «la
nota al pie de la **Figura 7**, hoja 32, folio 4666». La hoja 32 **no contiene la cadena
«calcific» ni una sola vez**: su Figura 7 es la de la indicación de intervención (TAVI Clase I /
SAVR Clase I). Los dos cortes sí aparecen en una figura, pero es la **FIGURA 6** de la **hoja 30 =
folio 4664**, «Integrative imaging assessment of patients with aortic stenosis», donde
`AVCS >1200 AU (female) >2000 AU (male)` es un nodo del árbol que lleva a «Severe AS». Y en
ninguno de los dos lugares la guía rotula eso «calcificación severa»: lo que rotula es **estenosis
severa**.

### La ASE desaconseja graduar la calcificación — Tabla 1, hoja 5, folio 739

De la tabla «Stylistic dos and don'ts», tercera fila:

| columna | contenido (parafraseado) |
|---|---|
| **Do** | usar la terminología y la graduación que la guía define cuando existen, y terminología propia del laboratorio cuando no hay una nomenclatura universal |
| **Don't** | graduar una entidad cuando los grados **no existen** en las guías vigentes |
| **Ejemplo — Discouraged** | «mild, moderate, or severe aortic valve calcification» — **salvo que el laboratorio tenga su propia definición interna** |

⚠️ **LA LIGADURA «fi» ES UNA TRAMPA DE MÉTODO Y ME HIZO DECLARAR FALSA UNA PREMISA VERDADERA.**
Ese PDF escribe «calciﬁcation» con la ligadura **U+FB01**, así que buscar la cadena `calcifi`
devolvió **cero** en los tres archivos de la carpeta y concluí que la frase no existía. Leída en
imagen, la tabla la dice palabra por palabra. Es la hermana del guión de fin de línea que este
archivo ya documenta, y es exactamente por lo que la casa manda leer en imagen. **El censo se
rehízo normalizando ligaduras.**

### El censo: ninguna fuente gradúa la calcificación aórtica

Barridos los **246 PDF** de la biblioteca, normalizando ligaduras y des-hifenando el fin de línea,
con **control positivo** —«aortic valve» aparece en **153 de los 246**—. **Veinticinco**
coincidencias, y ninguna es una clasificación con grados de la calcificación de la válvula
aórtica:

| qué apareció | dónde | qué es |
|---|---|---|
| «severe valve calcification» como criterio | ESC/EACTS 2025 (folio 4670), ESC 2020 de congénitas, AHA/ACC 2020 | el término **se usa** y **no se define** con grados |
| «mild, moderate, or severe aortic valve calcification» | ASE 2025 de estandarización, folio 739 | la **desaconseja** |
| puntaje de calcio > 1300 AU en la mujer | Manzo R y cols., *Diagnostics* **2023**;13:2527 | **revisión**, no guía: discrepa con el 1200 de la guía de 2025 |
| «calcification grade 1/2/3» | JAH3-8-e012031 | es el score de **Cormier** de la válvula **MITRAL** en comisurotomía percutánea |

### La elección entre TAVI y cirugía — ESC/EACTS 2025

**Hoja 34, folio 4668** — los factores anatómicos y técnicos que llevaron a excluir pacientes de
los ensayos que compararon TAVI con cirugía (Figura 9), todos **cualitativos**:

- dimensiones anulares fuera de lo que admiten los dispositivos disponibles;
- **calcificaciones excesivas o voluminosas** del anillo o del tracto de salida, que aumentan el
  riesgo de fuga paravalvular y de rotura anular;
- riesgo aumentado de obstrucción coronaria.

Y sobre la válvula bicúspide, en la misma hoja: suma complejidad al TAVI por la **calcificación
asimétrica** de los velos y la forma **elíptica** del anillo, más la falta de estandarización del
tamaño de la prótesis; la **calcificación marcada de los velos, sobre todo junto con un rafe
calcificado**, se asocia a más riesgo de lesión de la raíz, fuga paravalvular y mortalidad.

**Hoja 36, folio 4670** — tres recomendaciones leídas en imagen en su tabla, con su clase y su
nivel en la columna de color:

| recomendación | clase | nivel |
|---|---|---|
| TAVI en pacientes de **70 años o más** con estenosis de válvula **tricúspide**, si la anatomía es adecuada | **I** | **A** |
| Cirugía en menores de 70 años, si el riesgo quirúrgico es bajo | I | B |
| TAVI **puede considerarse** en la estenosis de válvula **bicúspide** severa, en pacientes con riesgo quirúrgico aumentado y anatomía adecuada | **IIb** | **B** |

**Hoja 66, folio 4700** — el valve-in-valve:

| recomendación | clase | nivel |
|---|---|---|
| Valve-in-valve transfemoral en **posición aórtica**, en disfunción significativa de una **bioprótesis**, con riesgo quirúrgico intermedio o alto y anatomía y prótesis adecuadas, evaluado por el Heart Team | **IIa** | **B** |
| Valve-in-valve transvenoso mitral o tricuspídeo, riesgo intermedio o alto, anatomía adecuada | IIa | B |
| **Falla de prótesis MECÁNICA**: **reoperación** en el paciente sintomático con disfunción no atribuible a trombosis | **I** | **C** |

⚠️ **PARA LA PRÓTESIS MECÁNICA LA GUÍA NO OFRECE VALVE-IN-VALVE: PRESCRIBE REOPERACIÓN.** La
orden decía «las guías no lo nombran»; medido, el caso sí está tratado y lo que indica es otra
cosa.

### El tronco y las ramas de la arteria pulmonar, y el tracto de salida del VD — ASE 2025

**Tabla 1, hoja 5, folio 145** (leída en imagen):

| parámetro | normal | leve | moderado | severo |
|---|---|---|---|---|
| **PA, cm** (tronco) | ≤ 2,5 | > 2,5 a ≤ 3,0 | > 3,0 a ≤ 3,5 | > 3,5 |
| RVOT PLAX, cm | < 3,3 | ≥ 3,3 a ≤ 3,5 | > 3,5 a ≤ 3,9 | > 3,9 |
| RVOT PSAX proximal, cm | < 3,4 | ≥ 3,4 a ≤ 3,8 | > 3,8 a ≤ 4,1 | > 4,1 |
| RVOT PSAX distal, cm | < 2,9 | ≥ 2,9 a ≤ 3,0 | > 3,0 a ≤ 3,3 | > 3,3 |

⚠️ **LA FILA DEL TRONCO SE LLAMA «PA, cm»**: buscar «pulmonary artery» en esa hoja encuentra sólo
la lista de abreviaturas del pie.

**Tabla 2, hoja 9, folio 149** — los sitios de medida:

- **Tracto de salida proximal**: en telediástole, en eje largo —de la pared libre al tabique, por
  delante de la válvula aórtica, y en ese plano se lo llama RVIDD— o en eje corto —de la pared
  libre a la pared aórtica anterior, por encima de la válvula aórtica, perpendicular a la
  cavidad—. **Las mediciones del tracto de salida pueden diferir hasta un 40 % entre planos.**
- **Tracto de salida distal**: desde la vista de eje corto de la bifurcación, de la pared aórtica
  lateral a la pared libre del tracto, justo por delante del anillo pulmonar, en telediástole.
  La propia guía lo señala como **el menos variable**.
- **Arteria pulmonar**: las dimensiones se miden desde la vista de eje corto de la bifurcación, en
  telediástole. El **tronco**, a mitad de camino entre el **anillo pulmonar** y la bifurcación.
  Las **ramas derecha e izquierda**, en su **porción proximal**, también en telediástole.

**Texto de la arteria pulmonar, hoja 10, folio 150:**

- se evalúa desde el eje corto a la altura de la válvula aórtica, angulando hacia arriba hasta ver
  el tronco y la bifurcación proximal; el diámetro se mide en telediástole a mitad de camino entre
  la **válvula** pulmonar y la bifurcación (la Tabla 2 dice «anillo»: las dos redacciones conviven
  en el mismo documento);
- un diámetro telediastólico **por encima de 25 mm** por ecocardiografía bidimensional es
  **anormal**;
- por **tomografía** el valor normativo es del diámetro **sistólico**: **29 mm** en el varón y
  **27 mm** en la mujer; por **resonancia**, de **21 a 33 mm** en el varón y de **19 a 31** en la
  mujer. La guía pide tener en cuenta que la variabilidad entre técnicas viene del momento del
  ciclo en que se mide;
- un cociente **tronco / aorta ascendente ≥ 1** identifica hipertensión pulmonar con
  **sensibilidad 84,3 %** y **especificidad 83,9 %**;
- un tronco dilatado es un hallazgo **inespecífico**: aparece en la hipertensión pulmonar de
  cualquier grupo, en la enfermedad pulmonar crónica, en las enfermedades del tejido conectivo
  —Marfan, Ehlers-Danlos—, en la embolia pulmonar aguda y crónica y en las cardiopatías
  congénitas;
- por vía transesofágica hay varias vistas que permiten evaluar el tronco **y sus ramas
  principales**.

⚠️ **PARA LAS RAMAS LA GUÍA DA EL SITIO Y NO UN VALOR NORMAL.** La Tabla 1, que es la que publica
los grados, tiene **una sola fila** de arteria pulmonar —la del tronco— y **ninguna** de las
ramas. No se inventó ninguno.

### El tracto de salida del VD en la guía de 2015 — Lang, Tabla 8, hoja 27, folio 27

| parámetro | media ± DE | rango normal |
|---|---|---|
| Diámetro TSVD en eje largo (mm) | 25 ± 2,5 | **20 a 30** |
| Diámetro proximal TSVD (mm) | 28 ± 3,5 | **21 a 35** |
| Diámetro distal TSVD (mm) | 22 ± 2,5 | **17 a 27** |

⚠️ **ESA TABLA NO ESTÁ EN LA CAPA DE TEXTO DEL PDF: ES UNA IMAGEN.** Extraer texto devuelve su
título y su nota al pie **sin un solo número**. Hubo que renderizarla, que es lo que este archivo
ya documenta para Baumgartner 2009 y Wilkins 1988.
⚠️ **EN LA BIBLIOTECA SÓLO ESTÁ LA TRADUCCIÓN AL ESPAÑOL** de esta guía, censado por contenido.
La advertencia de esta casa sobre las traducciones que omiten palabras vale también acá.

**LA DIFERENCIA ENTRE LAS DOS GUÍAS SE MUESTRA Y NO SE RESUELVE, con la más nueva primero:** los
techos de normalidad del tracto de salida son **33, 34 y 29 mm** en la de 2025 y **30, 35 y 27** en
la de 2015. Y la de 2015 publica además un **piso** del rango normal, que la de 2025 no tiene.

**Y un renglón que la orden pide:** fuera del tracto de salida, **ninguna de las dos guías publica
un diámetro del ventrículo derecho en eje corto**. Los tres que publican —basal, medio y
longitudinal— son de la vista apical de cuatro cámaras, verificado en las dos tablas.

### Qué síntomas cuentan en la estenosis pulmonar — ESC 2020, apartado 4.8.2, hoja 46, folio 608

La guía **sí** los enumera, y los enumera **por nivel de la obstrucción**, que es justo la otra
pregunta que esa sección del panel hace:

| nivel | qué dice |
|---|---|
| **Valvular** | la estenosis leve y la moderada suelen ser asintomáticas; la **severa** puede presentarse con **disnea y capacidad de ejercicio reducida**, y el pronóstico es peor |
| **Subinfundibular / infundibular** | el adulto con ventrículo derecho de doble cámara puede estar asintomático o presentar **disnea, molestia torácica, mareo o síncope durante el esfuerzo** |
| **Supravalvular** | asintomático, o **disnea y capacidad de ejercicio reducida**; suele reconocerse en el contexto de ciertos síndromes o al estudiar una sospecha de hipertensión pulmonar |

⚠️ **ES LA DIFERENCIA CON LOS SEIS GLOBOS DE SÍNTOMAS ANTERIORES**, donde quien los nombraba era
la AHA/ACC y la ESC decía «sintomático» a secas. Y acá **no hay dos fuentes que comparar**: la
ESC/EACTS 2025 de valvulopatías **no cubre esta lesión**, censado por la propia sección del panel.

### Cambios de evidencia

| qué | antes | ahora | dónde | por qué |
|---|---|---|---|---|
| criterio de la calcificación aórtica | sin declarar | globo `tavi-calc` | pantalla de TAVI | la pregunta del médico |
| puntaje de calcio por sexo | no estaba | 2000 / 1200, 3000 / 1600, 1600 / 800 | ese globo | ESC/EACTS 2025, folio 4663 |
| la ASE desaconseja graduar | no estaba | lo dice el globo | ese globo | ASE 2025, folio 739 |
| discrepancia 1200 / 1300 en la mujer | no estaba | se muestra sin resolver | ese globo | guía 2025 contra revisión 2023 |
| tronco de la AP, cuatro grados | no estaba | ≤2,5 / >2,5-3,0 / >3,0-3,5 / >3,5 | Referencias, VD | ASE 2025, folio 145 |
| tronco, sitio de medida y corte de 25 mm | no estaba | lo dice la ficha | Referencias, VD | ASE 2025, folios 149 y 150 |
| cociente tronco / aorta ≥ 1 con su rendimiento | no estaba | 84,3 % y 83,9 % | Referencias, VD | ASE 2025, folio 150 |
| ramas de la AP | no estaba | **sin valor normal publicado** | Referencias, VD | ASE 2025, folios 149 y 150 |
| los tres TSVD, cuatro grados cada uno | no estaba | tres filas × cuatro | Referencias, VD | ASE 2025, folio 145 |
| el aviso del 40 % entre planos | no estaba | lo dice la ficha | Referencias, VD | ASE 2025, folio 149 |
| los tres TSVD de la guía de 2015 | no estaba | media ± DE y rango | Referencias, VD | Lang 2015, folio 27 |
| síntomas de la estenosis pulmonar | no estaba | globo `epsintomas`, por nivel | panel de Evidencia | ESC 2020, folio 608 |
| TAVI en bicúspide | no estaba | **IIb · B**, sólo reportado | este archivo | ESC/EACTS 2025, folio 4670 |
| TAVI en trivalva ≥ 70 años | no estaba | **I · A**, sólo reportado | este archivo | ídem |
| valve-in-valve en bioprótesis | no estaba | **IIa · B**, sólo reportado | este archivo | ESC/EACTS 2025, folio 4700 |
| prótesis mecánica | «no la nombran» | **reoperación I · C** | este archivo | ídem — la premisa se corrige |

**Ningún corte, ningún umbral y ninguna opción de la aplicación se movieron por esta lectura.**
## La tanda PANT-10 — notas de trabajo (2026-11-04)

Los diecisiete textos de congénitas contra las hojas de las guías, y la Evidencia de cinco
lesiones: defecto del septo auriculoventricular, anomalía de Ebstein, circulación de Fontan,
conexión venosa pulmonar anómala parcial y síndrome de Eisenmenger.

### Las reglas de folio, comprobadas en el pie impreso

Ninguna se dio por buena: cada una se verificó abriendo la hoja y leyendo el número impreso.

| Documento | Regla | Hojas donde se comprobó |
|---|---|---|
| **ACC/AHA 2025** de cardiopatías congénitas del adulto — Gurvitz M y col., *Circulation* 2026;153:e115-e251. Archivo `gurvitz-et-al-...-a.pdf`, 137 hojas | folio = **e(hoja + 114)** | 1→e115 · 8→e122 · 42→e156 · 43→e157 · 60→e174 · 92→e206 · 95→e209 · 97→e211 |
| **ESC 2020** de cardiopatías congénitas del adulto, edición **inglesa**. Archivo `ESC congenitos en ingles 2020.pdf`, 84 hojas | folio = **hoja + 562** | 13→575 · 24→586 · 33→595 · 35→597 · 48→610 · 49→611 · 65→627 |
| **Celermajer DS y col.**, *J Am Coll Cardiol* 1992;19:1041-6, 6 hojas | folio = **1040 + hoja** | 1→1041 · 2→1042 · 3→1043 · 5→1045 |
| **Rychik J y col.**, *Circulation* 2019;140:e234-e284, 51 hojas | folio = **e(233 + hoja)** | 1→e234 · 8→e241 |
| **ESC 2025 de embarazo** — De Backer J y col. Archivo `DeBacker_2025_ESC_Embarazo.pdf`, 107 hojas | folio = **hoja + 4461** | 16→4477 · 46→4507 · 47→4508 · 48→4509 |
| **ESC/ERS 2022 de hipertensión pulmonar** — Humbert M y col., versión en **español** de la SEC, 129 hojas | folio = **hoja − 1** | 67→66 |

⚠️ **LA DE LA ESC/ERS 2022 ES LA ÚNICA QUE NO SIGUE EL PATRÓN DE SUMA**: su folio impreso es
menor que el número de hoja, y por eso la orden de la tanda lo advierte.

### Dos cosas del nombre de los archivos, anotadas porque engañan

⚠️ **`celermajer-et-al-2010-outcome-in-neonates-with-ebstein-s-anomaly.pdf` NO es de 2010.** Sus
seis hojas dicen, en el encabezado de cada una, «JACC Vol. 19, No. 5 · April 1992:1041-6», y la
primera remata con «©1992 by the American College of Cardiology». **El artículo es de 1992** y
así se cita. El nombre del archivo está mal.

⚠️ **`rychik-et-al-2019-...` NO es una guía de práctica**: es una **declaración científica** de la
American Heart Association («a Scientific Statement From the American Heart Association», en su
propio título). En todo texto que la cite, la aplicación lo dice con esas palabras.

⚠️ **Y la ACC/AHA se llama «2025» pero se publicó en 2026**: su propio encabezado dice
«2025 ACC/AHA/HRS/ISACHD/SCAI Guideline…» y su pie, «*Circulation*. 2026;153:e115-e251 ·
February 24, 2026». La aplicación la llama **ACC/AHA 2025**, que es correcto. Hay **dos copias**
en la carpeta 08; se usó la que **no** termina en `-2`.

### Los censos, con su control positivo

| Qué se buscó | Dónde | Resultado | Control positivo |
|---|---|---|---|
| «aortopulmonary window» | ESC 2020, 84 hojas | **0** — sus 4 apariciones de «aortopulmonary» son referencias bibliográficas sobre colaterales y shunts, en las hojas 81 y 82 | «ebstein» ×28 |
| «aortopulmonary window» | ACC/AHA 2025, 137 hojas | **1**, hoja 8, folio e122, en la tabla de cambios, dentro de una recomendación de bosentán para Eisenmenger | — |
| «kappa», «κ», «0.39», «magnetic resonance», «overestimat», «mri» | Celermajer 1992, 6 hojas | **0** en todas | «ebstein» ×23 |
| «kappa» y «κ» | **248 PDF de la biblioteca entera**; 48 nombran Ebstein | **0** en los 48 | los 48 se listan con su conteo de «ebstein» |
| «syncop» | ACC/AHA 2025, hojas 93 a 98 (Eisenmenger) | **0** en las seis | — |
| «syncop» | ESC 2020, hojas 21 a 28 (Eisenmenger) | **0** en las ocho | — |
| «síncope» (sin diacríticos) | ESC/ERS 2022 de hipertensión pulmonar | **16**, y en la hoja 42, folio 41, está en la **tabla de evaluación de riesgo** de la HAP: «no síncope / síncope ocasional / síncope repetido» | — |

⚠️ **Todos los censos normalizan la ligadura «fi»** y el guión de fin de línea antes de buscar.

### Lo que cada hoja dice, transcrito

**ACC/AHA 2025, hoja 43, folio e157 — defecto del septo auriculoventricular.** Recomendación 4,
Clase 1 · Nivel B-NR: en el DSAV reparado con **a)** regurgitación severa de la válvula
auriculoventricular izquierda sintomática o **b)** la misma asintomática con dilatación del
ventrículo izquierdo (**diámetro telesistólico ≥40 mm**) o disfunción sistólica (**fracción de
eyección <60 %**), la cirugía valvular está recomendada. Recomendación 5, Clase 1 · Nivel C-LD:
sin reparar o con cortocircuito residual, con **Qp:Qs ≥1,5** y/o dilatación auricular o
ventricular significativa o progresiva **sin hipertensión arterial pulmonar (resistencia ≤2
unidades Wood)**, el cierre está recomendado. Recomendación 6, Clase 2a · Nivel C-EO: lo mismo
con **resistencia >2 y <5 unidades Wood**. Recomendación 8, Clase 3: Daño · Nivel C-LD: con
fisiología de Eisenmenger o **resistencia >10 unidades Wood**, el cierre no debe realizarse. **El
tramo de 5 a 10 unidades Wood no tiene recomendación propia.** Su sinopsis describe los tres
tipos: el **parcial** tiene sólo componente auricular; el **completo** no tiene fusión de los
velos puente y da un defecto único auricular y ventricular; el **transicional** tiene **dos
orificios auriculoventriculares funcionales y una comunicación interventricular restrictiva por
presión**. Y: «**la regurgitación de la válvula auriculoventricular izquierda es la causa más
frecuente de reoperación; la obstrucción del tracto de salida es la segunda**».

**ESC 2020, hoja 35, folio 597 — misma lesión.** DSAV completo: la reparación **no se recomienda**
con fisiología de Eisenmenger ni con hipertensión arterial pulmonar (**resistencia ≥5 unidades
Wood**) que se presenta con desaturación en el ejercicio, **III · C**; su nota al pie c aclara que
hay pocos datos para un corte preciso y que, por experiencia clínica, correspondería a una caída
de la saturación arterial **por debajo del 90 %**. DSAV parcial con **sobrecarga significativa de
volumen del ventrículo derecho**: cierre quirúrgico **I · C**. Regurgitación auriculoventricular
**moderada a severa sintomática**: cirugía, preferentemente reparación, **I · C**. Asintomático
con regurgitación izquierda severa: cirugía cuando el **diámetro telesistólico ≥45 mm y/o la
fracción de eyección ≤60 %**, **I · C**. Con función preservada, alta probabilidad de reparación y
bajo riesgo: **IIa · C** si hay **fibrilación auricular o presión sistólica pulmonar >50 mmHg**.

**ESC 2020, hoja 33, folio 595.** «Most complete AVSDs occur in Down syndrome patients (**>75 %**),
and most partial AVSDs occur in non-Down syndrome patients (>90 %).» **La hoja no restringe esa
cifra al adulto.** Y el parcial «usually has a defect only at the atrial level (primum ASD) or,
**in rare cases, only at the ventricular level**».

**ESC 2020, hoja 34, folio 596.** «Cardiac catheterization is required in case of non-invasive
signs of PAP elevation (**calculated systolic PAP >40 mmHg** or indirect signs when PAP cannot be
estimated) to determine PVR.»

**Celermajer 1992 — las cuatro hojas que importan.** Hoja 1, folio 1041: serie de **50 pacientes**
con anomalía de Ebstein neonatal vistos entre **1961 y 1990** en un solo centro; 88 % se presentó
en los primeros tres días de vida y la cianosis fue la presentación más frecuente (80 %); nueve
murieron en el período neonatal y hubo quince muertes tardías; supervivencia actuarial a 10 años
**61 %**; «in a multivariate analysis…, echocardiographic grade of severity was the **best
independent predictor of death**». Hoja 2, folio 1042: el índice es la razón entre el **área
combinada de la aurícula derecha y del ventrículo derecho atrializado** y el **área combinada del
ventrículo derecho funcional, la aurícula izquierda y el ventrículo izquierdo**, «in a
four-chamber view **at end-diastole**»; los cuatro grados son **grado 1 <0,5 · grado 2 de 0,5 a
0,99 · grado 3 de 1 a 1,49 · grado 4 ≥1,5**; y «**in 28 cases** the neonatal echocardiogram was
acceptable for calculation of the grade». Hoja 3, folio 1043, **Tabla 3**: grado 1, 4 pacientes, 0
muertes; grado 2, 10 pacientes, 1 (10 %); grado 3, 9 pacientes, 4 (44 %); **grado 4, 5 pacientes,
5 muertes (100 %)**. Hoja 5, folio 1045, la discusión: «measured in a four-chamber **apical or
subcostal** view, at end-diastole».

**ACC/AHA 2025, hoja 60, folio e174 — Ebstein.** Recomendación 6, Clase 1 · Nivel B-NR: con
**insuficiencia tricuspídea al menos moderada** y presencia de insuficiencia cardíaca,
empeoramiento de la capacidad de ejercicio o disfunción sistólica progresiva del ventrículo
derecho, la cirugía está recomendada. Recomendación 7, Clase 1 · Nivel B-NR: vía accesoria de
alto riesgo o vías múltiples, ablación. Recomendación 8, Clase 2a · Nivel B-NR: en el
**asintomático** con insuficiencia al menos moderada **más uno de cuatro criterios** —agrandamiento
progresivo del ventrículo derecho, desaturación sistémica por cortocircuito auricular de derecha
a izquierda, arritmias recurrentes o embolia paradójica—. Recomendación 10, Clase 2b · Nivel
C-LD: con comunicación interauricular o foramen oval y cianosis o embolia paradójica, el cierre
**aislado** puede considerarse **después de una evaluación hemodinámica**. Su sinopsis: «Ebstein
anomaly… occurs in about **1 in 1000 live births** in contemporary series».

**ACC/AHA 2025, hoja 62, folio e176.** Texto de apoyo 10: «Isolated closure of an ASD/patent
foramen ovale… can be considered to address cyanosis (**oxygen saturation <90 % at rest or with
exertion**) or paradoxical embolism.»

**ESC 2020, hoja 49, folio 611 — Ebstein.** Cirugía con **insuficiencia tricuspídea severa** y
síntomas o deterioro objetivo del ejercicio, **I · C**; independientemente de los síntomas con
dilatación derecha progresiva o reducción de la función sistólica del ventrículo derecho,
**IIa · C**; cierre de la comunicación en el mismo acto si se prevé hemodinámicamente tolerado,
**I · C**; estudio electrofisiológico y ablación con arritmia sintomática o preexcitación,
**I · C**; cierre aislado por embolismo sistémico documentado, **IIa · C**; cierre aislado si la
**cianosis (saturación en reposo <90 %)** es el problema principal, **IIb · C**. Y el umbral
diagnóstico: desplazamiento apical del velo septal o posterior **≥0,8 cm/m²** en el adulto.

**Rychik 2019, hoja 8, folio e241.** «Systemic arterial oxygen saturation at rest in room air
**rarely achieves levels >95 %** and is commonly in the **90 % to 95 %** range… With exercise,
arterial oxygen saturation often **drops to <90 %**… Some patients… demonstrate notably low
arterial oxygen saturations (<90 %) at rest. This can be caused by the presence of a
**fenestration** or the development of **veno-venous collaterals**.» **No publica un valor para el
paciente sin fenestración.**

**Rychik 2019, hoja 9, folio e242, Tabla 2.** «**Moderate or greater AVV regurgitation is a
significant risk factor for long-term mortality after Fontan surgery.**» Y el cuerpo describe la
relación en los dos sentidos: la insuficiencia compromete la circulación por sobrecarga de
volumen, dilatación y caída de la contractilidad, y «**reduced ventricular function is also
associated with the development of AVV regurgitation**».

**ACC/AHA 2025, hoja 92, folio e206.** «Atrioventricular valve dysfunction in adults with Fontan
circulation is relatively common, particularly in those with a common atrioventricular valve or a
morphologic tricuspid valve. Although **moderate or greater atrioventricular valve regurgitation
is associated with increased mortality**, whether… repair or replacement improves outcomes remains
a matter of debate.»

**ACC/AHA 2025, hoja 87, folio e201 — Fontan.** Las veintitrés recomendaciones, de las que la
Evidencia publica las de clase 1 y 2a y nombra las tres de 2b. Entre ellas: evaluación formal por
cardiólogo de insuficiencia cardíaca y trasplante ante falla circulatoria progresiva (1 · B-NR);
imagen y laboratorio hepáticos **al menos una vez al año** (1 · C-LD); anticoagulación con trombo
conocido o sospechado, **Fontan auriculopulmonar**, tromboembolia previa o flutter o fibrilación
auricular sostenidos (1 · B-NR); aspirina **o** anticoagulación sin esos rasgos ni contraindicación
de sangrado (1 · B-NR); cardioversión oportuna (1 · C-LD); ablación en taquicardia supraventricular
recurrente (2a · C-LD); stent en estenosis significativa (2a · C-EO); cierre de colaterales
aortopulmonares (2a · C-EO); vasodilatadores pulmonares (2b · B-R); conversión del Fontan
auriculopulmonar (2b · C-LD).

**ESC 2020, hoja 65, folio 627 — Fontan.** Las ocho: cardioversión eléctrica pronta en la arritmia
auricular sostenida con conducción rápida (I · C); anticoagulación con trombo auricular, arritmias
auriculares o tromboembolia (I · C); desaconsejar el embarazo con **cualquier** complicación
(I · C); **umbral bajo** para el cateterismo ante edema sin explicación, deterioro del ejercicio,
arritmia de inicio reciente, cianosis o hemoptisis (I · C); evaluación electrofisiológica y
ablación proactivas (IIa · C); imagen hepática **regular** (IIa · C); antagonistas del receptor de
endotelina e inhibidores de la fosfodiesterasa 5 con **presión o resistencia pulmonar elevadas y
presión de fin de diástole ventricular normal** (IIb · C); cierre con dispositivo de la
**fenestración** con cianosis significativa (IIb · C).

**ACC/AHA 2025, hojas 44 y 45, folios e158 y e159 — conexión venosa pulmonar anómala.** Las ocho:
resonancia para anatomía, ventrículo derecho y **Qp:Qs** (1 · B-NR); imagen seriada sin indicación
de reparar (1 · B-NR); angiografía por resonancia o tomografía en la reparada con disnea de
esfuerzo (1 · B-NR); cateterismo con evidencia o factores de riesgo de hipertensión arterial
pulmonar (2a · B-NR); cirugía con síntomas o capacidad reducida, sobrecarga de volumen del
ventrículo derecho y **Qp:Qs ≥1,5** (1 · B-NR); reparar la conexión si se opera una comunicación
interauricular (1 · B-NR); cirugía en el asintomático con **Qp:Qs ≥1,5** y uno de cuatro criterios
(2a · B-NR); y **cirugía no indicada** con ventrículo derecho normal o apenas agrandado y **Qp:Qs
<1,5** (3: Sin beneficio · B-NR). Su texto de apoyo: «Cross-sectional 3-dimensional **CMR imaging
is superior to echocardiography** and to cardiac catheterization angiography for delineating APVC
anatomy… **CMR has the advantage of providing the Qp:Qs**». Y la sinopsis: las conexiones aisladas
más frecuentes son de la **vena pulmonar superior derecha a la vena cava superior** y de la
superior izquierda a la innominada izquierda.

**ESC 2020, hoja 29, folio 591.** «**Superior sinus venosus defect** [5 %; located near the superior
vena cava (SVC) entry, **associated with partial or complete connection of right pulmonary veins
to SVC/RA**].» Y: «**CMR is rarely required** but may be useful for… **quantification of pulmonary
to systemic flow ratio (Qp:Qs)**, and evaluation of pulmonary venous connection.»

**ESC 2020, hoja 13, folio 575, Tabla 4.** Entre las cardiopatías congénitas del adulto de
complejidad **MODERADA** (reparadas o no, donde no se especifique): «**Anomalous pulmonary venous
connection (partial or total)**».

**ACC/AHA 2025, hoja 93, folio e207 — Eisenmenger.** Las doce recomendaciones, con su nota al pie
que define el riesgo alto: «Patients at high risk include patients with **World Health
Organization functional class 3 or 4, a 6-minute walk distance <165 m, tricuspid annular plane
systolic excursion <16 mm, and NT-proBNP level >1400 pg/mL**.»

**ACC/AHA 2025, hoja 95, folio e209.** «**Maternal mortality risk in patients with Eisenmenger
syndrome is reported at 30 % to 50 %**, with heart failure exacerbation rates of up to 50 % and a
rate of perinatal fetal loss or morbidity of about 30 %.» Y los factores pronósticos propios:
síndrome de Down, cortocircuito pretricuspídeo, edad mayor, hipoxemia peor, filtrado glomerular
reducido e índices ecocardiográficos de disfunción del ventrículo derecho.

**ACC/AHA 2025, hoja 97, folio e211.** «Although spontaneous bleeding events are usually minor and
self-limiting, **recurrent hemoptysis is common**… **Hemoptysis is often self-limiting, but it can
cause major bleeding and become life-threatening.**» Y: «in the absence of an additional
indication for anticoagulation treatment, **routine anticoagulation for preventive purposes is not
recommended**».

**ESC 2020, hoja 24, folio 586.** «**Haemoptysis is the most common major bleeding event** and is an
external manifestation of an intrapulmonary haemorrhage not reflecting the extent of parenchymal
bleeding (reported in up to 100 % of Eisenmenger patients).» Y: «in a multicentre study, only
**age, pre-tricuspid shunt, absence of sinus rhythm, lower oxygen saturation at rest, and presence
of pericardial effusion**, but not BNP, were the strongest predictors for death».

**ESC/ERS 2022, hoja 67, folio 66, Recomendaciones-tabla 19.** Evaluación del riesgo con HAP
persistente tras el cierre (I · C) y en Eisenmenger (IIa · C); **bosentán** en el sintomático
(**I · B**); oxígeno suplementario cuando aumenta de forma constante la saturación y reduce los
síntomas (IIa · C); suplementos de hierro con déficit (IIa · C); otros antagonistas, inhibidores de
la fosfodiesterasa 5, riociguat y análogos de la prostaciclina (IIa · C); combinado secuencial si
no se cumplen los objetivos (IIa · C); **anticoagulación oral en ausencia de hemoptisis
significativa y con trombosis arterial pulmonar** (IIb · C); **embarazo no recomendado** (III · C);
**flebotomía sistemática no recomendada** (III · C). Su nota c: el nivel de evidencia difiere del de
la ESC 2020 porque el número de pacientes con cardiopatía congénita del adulto en el estudio
AMBITION fue muy bajo.

**ESC 2025 de embarazo, hoja 47, folio 4508.** «**If oxygen saturation is >90 %, there is usually a
better foetal outcome (10 % foetal loss). If oxygen saturation is <85 %, miscarriage, IUGR,
prematurity, and foetal death are common (live birth rate of only 12 %).**» Y: «Women with
Eisenmenger syndrome are unlikely to tolerate pregnancy».

### Cambios de evidencia

| Qué | Antes | Ahora | Fuente |
|---|---|---|---|
| Índice de Celermajer, tamaño de la serie | «una serie de 28 neonatos» | **50 neonatos, con el índice calculado en 28** | Celermajer 1992, hojas 1 y 2, folios 1041 y 1042 |
| Índice de Celermajer, vista | «cinco áreas en apical 4 cámaras» | **cuatro cámaras en telediástole; la discusión precisa apical o subcostal** | hojas 2 y 5, folios 1042 y 1045 |
| Índice de Celermajer, κ y resonancia | «sobreestima la severidad, κ=0,39» | **retirado** | censo de 248 PDF: cero |
| Ebstein, frecuencia | «menos del 1 % de las cardiopatías congénitas» | **alrededor de 1 cada 1000 nacidos vivos** | ACC/AHA 2025, hoja 60, folio e174 |
| Ebstein, cianosis | «desencadenante de intervención que lista la ESC 2020» | **condición del cierre AISLADO de CIA o FOP**, IIb · C en la ESC y 2b · C-LD en la ACC/AHA | ESC hoja 49 folio 611; ACC/AHA hojas 60 y 62, folios e174 y e176 |
| Eisenmenger, mortalidad materna | «>50 %» | **30 a 50 %** | ACC/AHA 2025, hoja 95, folio e209 |
| Eisenmenger, hemoptisis | «riesgo de episodio masivo y fatal» | **el sangrado mayor más frecuente; suele autolimitarse, pero puede poner en riesgo la vida** | ESC hoja 24 folio 586; ACC/AHA hoja 97 folio e211 |
| Eisenmenger, síncope | «marcador de mal pronóstico» | **retirado**; se dice que ninguna de las dos guías lo nombra en Eisenmenger | censo con control positivo |
| DSAV, componente ventricular | «sólo en el tipo completo» | **no es exclusivo del completo**: el transicional tiene CIV restrictiva y el parcial, en casos raros, es sólo ventricular | ACC/AHA hoja 43 folio e157; ESC hoja 33 folio 595 |
| DSAV, regurgitación AV izquierda | «marcador de severidad y principal indicación quirúrgica» | **causa más frecuente de reoperación** | ACC/AHA hoja 43 folio e157; ESC hoja 35 folio 597 |
| DSAV, síndrome de Down | «buena parte de los completos **del adulto**» | **más del 75 % de los completos**, sin restringir al adulto | ESC hoja 33 folio 595 |
| CVPA, forma | «en el adulto sólo se ve la parcial» | **retirado**: la Tabla 4 lista «parcial o total» en el adulto | ESC hoja 13 folio 575 |
| CVPA, resonancia | «método de referencia (ESC 2020)» | **recomendación 1 · B-NR de la ACC/AHA 2025**; la ESC dice que rara vez se necesita | ACC/AHA hoja 44 folio e158; ESC hoja 29 folio 591 |
| CVPA, «el eco subestima el shunt» | presente | **retirado** | no aparece en ninguna de las dos |
| Fontan, saturación | «normal sin fenestración >93-95 %» | **rara vez supera 95 %, habitual de 90 a 95 %; con ejercicio suele bajar de 90 %** | Rychik hoja 8 folio e241 |
| Fontan, insuficiencia AV | «marcador de disfunción del ventrículo sistémico» | **relación en los dos sentidos; la moderada o mayor es factor de riesgo de mortalidad** | Rychik hoja 9 folio e242; ACC/AHA hoja 92 folio e206 |
| Ventana aortopulmonar | «ESC 2020: cierre indicado siempre…» y dos cifras | **sólo la definición anatómica**; se dice que ninguna guía de la biblioteca la trata | censo con control positivo |

### Las premisas de la orden que se verificaron y NO se reprodujeron

| Lo que la orden anticipaba | Lo que la hoja dice |
|---|---|
| El síncope «no se encontró para Eisenmenger en ninguna fuente» | **Cierto para las dos guías de congénitas.** Pero la ESC/ERS 2022 de hipertensión pulmonar **sí** lo lista en su tabla de evaluación de riesgo de HAP (hoja 42, folio 41), que es otra pregunta. Se reporta en `P10-a`. |
| El resto del índice de lectura previa | **Se reprodujo entero**, hoja por hoja: las trece ubicaciones de la ACC/AHA, las nueve de la ESC 2020, las cuatro de Celermajer, las dos de Rychik, la de la ESC 2025 de embarazo y la de la ESC/ERS 2022. |

### Lo que se paró y se reportó

- **La frase del índice de Celermajer en el papel**, que `ebsConclusion` publica y que llega al
  informe en los tres estilos, al PDF, al EN SUMA y al PPT. Medido y no tocado: `P10-a`.
- **La ventana aortopulmonar sin Evidencia**, con sus dos fuentes candidatas: `P10-b`.
- **Los cortes que la pantalla del DSAV aplica**, que no son los de ninguna de las dos guías:
  `P10-d`.
- **La validación de la Evidencia de congénitas con un cardiólogo especialista antes de
  comercializar**, que queda sólo en los documentos internos, como manda la regla de esta casa.


## La tanda PANT-9 — notas de trabajo (2026-11-04)

**Esta tanda NO leyó ninguna fuente nueva y NO agregó ninguna cita**, y es por lo que hizo: los
commits 1 a 7 **mueven** textos que la aplicación ya tenía, de la pantalla a su globo ⓘ, palabra
por palabra; el commit 8 agrega una opción a un selector; y el commit 9 es un inventario de solo
lectura de lo que ya existe.

### Cambios de evidencia

| Qué | Antes | Después | De dónde sale |
|---|---|---|---|
| ninguno | — | — | **la tabla va vacía a propósito**: ni un corte, ni un umbral, ni una clase, ni un nivel, ni una tabla, ni un folio se movieron |

Lo único que se verificó contra el registro es el **respaldo** de los diecisiete textos que pasaron
al globo: se buscó en este archivo y en el código antes de moverlos, y **ninguno lo tenía
anotado**. Los diecisiete están listados, con su ubicación anterior y su texto literal, en
`docs/PENDIENTES.md` → **P9-a**.

### El texto de pantalla que salió de la pantalla y NO fue al globo

La línea inicial de la sección **«Defecto del septo auriculoventricular»**. Salió porque cuenta una
decisión de **diseño** y no un dato clínico, que es lo que la orden fija. Queda acá, palabra por
palabra, para que no se pierda:

> «La **FEVI** y el **DTSVI** de esta sección son los del estudio (**AI / VI**): no se vuelven a
> pedir acá. Dos lugares donde escribir el mismo número es la vía más corta a que la pantalla y el
> informe firmado digan cosas distintas.»

En la pantalla queda el rótulo **«FEVI y DTSVI — del estudio»**, que es lo que el médico necesita
saber mirando el campo. Verificado: la frase ya no está en el cuerpo de la sección y **no pasó a
ninguna entrada del registro de globos**.

### La frase que lleva una conducta, y por qué se movió igual

El párrafo inicial de la **ventana aortopulmonar** termina con «**ESC 2020: cierre indicado
siempre, salvo hipertensión pulmonar irreversible (Eisenmenger).**» Por la regla de esta tanda
—«si no tiene respaldo anotado o afirma una conducta, IGUAL se mueve al ⓘ (NO se borra nada) y lo
listás»— se movió completo al globo del título y quedó declarado en **P9-a**. El globo es el lugar
donde esta casa pone guías, clases y conductas, así que la frase queda donde corresponde; lo que
**no** existe es una sección de Evidencia de la ventana aortopulmonar donde esa recomendación
pudiera vivir con su clase y su folio (ver `docs/INVENTARIO_EVIDENCIA_CONGENITAS.md`).

### Dos premisas de la orden que la medición dio por falsas

1. **«Las secciones sin Evidencia: por ejemplo DAP, VAP, DSAV, CVPA, estenosis pulmonar, Fallot,
   Ebstein, Eisenmenger, Fontan, FOP, coartación si faltara.»** El **ductus**, la **coartación**, la
   **estenosis pulmonar**, la **Fallot** y el **FOP** sí tienen sección de Evidencia, registrada en
   `IND_SECS` y verificada abriéndola con su escenario. Las que **no** tienen son seis: Ebstein,
   Eisenmenger, Fontan, DSAV, CVPA y la ventana aortopulmonar.
2. **El corte de la conclusión a la derecha no cae donde la cuenta a mano lo ponía.** La primera
   versión lo puso en **1220 px**; medido en Chrome, a 1220 px la columna más angosta mide **192 px**,
   por debajo del piso de 200 que la orden fija. El corte medido es **1260 px**, donde la columna
   mide 205,3. La cuenta a mano olvidaba los dos rellenos de 28 px —el del cuerpo y el del cuadro
   con su borde de 2 px—.

### El censo que sostiene el inventario de la Evidencia

`docs/INVENTARIO_EVIDENCIA_CONGENITAS.md` se midió con `scripts/_probe_pant9evid.mjs`, que para cada
sección siembra el **mismo escenario** que usa **TC-322** —el caso que recorre `IND_SECS` y exige
que cada sección tenga el suyo—, abre el panel y cuenta sobre el DOM emitido. Veinte siembras.

⚠️ **DOS TRAMPAS DE MÉTODO, PAGADAS Y DECLARADAS.** (1) La primera versión contaba los `<details>`
**anidados** de los globos del glosario como secciones, y daba **28 secciones donde hay dos**: lo
que se cuenta son los de **primer nivel** de `#indic-cuerpo`. (2) El censo de guías y folios iba
sobre `innerText`, y un `<details>` **cerrado** no aporta `innerText`: daba **cero guías** en
secciones que sí las nombran. Se hace sobre `textContent`.

---

## La tanda PANT-11 — notas de trabajo (2026-11-04)

Doce commits de código (1 a 11, más el **8b** correctivo) y el 12 de cobertura y documentación.
Línea base al abrir: `cf04f84`, el cierre de PANT-10, md5 `c91b1462`, sello `v20261104-1123`.

### Las reglas de folio, todas comprobadas en el PIE IMPRESO

| documento | regla | comprobada en |
|---|---|---|
| ACC/AHA de cardiopatías congénitas del adulto (Gurvitz) | folio = e(hoja + 114) | hoja 95 → **e209** |
| Celermajer 1992, *J Am Coll Cardiol* 19:1041-6 | folio = 1040 + hoja | hoja 2 → **1042** |
| ESC 2023 de endocarditis infecciosa | folio = hoja + 3947 | hoja 44 → **3991**, hoja 60 → **4007** |
| JACC CardioOncology 2024 (Angeli) | folio = hoja + 846 | hoja 5 → **851** |
| ASE 2016 de fuente embólica (Saric) | folio = **hoja** | hojas 4, 10, 16, 17, 19, 21, 23, 26, 27 |
| ASE 2024 de prótesis valvulares (Zoghbi) | folio impreso leído directo | hoja 25 → **26** |
| AHA/ASA 2021 de prevención secundaria del ictus (Kleindorfer) | folio = e(363 + hoja) | hoja 10 → **e373**, hoja 11 → **e374** |
| ACC/AHA 2020 de valvulopatías (Otto) | folio = e(71 + hoja) | hoja 91 → **e162** |

### Lo leído en imagen, documento por documento

**ACC/AHA de cardiopatías congénitas del adulto, hoja 95, folio e209**, a 220 ppp: la mortalidad
materna en el síndrome de Eisenmenger está «reported at 30% to 50%». Es lo que la tarjeta de
criterios de esta misma aplicación ya escribía, y lo que la alerta del módulo **no** decía: la
pantalla se contradecía consigo misma.

**Celermajer 1992, Figura 1, hoja 2, folio 1042**, en imagen: el índice es la **relación de áreas
en cuatro cámaras** —(aurícula derecha + ventrículo derecho atrializado) / (ventrículo derecho
funcional + aurícula izquierda + ventrículo izquierdo)—, en telediástole. **De ahí sale el nombre
descriptivo con que el papel lo publica.**

**ESC 2023 de endocarditis infecciosa** (carpeta 05), a 210 ppp:
- gérmenes por contexto: válvula nativa —*S. aureus* 31 %, estreptococos orales 17 %,
  coagulasa-negativos 11 %—, hoja 19, folio **3966**; prótesis precoz contra tardía, hoja 53,
  folio **4000**; dispositivos implantables, hoja 55, folio **4002**; usuario de drogas
  inyectables y endocarditis derecha, hoja 59, folio **4006**;
- **Recommendation Table 12**, hoja 44, folio **3991**: las indicaciones quirúrgicas en tres
  grupos —insuficiencia cardíaca, infección no controlada y prevención de embolia— con la nota de
  plazos: emergencia dentro de 24 h, urgente dentro de 3 a 5 días, no urgente dentro del mismo
  ingreso;
- **Recommendation Table 21** de endocarditis derecha, hoja 60, folio **4007**: vegetación
  tricuspídea residual de más de 20 mm (I · C) y preferencia por reparar antes que reemplazar
  (IIa · B).

**ASE 2016 de fuente embólica (Saric)**, a 210 ppp: Tabla 1 (clasificación por potencial
embolígeno, hoja 4, folio 4); **la definición ecocardiográfica del trombo del ventrículo
izquierdo, hoja 16, folio 16**; Tabla 5 de la vegetación (hoja 17); el corte de tamaño de la
vegetación (hoja 19); las excrecencias de Lambl (hoja 21); Tabla 8 del par trombo / pannus
(hoja 23); el mixoma (hoja 26); el fibroelastoma papilar (hoja 27); y Tabla 3 del rendimiento
relativo del transtorácico y del transesofágico (hoja 10, folio 10).

**ASE 2024 de prótesis valvulares (Zoghbi), Tabla 9, hoja 25, folio impreso 26**: trombo por
debajo de 200 UH y pannus por encima, con el corte de **145 UH** separándolos con sensibilidad del
87,5 % y especificidad del 96 %.

**JACC CardioOncology 2024 (Angeli)**, a 210 ppp: Tabla 2, hoja 5, folio **851** —el aspecto por
tipo de tumor y las seis señales de alarma— y hoja 4, folio **850**, las variantes normales.

**AHA/ASA 2021 de prevención secundaria del ictus (Kleindorfer)**, a 220 ppp: las recomendaciones
de evaluación diagnóstica, hoja 10, folio **e373** —la ecocardiografía en el ictus criptogénico es
Clase 2a · Nivel B-R, y el transesofágico en el ictus embolígeno de origen indeterminado, Clase 2b
· Nivel C-LD—; el algoritmo completo es su **Figura 2**, hoja 11, folio **e374**.

**ACC/AHA 2020 de valvulopatías (Otto), hoja 91, folio e162**, recomendación 10, Clase 2b · Nivel
B-NR, leída en el texto del documento: la cirugía por vegetación de **más de 10 mm** con un evento
embólico previo.

### Los censos, cada uno con su control positivo

| censo | resultado | control positivo |
|---|---|---|
| el κ de 0,39 en la biblioteca | **cero** de 248 PDF | «ebstein» en 48 |
| «marcador de mal pronóstico» del síncope en Eisenmenger | **cero** en los capítulos de las dos guías | PANT-10 lo censó y esta tanda lo reusa |
| «two orthogonal», «well-defined» y «artifact» en Levine 2022 | **cero** en el documento entero | la misma búsqueda los encuentra en Saric 2016, hoja 16 |
| un score de riesgo embólico validado en la biblioteca | **ninguno**: la ESC 2023 cita Hubert y cols., su referencia 470, que **no está** | censado por nombre de archivo sobre las 28 carpetas |
| una regla propia para distinguir la red de Chiari o la válvula de Eustaquio de una masa | **ninguna fuente la da** más allá de que son variantes | las variantes sí están descritas en Angeli, hoja 4 |
| `tde` y `triv` en `LAB_XLS_MAP` | **cero** entradas | el mapa tiene 441 columnas |
| `pua_*` y `pul_derrame_tam` en `LAB_XLS_MAP` | **cero** entradas | ídem |
| los nueve `masa_*` en `LAB_XLS_MAP` | **cero** entradas: viajan dentro del texto del informe | ídem |

### Las premisas que NO se reprodujeron

| premisa | qué se midió |
|---|---|
| la definición ecocardiográfica del trombo del VI es de Levine 2022, hoja 3, folio e207 | esa hoja trata los **factores de riesgo** y el documento entero no contiene los tres términos: la definición es de la **ASE 2016, hoja 16, folio 16**, y de ahí se cita |
| la derivación del derrame pleural preserva «sus dos columnas» de Excel | **ninguno** de esos campos tiene columna: cero entradas en `LAB_XLS_MAP` → **P11-c** |
| el hueco de 111 px al pie de la sección pulmonar es espacio en blanco | reproduce (**112 px** medidos) pero es la franja «Patrón global» más el botón de integrar: es **contenido**, no hueco → **P11-e** |
| el globo `cc9-ebs-cel` conserva el κ de 0,39 | **no lo trae, y es correcto**: PANT-10 lo retiró porque ninguna de las 248 fuentes lo publica |

### Las diferencias entre fuentes, mostradas y NO resueltas

1. **El corte de tamaño de la vegetación**: 10 mm o más en la ESC 2023, más de 10 mm en la
   ACC/AHA 2020, y más de 10 a 15 mm en la ASE 2016.
2. **El par trombo / pannus sobre una prótesis**: la ASE 2016 asocia el pannus a la prótesis
   mecánica **aórtica** y el trombo a la mitral o tricuspídea; la ASE 2024 sitúa, sobre una
   prótesis aórtica, el trombo en el lado **aórtico** y el pannus en el **ventricular**.
3. **Las cifras de los malignos primarios no suman 100 %** —sarcomas 65 a 88 %, linfomas 27 %,
   mesoteliomas 8 %— y la fuente no las presenta como excluyentes: se publican como están y la
   propia fila lo dice.

### Cambios de evidencia

| qué | de | a | fuente |
|---|---|---|---|
| mortalidad materna en Eisenmenger (alerta del módulo) | «>50 %» | **«30 a 50 %»** | ACC/AHA, hoja 95, folio e209 |
| mortalidad materna en Eisenmenger (franja roja de la pantalla) | «>50 %» | **«30 a 50 %»** | ídem (redacción A, decisión expresa del médico) |
| el índice de Ebstein en el **papel** | «Índice de Celermajer N — grado G», con κ, resonancia y serie neonatal | **«Relación de áreas en cuatro cámaras N — grado G»** | Celermajer 1992, Figura 1, hoja 2, folio 1042 |
| la conducta de Ebstein en el papel | con su clase y el nombre de la guía | **retirada**: vive en `_indEBS` con guía, clase, nivel, hoja y folio | — |
| la alerta de síncope en Eisenmenger | «marcador de mal pronóstico» | **retirada**: sin respaldo | censo de PANT-10 |
| la alerta de hemoptisis en Eisenmenger | «riesgo de episodio masivo y fatal» | **retirada**: sin respaldo | ídem |
| la definición del trombo del VI en la tabla | atribuida a Levine 2022 | **ASE 2016, hoja 16, folio 16** | lectura en imagen |
| los gérmenes de la endocarditis por contexto | no estaban | **cuatro contextos con su hoja y su folio** | ESC 2023 |
| las indicaciones quirúrgicas de la endocarditis | no estaban | **tres grupos con su plazo, su clase y su nivel** | ESC 2023, Rec. Table 12 y 21 |
| los tumores cardíacos | no estaban | **ficha de catorce filas** | Angeli 2024 y Saric 2016 |
| las fuentes embolígenas | no estaban | **ficha de dieciocho filas en dos bloques** | Saric 2016 y Kleindorfer 2021 |

### Lo que NO se escribió, y por qué

- **Los cortes del puntaje ecocardiográfico y del de resonancia de los tumores**: no se leyeron
  con certeza, y la orden dice expresamente que entonces no se citen. Lo que sí se publica son las
  **seis señales de alarma**, que están en la hoja 5.
- **La clasificación de la OMS de los tumores cardíacos**: no está en la biblioteca —la fuente la
  cita como su referencia 1— y la ficha lo dice con esas palabras en vez de publicar sus
  categorías.
- **Un algoritmo ecocardiográfico paso a paso de la ASE para la fuente embolígena**: no existe, y
  la ficha lo dice. Lo que la guía trae son criterios de uso apropiado y sus tablas.
- **Un score de riesgo embólico validado**: ninguno en la biblioteca, y el globo lo dice.
- **La opción «pannus» en `masa_dx`**: la tabla la describe, pero agregar una opción a un selector
  del estudio es contenido clínico nuevo → **P11-f**.

---

## La tanda PANT-12 (2026-11-04) — el corazón maestro en 3D

**Las fuentes se leyeron EN IMAGEN a 220 ppp y el folio se comprobó en el pie impreso de cada
hoja.** Lo que no se pudo respaldar se sacó del texto y está en `docs/PENDIENTES.md` → **P12-a**.

### Las reglas de folio, comprobadas

| Documento | Regla | Comprobada en |
|---|---|---|
| ESC 2020 de cardiopatías congénitas del adulto, **edición inglesa** (84 hojas) | folio = hoja + 562 | hojas 29→591, 32→594, 33→595, 35→597, 39→601, 40→602, 41→603, 46→608, 48→610, 50→612, 63→625 |
| ACC/AHA 2025 de congénitas del adulto (Gurvitz, la copia **sin «-2»**, 137 hojas) | folio = e(hoja + 114) | hoja 43 |
| ASE de estandarización del informe ecocardiográfico (Taub) | folio impreso en la hoja | hoja 35 → 769 |

### Lo que cada hoja dice, y qué texto de la app sostiene

| Hoja · folio | Lo leído | Qué sostiene |
|---|---|---|
| ESC h29 · **591** | «Secundum ASD (80 %; **located in the region of the fossa ovalis**)»; «Primum ASD [15 %; synonyms: partial AV septal defect; **located near the crux, AV valves are typically malformed, resulting in various degrees of regurgitation**]»; «Superior sinus venosus defect [5 %; **located near the superior vena cava entry, associated with partial or complete connection of right pulmonary veins to SVC/RA**]»; «Associated lesions include **anomalous pulmonary venous connection, persistent left SVC, pulmonary valve stenosis**…»; «**Interatrial defects are the most frequently associated defects in Ebstein anomaly**» | Los **tres** tipos de CIA, y la fuente de **dos** combinaciones frecuentes |
| ESC h32 · **594** | Los cuatro tipos de CIV: perimembranosa «**in the membranous septum… adjacent to tricuspid and aortic valve**»; muscular «**completely surrounded by muscle… frequently multiple**»; de salida «**beneath the semilunar valves in the conal or outlet septum; may be associated with progressive AR due to prolapse of the right aortic cusp**»; de entrada «**inlet of the ventricular septum immediately inferior to the AV valve apparatus… typically occurring in Down syndrome**» | Los **cuatro** tipos de CIV |
| ESC h33 · **595** | «The partial AVSD usually has a defect only at the atrial level (primum ASD)… **bridging leaflets are fused centrally, creating separate left- and right-sided orifices**»; «In a complete AVSD… **only one orifice**… a septal defect in the crux… **Most complete AVSDs occur in Down syndrome patients (>75 %)**» | El defecto AV parcial y el completo |
| ESC h35 · **597** | «PDA is the persistent communication between the **proximal left PA and the descending aorta just distal to the left subclavian artery**»; «originally results in L→R shunt»; «a large PDA have, in general, developed Eisenmenger physiology» | El ductus y su inversión |
| ESC h39 · **601** | «SupraAS occurs as a localized fibrous diaphragm **just distal to the coronary ostia** or, most commonly, as an external **hourglass deformity**… or as diffuse stenosis of the ascending aorta… **involvement of coronary ostia**» | La supravalvular aórtica |
| ESC h40 · **602** | «It is caused by a **fibrous ridge/ring in the LVOT proximal to the aortic valve** or as a **fibromuscular narrowing**. SubAS has to be **differentiated from obstructive hypertrophic cardiomyopathy**»; «**AR is frequent**» | La subaórtica |
| ESC h41 · **603** | «Typically, CoA is located in the **area where the ductus arteriosus inserts**»; «Associated lesions include BAV…, **SubAS, or SupraAS**, (supra)mitral valve stenosis…, **Shone complex**»; «**collateral arterial circulation**» | La coartación y la fuente de la **tercera** combinación |
| ESC h46 · **608** | «RVOTO can occur at the **sub-infundibular, infundibular, valvular, or supravalvular levels**»; valvular: «**dilation of the PA may occur**… **Mainly due to intrinsic wall abnormalities, and independent of haemodynamics**… typical **dome-shaped** pulmonary valve with a **narrow central opening**»; infundibular: «usually occurs in combination with other lesions… the obstruction tends to be **dynamic**» | Los tres niveles de estenosis pulmonar |
| ESC h48 · **610** | «apically displaced leaflets of the TV… the **septal and posterior leaflets are displaced towards the RV apex**»; «the right heart consists of a morphological RA, **an atrialized portion of the RV**, and the remaining functional RV; the TV is often regurgitant»; «**The most frequently associated anomalies include a shunt at the atrial level [secundum ASD or PFO]**» | El Ebstein y la fuente de la **cuarta** combinación |
| ESC h50 · **612** | «TOF is characterized by the following four features: **a non-restrictive VSD; overriding aorta (but <50 %); infundibular, valvular, supravalvular RVOTO and/or branch PA stenosis; and consequent RV hypertrophy**» | Los **cuatro** componentes de la tetralogía |
| ESC h63 · **625** | «separation of the systemic and pulmonary venous returns **without a subpulmonary ventricle**»; «the **total cavopulmonary connection** has replaced the **atriopulmonary connection (RA appendage to PA)**, with either an **intracardiac or extracardiac conduit between the IVC and the PA**, together with an **SVC-to-PA anastomosis**» | Los tres tipos de Fontan |
| ACC/AHA **h43** | «Partial AVSD… has only an ASD component, **often with a cleft left atrioventricular valve**»; «**Transitional AVSD** … has attachments of the common atrioventricular valve to the **crest of the septum**, resulting in **2 functional atrioventricular-valve orifices**; however, a **pressure-restrictive VSD** is present, along with a **primum ASD**» | La hendidura (de la válvula **izquierda**, no «mitral») y el **transicional**, que la ESC no define |
| ASE Taub h35 · **769** | «Congenital persistence of left superior vena cava — Drainage (**coronary sinus, unroofed coronary sinus, left atrium**) — Presence of a bridging vein» | El drenaje de la cava superior izquierda persistente |

### Los censos, con su control positivo

- **La dilatación del seno coronario en una cava izquierda persistente NO tiene fuente.** Censada
  la biblioteca entera por «dilated coronary sinus», «coronary sinus is dilated» y «enlarged
  coronary sinus»: **cinco** apariciones, y las cinco la ligan al **seno coronario sin techo**, a
  la **insuficiencia tricuspídea severa** o a la **hipertensión pulmonar**. **Ninguna** a una cava
  izquierda persistente. Control positivo: la misma búsqueda encuentra las cinco.
- **La cava superior izquierda persistente aparece en 16 archivos** de la biblioteca, censada por
  cuatro variantes de su nombre. El único que describe su **drenaje** de forma utilizable es la
  ASE de estandarización del informe.
- **La ventana aortopulmonar sigue sin fuente**, que es lo que PANT-10 ya había censado: la ESC
  2020 no la nombra ni una vez en sus 84 hojas y la ACC/AHA una sola vez, dentro de una
  recomendación de bosentán. El texto del módulo **lo dice**.

### Cambios de evidencia

| Qué decía | Qué dice | Por qué |
|---|---|---|
| CIA primum: «hendidura de la válvula **mitral**» | «de la válvula **auriculoventricular izquierda**» | ACC/AHA h43. En el defecto AV la válvula izquierda no es una mitral verdadera |
| CIV de entrada: «porción **posterior** del tabique» | «tabique de **entrada**, inmediatamente por debajo del aparato valvular auriculoventricular» | ESC h32 · 594 |
| CIV de salida: «por debajo de la válvula **pulmonar**» | «por debajo de las **válvulas semilunares**, en el tabique de salida o conal» | ESC h32 · 594 |
| Defecto AV transicional: «CIA primum con una CIV restrictiva de entrada» | «la válvula AV común se inserta en la **cresta del tabique** y deja **dos orificios funcionales**…» | ACC/AHA h43. La ESC no lo define |
| Estenosis pulmonar valvular: «la arteria pulmonar se dilata **después de la obstrucción**» | «puede dilatarse **por alteraciones de su propia pared, con independencia de la hemodinámica**» | ESC h46 · 608 lo dice **al revés** de lo que el texto afirmaba |
| Supravalvular aórtica: «justo por encima de **los senos**» | «justo por encima de los **ostium coronarios**» | ESC h39 · 601 |
| Las cuatro estenosis: «el ventrículo se hipertrofia» | retirado | No es literal de la fuente en ninguna de las cuatro |
| Ductus: «entre la arteria pulmonar y la aorta descendente» | «entre la **arteria pulmonar izquierda proximal** y la aorta descendente, **justo distal a la subclavia izquierda**» | ESC h35 · 597 |
| Fontan atriopulmonar: «la aurícula derecha se dilata» | «es la operación original, hoy reemplazada por la conexión cavopulmonar total» | ESC h63 · 625. La dilatación no es parte de su definición |
| Cava izquierda: «baja por delante del hilio pulmonar izquierdo y **suele** desembocar en el seno coronario, **que se dilata**» | «cuyo drenaje puede ser al **seno coronario, a un seno coronario sin techo o a la aurícula izquierda**» | ASE h35 · 769. Lo retirado está en **P12-a** |
| Las cuatro combinaciones con fuente: «… **A verificar por Code**.» | la cita con su hoja y su folio, sin esa frase | Verificadas en imagen. La frase no puede entrar a la app |
| Las dos combinaciones sin fuente: «Ejemplo didáctico…» | «**Ejemplo didáctico, sin fuente**: …» | Que se lea que no tienen respaldo |

---

## La tanda PANT-13 (2026-11-04 y 05) — «Explorar», la transposición dentro del corazón maestro, Masas y el pulmón

⚠️ **ESTA TANDA NO ABRIÓ UN SOLO PDF DE GUÍA, Y SE DECLARA.** Ninguno de sus siete commits de
código agrega contenido clínico: lo que hacen es **disposición de pantalla** (commits 1, 2, 7),
**mecanismo** (commits 3, 6), **reuso de una función que ya existía** (commit 4) y **redacción sin
tocar un dato** (commit 5). Por eso su tabla «Cambios de evidencia» es de **redacción** y no de
contenido, y **no se agregó ni se movió una sola cita, hoja, folio, tabla, clase ni nivel**.

### El commit 4 no porta geometría: llama a la función que ya existe

La transposición entra al corazón maestro llamando a **`tga3dEscena`**, la misma función que su
propio 3D usa, a través del traductor `CM_TGA_VAR`. Verificado antes de decidirlo: los
**diecinueve** juegos de puntos de `_T3` y los `CM_*` son idénticos byte por byte; los cuatro
colores de `TGA3D_C` están en `CM_C`; y los **tres** tipos de extra que `tga3dEscena` emite
—`ring`, `sph` y `tube`— son de los siete que el motor del módulo dibuja.

Así la equivalencia que el punto 4d exige es **exacta por construcción** y no por comparación: el
día que un corte de la transposición cambie, cambia en los dos dibujos a la vez.

⚠️ **Y LA DEMO ERA UNA APROXIMACIÓN EN DOS COSAS**, que es lo que la orden anticipa, y en las dos
manda **lo que la app dibuja HOY**:

| Lo que la demo suponía | Lo que la app dibuja, medido |
|---|---|
| La CIV residual no se dibuja | **SÍ se dibuja**: `tga3dComs` la devuelve como `vsd`, o sea una comunicación interventricular |
| La obstrucción subaórtica se dibuja | **NO se dibuja en ninguna parte** del 3D ni de su esquema, censado el archivo entero |

### Los textos que quedaron neutros (commit 5), con lo que decían y lo que dicen

La regla nueva de `CLAUDE.md` —«Ningún texto habla mal de las guías»— se aplicó a **veintisiete**
textos: tres filas de la tabla de Masas, dos globos de la sección, y **veinticuatro** de fuera,
dentro del tope de 25 que la orden pone. **Ningún dato cambió**: las diez hojas, los diez folios y
las cinco tablas de la tabla de Masas salen idénticas antes y después, comparadas una por una.

| Dónde | Antes | Ahora |
|---|---|---|
| Tabla de Masas, fila de la prótesis | «**Dos fuentes que no coinciden, y se muestran sin resolver.** La ASE 2016 asocia el pannus a la prótesis mecánica aórtica y el trombo a la mecánica mitral o tricuspídea. La ASE 2024 de prótesis sitúa, sobre una prótesis aórtica, el trombo en el lado aórtico y el pannus en el ventricular.» | «La ASE 2016 asocia el pannus a la prótesis **mecánica aórtica** y el trombo a la mecánica **mitral o tricuspídea**. La ASE 2024 de prótesis **describe**, sobre una prótesis aórtica, el trombo del lado **aórtico** y el pannus del **ventricular**.» |
| Tabla de Masas, fila de las variantes normales | «**Ninguna fuente de la biblioteca publica** una regla ecocardiográfica propia para distinguirlas de una masa más allá de que son variantes.» | «La fuente las lista **entre las estructuras normales** que se confunden con una masa.» |
| Tabla de Masas, nota de las excrecencias de Lambl | «La fuente dice expresamente que **por ecocardiografía no hay forma de distinguir** las excrecencias de Lambl de los filamentos.» | «**La ASE 2016** considera las excrecencias de Lambl y los filamentos **indistinguibles por ecocardiografía**.» |
| Globos `masa-ref` y `masa-ref-ei`, corte de tamaño de la vegetación | «… **CAMBIA ENTRE GUIAS**, lo que se muestra sin resolver» | «**El corte de tamaño, guía por guía:**», con los **tres cortes intactos** |
| Título de un bloque de Evidencia | «Las diferencias entre las guías, **sin resolver**» | «**Lo que publica cada guía**» |
| Los **diecinueve** restantes de fuera de Masas | «no coinciden», «difieren», «discrepan de verdad», «se muestra sin resolver», «ninguna fuente publica», «no se encontró» | Cada fuente **en su propia oración**, con su hoja y su folio, sin comentario |

⚠️ **LA NOTA DE LAMBL GANÓ PRECISIÓN Y NO LA PERDIÓ**: antes decía «la fuente» y ahora la nombra,
**ASE 2016**, que es lo único que se agrega.

### El censo se hace en el navegador y NO por grep

Un grep sobre el archivo marcó **864 líneas** y la enorme mayoría eran **comentarios**, que en
esta casa van sin tilde y sin pulir a propósito. La sonda es `scripts/_probe_pant13neutro.mjs` y
recorre el DOM visible sin los `<script>`, el registro de globos entero —**142** claves— y la
tabla de Masas.

**Medido: Masas pasó de CINCO apariciones a CERO y el resto de la app de TREINTA textos distintos
a SEIS.** Los seis que quedan **no caen** bajo la regla y están uno por uno en
`docs/PENDIENTES.md` → **P13-a**: cuatro hablan de **la app** y dos de **dos mediciones del
paciente** que difieren.

### Cambios de evidencia

| # | Qué cambió | Fuente | Qué NO cambió |
|---|---|---|---|
| 1 | Tres filas de la tabla de Masas, neutras | — (redacción) | Las diez hojas, los diez folios y las cinco tablas, idénticas |
| 2 | Dos globos de Masas, neutros | — (redacción) | Los tres cortes de tamaño de la vegetación, intactos |
| 3 | Veinticuatro textos de fuera de Masas, neutros | — (redacción) | Ningún corte, umbral, clase, nivel, tabla ni folio |
| 4 | La nota de Lambl nombra a su fuente | ASE 2016 | El contenido de la frase |
| 5 | «Corazon normal» → «Corazón normal» y el resto de las tildes del módulo y del diagrama del pulmón | — (ortografía) | Todo lo demás |

**Ninguna cita nueva. Ninguna cita movida. Ningún folio agregado.**

---

## La tanda PANT-14b (2026-11-05) — el estado del módulo, «un dato una sola puerta», el PDF, el retiro de la transposición y el túnel violeta

⚠️ **ESTA TANDA NO ABRIÓ UN SOLO PDF DE GUÍA, y se declara.** No agregó ni cambió un corte, un
umbral, una clase, un nivel, una tabla ni un folio. **La tabla «Cambios de evidencia» está vacía a
propósito.**

Lo único clínico que toca es **cuándo una sección de congénitas entra al informe**, y eso es una
decisión del médico del 05/11/2026, no una lectura de guía: si se carga un dato que identifica la
lesión, la lesión está presente. Las frases del informe **no se reescribieron**: lo único que cambia
es QUÉ secciones entran, y el predicado es el que `_CC_SECS` ya tenía.

### Notas de trabajo (R1)

**El inventario de «un dato, una sola puerta»** está en
`docs/INVENTARIO_UN_DATO_UNA_PUERTA_P14B.md`: las **19** secciones de `_CC_SECS`, su interruptor de
presencia, los campos que las identifican y la tabla de las cuatro combinaciones antes y después.
Las 19 tienen interruptor y los 19 selects identificatorios tienen su opción cero vacía.

**El texto que se repuso.** El globo ⓘ del esquema de circulación —clave `tga-esq` del registro—
vivía dentro del recuadro retirado de la pestaña de la transposición, así que con el recuadro
oculto su botón quedó sin caja. Se repuso en el encabezado del esquema del módulo, **con la misma
clave y sin cambiar una palabra**: dice que el esquema es ilustrativo y que no es una imagen del
estudio, que es un aviso que evita un error. Lo destapó TC-624, no la lectura.

**El texto que salió de la pantalla.** El aviso «Este estudio tiene una transposición cargada: su
dibujo se incluye desde la sección «Transposición de grandes arterias», que tiene su propio botón»
dejó de escribirse por los dos caminos que lo escribían. Su constante —`CM_PDF_AVISO.tga`— queda en
el archivo sin uso y declarada en `docs/PENDIENTES.md` → **P13-c**. Dejó de ser cierto: esa sección
ya no tiene su propio botón.

**El texto que cambió, una sola frase.** El aviso de la inclusión en el PDF pasa de «El PDF llevará
este dibujo, armado con lo cargado en las pestañas.» a «El PDF llevará este dibujo, armado con lo
cargado en las pestañas; con el esquema de circulación abierto lleva también el esquema.» Es un
aviso de pantalla y dice lo que la app hace: el esquema depende de su propio botón y eso no se
adivina mirando el botón del PDF.

**Los dos rótulos del túnel** —«Túnel cavas» y «Túnel venas pulm.»— salen de las palabras de
`TGA3D_CIRC.mus`, el recorrido que la app ya publica: «cavas → tunel → valvula mitral → VI →
arteria pulmonar · venas pulmonares → valvula tricuspide → VD → aorta». **No se escribió texto
clínico nuevo.**

### Cambios de evidencia

| qué | antes | después |
|---|---|---|
| *(ninguno)* | — | — |

**Ningún corte, umbral, clase, nivel, tabla o folio se movió.** Verificado con el A/B de 64 escenas
contra HEAD: las únicas siete escenas con diferencia de papel son las que cargan el dato de una
congénita con su casilla de integrar apagada, y lo que cambia ahí es que la sección **entra**, con
las frases que ya tenía.

### Notas de trabajo del barrido de mutaciones (R1)

El barrido de la tanda —`scripts/_mut_p14b.py`, **37 de 37 muertas**— dejó tres mediciones que no
son de evidencia clínica pero que valen para la próxima vez:

1. **Un `display` computado no sirve para medir si un panel está cerrado cuando su padre se
   esconde.** `#cc3d-panel` es hijo de `#cc3d-wrap`, y el envoltorio se esconde al salir de
   congénitas: el computado da «none» pase lo que pase. Lo que lo dice es el `display` **en
   línea**, la clase y la bandera del módulo.
2. **Una condición que llama al dueño con la mano no prueba que la app lo llame.** Las dos
   condiciones de la leyenda del túnel invocaban `cmTunelLeySync()` ellas mismas, así que romper
   las **dos** puertas de la app pasaba en verde. Es la variante suave de la trampa que TC-519
   pagó entera.
3. **Una condición que busca el nombre del dueño DENTRO del texto de la función no mide la
   delegación.** Apagar la rama con un `if (false &&` o poner un `return` antes de la llamada
   deja el nombre escrito ahí. Lo que mide es el marcado **emitido**, o tocar el botón de verdad.

Y una equivalencia que se declara en `docs/PENDIENTES.md` → **P14b-j**: la validación y el
respaldo del resolvedor de colores son inalcanzables con el marcado que la app emite, así que
ninguna mutación los puede hacer observables.

---

## La tanda PANT-14c (2026-11-05/06)

**Esta tanda no abrió un solo PDF de guía, y se declara.** Todo lo que sus textos dicen sale de
registros que la app ya tiene —`CM_SIG`, `CM_SIB`, `CM_SHORT`, `CM_MODS`, `CM_CIRC`, `TGA3D_INFO`
y `TGA3D_CIRC`—, verificados por las tandas que sí leyeron el original. No se escribió un solo
texto clínico nuevo.

### Cambios de evidencia

| qué | antes | después |
|---|---|---|
| contenido clínico nuevo | — | **ninguno** |
| citas agregadas | — | **ninguna** |
| citas retiradas | — | **ninguna** |

### De dónde sale cada texto nuevo del papel (commit 1c)

| parte del texto | registro de la app |
|---|---|
| el título, en siglas | `CM_SIB[k][0]`, `CM_SHORT[k_v]`, `CM_SIG[k][0]` |
| las lesiones con su nombre completo | `CM_SIG[k][1]` («comunicación interauricular», «ductus arterioso», …) y la variante de `CM_MODS[i][2]` |
| la línea de la circulación | `cmEscena(S).circ`, o sea `CM_CIRC` y `TGA3D_CIRC` |
| la leyenda de lo dibujado | `CM_LEY`, que son los rótulos que las dos leyendas de pantalla ya usaban |

### Los dos rótulos nuevos del Rastelli en el 3D (commit 3a)

Salen de las palabras que `TGA3D_INFO.ras` ya usa —«un **túnel** lleva la sangre del **ventrículo
izquierdo a la aorta** a través de la CIV, y un **conducto** lleva la del **derecho a la arteria
pulmonar**»— y de la forma en que la Evidencia de esa sección nombra el segundo: «conducto
ventrículo derecho-arteria pulmonar». Quedan en `Túnel VI-aorta` y `Conducto VD-AP`.

### Las dos entradas nuevas de la leyenda (commit 3g)

`parche`, `sutura` y `coronarias reimplantadas` son las tres cosas que la entrada vieja
—«CIV, parches y suturas»— ya nombraba con un solo color; `cava izquierda persistente` es el
nombre que `CM_SIG.vcs[1]` ya tiene. Ninguna es un nombre nuevo.

### Notas de trabajo (R1)

* **El fondo del lienzo del 3D se midió y no se supuso**: `rgb(24, 28, 39)` en el tema oscuro, que
  es lo que hace comparables los contrastes de los cuatro colores nuevos.
* **La tolerancia del recuento de píxeles por color se midió antes de usarla**: con 46 por canal,
  los brillos de los vasos azules caían dentro del celeste y daban ~500 píxeles de base en todas
  las escenas, incluidas las que no dibujan ninguna cava izquierda. Con 24 la base baja y lo que
  queda es la señal. El control sigue siendo la escena sin la lesión.
* **«Por dentro» es un dato de la escena y su valor por omisión es el de la app, encendido.**
  Forzarlo apagado dejaba los dos túneles sin dibujar —son `in:true`— y el recuento de violeta
  daba **cero en los dos árboles**: un denominador vacío que se lee igual que «el color no se
  aplicó». Medido y corregido antes de reportar nada.

### Los dos encabezados de grupo nuevos de la pestaña de transposición (commit 5c)

«Tipo y cirugía», «Ventrículo sistémico», «Obstrucción y CIV residual» y «Clínica» son los cuatro
grupos que **la orden del médico nombra**, y las cuatro palabras están ya en los rótulos de los
campos que agrupan: `tga_tipo` dice «Tipo», `tga_cirugia` «Cirugía realizada», `tga_func_vd`
«Función del VD sistémico», `tga_obstr_subaortica` «Obstrucción subaórtica» y `tga_civ_residual`
«CIV residual». **No se escribió un solo nombre clínico nuevo.**

### Las separaciones de color, medidas (commit 3a)

Con `scripts/_probe_pant14c_mut.mjs`, sobre el fondo `rgb(15, 17, 23)`:

| medición | valor | lo que la orden pide |
|---|---|---|
| luminancia relativa del violeta oscuro | 0,1004 | — |
| luminancia relativa del violeta claro | 0,3474 | — |
| cociente **entre los dos violetas** | **2,643** | ≥ 1,6 |
| oscuro **contra el fondo** | **2,702** | ≥ 1,5 |
| claro **contra el fondo** | **7,141** | ≥ 1,5 |
| tono del azul | 216,1° | — |
| **distancia de tono** del oscuro al azul | **55,9°** | que se distingan |
| **distancia de tono** del claro al azul | **53,9°** | que se distingan |

### El anillo de la obstrucción: la tangente contra el eje (commit 3d)

Medido en las cinco variantes, con `CM_OBS_BAJO = 0,30`:

| variante | separación entre el punto con tangente y el que baja en Y | tangente |
|---|---|---|
| d-TGA | **0,0609** | 0,049 · 0,979 · −0,196 |
| Jatene | **0,0416** | −0,062 · 0,990 · −0,124 |
| switch auricular | **0,0334** | −0,050 · 0,994 · −0,099 |
| Rastelli | **0,0334** | −0,050 · 0,994 · −0,099 |
| ccTGA | **0,0334** | 0,050 · 0,994 · −0,099 |

El radio del anillo es **0,352** y el de la aorta en su origen **0,320**, o sea 1,1 veces: «igual o
algo mayor», que es lo que la orden pide. **La tolerancia de la condición es 0,002**, muy por debajo
de la separación más chica, así que distingue las dos formas de ubicarlo.

### Notas de trabajo (R2) — las trampas que esta parte de la tanda pagó

* ⚠️ **El arnés de mutaciones escribía el archivo SIN flush, y reportaba sobrevivencias FALSAS.**
  El servidor del suite leía el `index.html` **sin los cambios**, así que el caso pasaba en verde
  sobre una mutación que, aplicada a mano, lo pone rojo —verificado con la 21—. El mismo defecto
  abortó la guarda de md5 en la mutación 24. Con `flush` + `fsync` las muertas pasan de **24 a 33**
  en el mismo barrido. **Un arnés de mutaciones que escribe sin flush se lee igual que «no hay
  cobertura».**
* ⚠️ **En un `input type="hidden"`, `value` y `defaultValue` son el MISMO atributo** —value mode
  «default»—, así que un predicado que compare uno contra el otro **no puede ver** el valor de un
  hidden. Medido: con la exclusión de `pop_esq_pdf` retirada, `popHayDatos()` con la casilla en «1»
  **sigue dando falso**. La exclusión se queda porque declara la intención y protege el día que el
  campo deje de ser hidden, y `pop_esq_pdf` es el **único** hidden con ese prefijo, censado.
* ⚠️ **Los rótulos del 3D del módulo cuelgan de `#cm3d-cv`** —el lienzo— **y no de `#cm3d-cvw`**:
  con el selector acotado al segundo, la condición del de-solape contaba **cero** rótulos y se
  auto-neutralizaba. Son **cinco** visibles con la casilla «Nombres» encendida.
* ⚠️ **Cerrar el panel del esquema no borra lo rasterizado**: `cmEsqPdfData()` devuelve null porque
  la compuerta se cierra, pero `_cmEsqPdf` conserva el dato, así que al reabrir reaparecía **aunque
  el rasterizado estuviera apagado**. Es el freno que tapa al que se muta, y la condición borra la
  variable de verdad.
* ⚠️ **Buscar `repeat(3` en el BLOQUE de una media query no sirve**: el bloque acumula todas las
  reglas de ese ancho del documento, y ahí hay otros selectores con ese reparto. Hay que buscarlo
  **dentro de la regla** del selector.
* ⚠️ **Un ancla por OFFSET DE CARACTERES envejece igual que un número de línea.** TC-686 cortaba
  `cm3dInit` con `slice(i, i + 14000)`, y los commits 3 y 4 le agregaron código a esa función: la
  ventana dejó de llegar a las líneas del resize y dos condiciones daban falso sobre código que no
  se había movido. Hoy se delimita por **balance de llaves**.
* ⚠️ **El censo falla cuando el caso dice el efecto y no el nombre.** Tres de los cuatro rojos que
  destapó la corrida completa —TC-514, TC-685 y TC-689— afirman lo que cambió **por su efecto**
  («la línea se escribió», «la barra SÍ se abre sola»), así que grepear por «Todas las lesiones
  cargadas» o por `secAutoOpen` no los encontró.
* ⚠️ **Un ancla por el nombre de una función no sirve cuando el comentario de al lado la nombra.**
  El comentario que explica el cambio menciona `cmPapelTexto` dos veces, así que buscar el nombre
  pelado lo encontraba aunque la expresión se hubiera reemplazado: hay que buscar la **llamada**,
  con sus paréntesis.


---

## La tanda PANT-17 (2026-11-06) — la Evidencia de congénitas, la ventana aortopulmonar y el color al tocar

**Regla central de la tanda: nada clínico salió de la memoria.** Todo lo que esta tanda escribe
se leyó **en imagen** a 190 ppp o más, con el **folio comprobado en el pie impreso** de la hoja.
Lo que no pasó esa prueba no se escribió y está en `docs/PENDIENTES.md` → **P17-a** y **P17-b**.

### Las reglas de folio, comprobadas en el pie impreso

| documento | regla | comprobada en |
|---|---|---|
| ACC/AHA 2025 de congénitas del adulto (Gurvitz) | folio = e(hoja + 114) | hojas 35, 42, 43, 46, 47, 57, 68, 87, 93 |
| ESC 2020 de congénitas del adulto | folio = hoja + 562 | hojas 35, 36, 42, 49, 65 |
| ESC 2024 de aorta, edición **inglesa** | folio = hoja + 3537 | hojas 26, 105, 110, 111 |
| ESC 2023 de miocardiopatías | folio = hoja + 3502 | hojas 52, 54 |
| AHA/ACC 2024 de miocardiopatía hipertrófica (Ommen) | folio = e(hoja + 1238) | hojas 26, 29 |
| **Yakut 2018, ventana aortopulmonar** | **folio = hoja + 29** | **hojas 1 a 6** |

### El renombre que se paró — hoja 1 de la ACC/AHA

El **título oficial** dice **2025**; la **cabecera corrida** y el **pie** dicen 2026, que es el
año del número de *Circulation* (153:e115-e251, 24 de febrero de 2026). Es el segundo caso de la
condición que la orden fija, así que **no se renombró ninguna cadena**. El censo completo está
en `docs/INVENTARIO_RENOMBRE_ACCAHA.md` y la entrada viva en **P17-e**.

### Tres cosas que el índice daba por buenas y la hoja impresa desmintió

* **ESC 2024, Tabla 69, fila 1** — el superíndice no es «1534» sino **«1534,1535»**: son dos
  referencias y no una.
* **ESC 2024, Tabla 68** — sus filas no llevan un superíndice cada una: llevan **de dos a siete**.
* **ESC 2023, Tabla 20 (reducción septal)** — tiene una **séptima fila** que el índice omite: la
  reparación mitral IIa·C con insuficiencia moderada a grave **tras** una miectomía aislada.

### Yakut 2018 — la ventana aortopulmonar, transcripta

Yakut K, Tokel NK, Ozkan M, Varan B, Erdogan I, Aslamaci MS. «Aortopulmonary window: Clinical
experience of a tertiary center». *Turk Gogus Kalp Damar Cerrahisi Dergisi* 2018;26(1):30-37.
doi:10.5606/tgkdc.dergisi.2018.14880. **Serie de casos retrospectiva de un solo centro.**

* **Hoja 1 = folio 30.** Treinta pacientes, mayo de 1998 a junio de 2016. Edad media al
  diagnóstico 22,5 ± 52 meses (3 días a 17 años); a la cirugía 8,2 ± 14,4 meses (7 días a 60
  meses); seguimiento medio 6,4 ± 4,8 años (5 meses a 16 años).
* **Hoja 2 = folio 31, clasificación de Mori, literal:** «Type 1 is a small defect midway between
  the semilunar valves and the pulmonary bifurcation; type 2 is a more distal defect, the distal
  border of which is formed by the pulmonary bifurcation. This type is more commonly associated
  with aortic origin of the right pulmonary artery; and type 3, a large, confluent defect
  involving essentially the entire aortopulmonary septum.»
* **Hojas 4 y 5 = folios 33 y 34.** Diagnóstico: ecocardiografía en 19; más angiografía por
  cateterismo en 8; más angiotomografía en 1; más resonancia en 1; y 1 durante la reparación de
  una interrupción del arco aórtico y un ductus. Anomalías asociadas 18/30 (60 %); cardiopatía
  compleja 7/30 (23 %). No operados 4 — tres por Eisenmenger y uno por cardiopatía compleja con
  una anomalía congénita mayor. Operados 26, todos con circulación extracorpórea bajo parada
  cardiopléjica: parche 24, división más parche 1, división más sutura primaria 1. Mortalidad
  precoz y tardía **cero**; 2 reoperaciones (7,7 %). Hemodinamia de los operados: Qp/Qs 3,7
  (0,6-6,9); PAP media 48,6 mmHg (27-71); presión aórtica media 58,4 mmHg (46-81); RVP media 3,7
  unidades (0,9-8); RVS media 18,1 unidades (8,6-27,8).
* **Hoja 6 = folio 35, dos frases literales:** «The defect was unable to be identified by
  echocardiographic examination in three patients with Eisenmenger syndrome. These patients were
  diagnosed during catheter angiography to identify the etiology of pulmonary hypertension.» y
  «Simple ligation is not recommended for the surgical repair of APW.»
* **Hoja 8, referencia 13, tal como el artículo la escribe:** «Mori K, Ando M, Takao A, Ishikawa
  S, Imai Y. Distal type of aortopulmonary window. Report of 4 cases. Br Heart J 1978;40:681-9.»
  Ese documento **no está en la biblioteca**, así que se reproduce como texto y **sin corchete**.
* **Diferencias internas del propio artículo, que se usan del texto de resultados y no se
  comentan:** la resistencia pulmonar aparece como 3,7 UI y además como 3,8 U/m²; la
  valvuloplastia, a los 14 meses y además a los dos años.
* **Lo único que una guía publica sobre esta lesión**, verificado en imagen: ACC/AHA 2025, hoja
  93, folio **e207**, recomendación 11 — en el síndrome de Eisenmenger el cierre de **cualquier**
  cortocircuito intracardíaco o vascular no debe realizarse. La guía no nombra la ventana y su
  frase alcanza a cualquier cortocircuito. En su fuente la fila lleva Clase 3: Daño · Nivel B-NR;
  la sección no los publica → **P17-d**.

### Cambios de evidencia

| qué | antes | después | fuente |
|---|---|---|---|
| Ductus — Evidencia | sin cuestionario | 13 preguntas de tres estados | ACC/AHA 2025 hojas 46-47 (e160-e161); ESC 2020 hoja 36 (598) |
| Coartación — Evidencia | sin cuestionario | 13 preguntas, 5 pre-respondibles | ESC 2024 Tabla 69 hoja 111 (3648); ACC/AHA 2025 hoja 57 (e171); ESC 2020 hoja 42 (604) |
| Fallot reparada | una sección | **dos**: la nueva, de ventrículo derecho y arritmias | ACC/AHA 2025 hoja 68 (e182) |
| Estenosis pulmonar | dos columnas | **tres**: las condiciones de la ACC/AHA | ACC/AHA 2025 |
| Bicúspide — conclusión | sin preguntas | 11 preguntas | ESC 2024 Tabla 68 hojas 110-111 (3647-3648) |
| MCH obstructiva | sin preguntas | 13 preguntas | ESC 2023 Tablas 18 y 20, hojas 52 y 54 (3554 y 3556) |
| **Ventana aortopulmonar** | **sin Evidencia** | **sección nueva, 6 preguntas, SIN clase ni nivel** | **Yakut 2018** + ACC/AHA 2025 hoja 93 (e207) |
| ESC 2024 Tabla 69, fila 1 | un superíndice | **dos**: 1534 y 1535 | hoja 111, folio 3648 |
| ESC 2023 Tabla 20 | seis filas | **siete** | hoja 54, folio 3556 |
| Control de las diez secciones | sin censo | censo por clase y por folio | `docs/CONTROL_EVIDENCIA_P17.md` |

### Lo que esta tanda NO escribió, y por qué

La TAVI sobre bicúspide de la ESC/EACTS 2025 (el PDF de la biblioteca es la versión adelantada y
su pie imprime «36», no 4670; «bicuspid» aparece en esa hoja sólo en las abreviaturas); el valor
normal del índice de Tei del ventrículo izquierdo (ninguna fuente de la biblioteca lo publica);
el conducto del ventrículo derecho a la arteria pulmonar (el selector de la aplicación no tiene
ese valor); las ocho hojas que no se abrieron (ESC 2023 47, 48, 51 y 55; Ommen 32, 33, 34 y 38);
y las Clase I y Clase III que falten en las diez secciones de control. Todo en **P17-a**,
**P17-b** y **P17-c**.

## La tanda PANT-17b (2026-11-06)

**CINCO hojas leidas EN IMAGEN a 200 ppp, con el folio comprobado en el pie impreso de cada
una.** El renderizado se hizo con PyMuPDF sobre una copia; la biblioteca no se toco.

| documento | hoja | pie impreso | que trae |
|---|---|---|---|
| ACC/AHA 2025 de congenitas del adulto (Gurvitz) | 35 | «February 24, 2026  **e149**» | apartado 4.1.1, tabla de la CIA: 13 recomendaciones |
| ACC/AHA 2025 | 39 | «**e153**» | apartado 4.1.2, tabla de la CIV: 7 recomendaciones |
| ACC/AHA 2025 | 42 | «**e156**» | apartado 4.1.3, tabla del defecto del septo auriculoventricular |
| ACC/AHA 2025 | 45 | «**e159**» | tabla de conexiones venosas pulmonares anomalas (continuacion) |
| ACC/AHA 2025 | 87 | «**e201**» | apartado 4.4.5, tabla del Fontan: 23 recomendaciones |
| ESC 2020 de congenitas del adulto (inglesa) | 40 | «**602**» | tabla de intervencion en la estenosis supravalvular aortica |
| ESC 2020 | 41 | «**603**» | tabla de intervencion en la estenosis subaortica |
| ESC 2020 | 57 | «**619**» | tabla de intervencion tras la operacion de switch auricular |

Las dos reglas de folio quedan comprobadas una vez mas: **ACC/AHA folio = hoja + 114** (hoja 35 →
e149, 39 → e153, 42 → e156, 45 → e159, 87 → e201) y **ESC 2020 folio = hoja + 562** (hoja 40 →
602, 41 → 603, 57 → 619).

⚠️ **El pie de las hojas interiores de la guia americana dice «2026 ACHD Guideline»**, que es el
anio del numero de *Circulation* (2026;153:e115-e251). El titulo oficial dice 2025 y el nombre
**«ACC/AHA 2025» no se renombra**, que es lo que `P17-e` decidio en PANT-17.

### Lo que se transcribio, y que se escribio con ello

| recomendacion, como la hoja la imprime | clase | donde entro |
|---|---|---|
| CIA n.º 2 — «Adults with an unrepaired ASD and PAH should undergo risk assessment and management in consultation with pulmonary hypertension specialists to improve outcomes» | 1 · B-NR | bloque fijo de la CIA |
| CIV n.º 3 — «Adults with a VSD (repaired or unrepaired) and PAH should be followed by specialists with expertise in ACHD and pulmonary hypertension to reduce morbidity and mortality» | 1 · C-LD | bloque fijo de la CIV |
| DSAV n.º 2 — «Adults with an AVSD (repaired or unrepaired) and PAH should be managed by clinicians with pulmonary hypertension expertise to improve outcomes» | 1 · C-LD | **pregunta** nueva del defecto del septo AV |
| CVPA n.º 8 — «For adults with APVCs who have a normal to mildly enlarged right ventricle and whose Qp:Qs is <1.5, surgical repair is not indicated, given the absence of data to support benefit» | **3: No Benefit** · B-NR | **pregunta** nueva de la conexion venosa anomala |
| Fontan n.º 3 — cateterismo en el candidato a paliacion o a conversion | 1 · C-EO | bloque fijo del Fontan |
| Fontan n.º 7 — protocolos de angiotomografia que eviten falsos negativos y positivos | 1 · C-EO | bloque fijo del Fontan |
| Fontan n.º 14 — estimulacion auricular programada para minimizar la ventricular | 1 · B-NR | bloque fijo del Fontan |
| Fontan n.º 16 — revision pretrasplante por un comite multidisciplinario | 1 · C-EO | bloque fijo del Fontan |

Las ocho estan **parafraseadas en espaniol**; ninguna textual pasa de quince palabras.

### Lo que se leyo y NO hizo falta escribir

- **ESC 2020, hoja 41, folio 603** — la Clase I · C de la estenosis subaortica (sintomas y
  gradiente medio de 40 mmHg o mas, o insuficiencia aortica severa) **ya estaba** en la app.
- **ESC 2020, hoja 40, folio 602** — la Clase I · C de la supravalvular (sintomas y gradiente
  medio de 40 mmHg o mas) **ya estaba**.
- **ESC 2020, hoja 57, folio 619** — la Clase III · C del switch auricular («el cerclaje de la
  arteria pulmonar en el adulto, como entrenamiento del ventriculo izquierdo con switch arterial
  posterior, no se recomienda») **ya estaba**, escrita «cerclaje» y no «banding».

### Cambios de evidencia

| que | antes | despues |
|---|---|---|
| CIA, recomendaciones publicadas | 12 | **13** |
| CIV, recomendaciones publicadas | 6 | **7** |
| Defecto del septo AV, preguntas | 13 | **14** |
| Conexion venosa anomala, preguntas | 9 | **10** |
| Fontan, recomendaciones publicadas | 9 | **13** |
| Un corte, un umbral, un grado o una clase que se moviera | — | **ninguno** |


## La tanda PANT-18 (2026-11-06) — la prótesis aórtica, parte 1 de 5

**Documento.** ASE 2024 — Zoghbi W y col., *Recommendations for Evaluation of Prosthetic Valves
With Echocardiography and Doppler Ultrasound*, **J Am Soc Echocardiogr 2024;37:2-63**.
Archivo `Zoghbi_2024_Protesis.pdf` de `05_Protesis_valvulares`, 62 hojas.

**Regla de folio: folio = hoja + 1, COMPROBADA EN EL PIE IMPRESO de las dos hojas leídas.**
La hoja 18 remata «Journal of the American Society of Echocardiography · Volume 37 Number 1 ·
Zoghbi et al **19**» y la hoja 19 «**20** · Zoghbi et al · Journal of the American Society of
Echocardiography · January 2024». Renderizado a **300 ppp**.

### Tabla 5 — hoja 18, folio 19

«Doppler parameters of prosthetic valves in the aortic valve position». Las tres columnas son
*Normal*, *Possible stenosis* y *Suggests significant stenosis*.

**Bloque «Appropriate for all prosthetic aortic valves»**

| parámetro | normal | posible | significativa |
|---|---|---|---|
| Jet velocity contour\* | Triangular, early peaking | Triangular to intermediate | Rounded, symmetric |
| Acceleration time, msec\* | `<80` | `80-100` | `>100` |
| Acceleration time/LV ejection time ratio | `<0.32` | `0.32-0.37` | `>0.37` |
| Peak velocity, m/sec `†‡` | `<3` | `3-4` | `≥4` |

**Bloque «Specific AVR considerations» → SAVR**

| parámetro | normal | posible | significativa |
|---|---|---|---|
| Mean gradient, mm Hg `†` | `<20` | `20-34` | `≥35` |
| DVI `§¶` | `>0.35` | `0.25-0.35` | `<0.25` |
| EOA `§` | Reference EOA ± 1 SD | 1 SD smaller than reference EOA | 2 SDs smaller than reference EOA |

**Bloque «TAVI (change from baseline)»**

| parámetro | normal | posible | significativa |
|---|---|---|---|
| Mean gradient `†` | Change `<10` mm Hg from baseline | Increase of `10-19` mm Hg | Increase `≥20` mm Hg |
| DVI `§¶` | Change `<0.1` or 20% from baseline | Decrease `0.1-0.19` or 20%-39% | Decrease `≥0.2` or `≥40%` |
| EOA `§` | Change `<0.3` cm² or 25% | Decrease of `0.3-0.59` cm² or 25%-49% | Decrease `≥0.6` cm² or `≥50%` |

**Notas al pie, textuales**

- «Significant stenosis should meet at least one flow-dependent (i.e., velocity and mean gradient)
  and one flow-independent (i.e., EOA or DVI) parameter.»
- `*` «This can be affected by LV function and heart rate.»
- `†` «Flow dependent.»
- `‡` «Valid with normal stroke volume (50-90 mL) and flow rates (200-300 mL).»
- `§` «Flow independent.»
- `¶` «DVI calculated using VTI as in Table 4.»
- `‖` «Baseline defined as TTE performed under stable hemodynamic conditions.»

**⚠️ EL ASTERISCO NO ALCANZA A LA FILA DEL AT/ET.** El índice de lectura de la orden afirma que el
AT y el AT/ET «pueden cambiar con la función del VI y la frecuencia cardíaca». Verificado en la
imagen **y** en la capa de texto: el `*` está sobre «Jet velocity contour» y sobre «Acceleration
time, msec», y la fila «Acceleration time/LV ejection time ratio» **no lo lleva**. El comentario
del propio archivo ya lo decía bien desde la Fase 2 («está marcada sobre el AT y sobre el contorno
del jet, y NO sobre el AT/ET»). **Lo que la app escribe se lo atribuye sólo al AT.** → `P18-a`.

**⚠️ LA TABLA NO DA NINGÚN CORTE ABSOLUTO PROPIO DE TAVI.** Sus tres filas de TAVI son las tres de
cambio respecto del basal; el contorno del chorro, el AT, el AT/ET y la velocidad pico están en el
bloque que vale para todas las prótesis aórticas, que sí es absoluto. **No hay en la tabla una
frase que diga si los cortes absolutos del reemplazo quirúrgico valen o no para TAVI.** Es la
condición que el commit 6 pone, y por eso ese commit se pudo hacer.

### Figura 13 — hoja 18, folio 19

Pie, textual: «Algorithm for initial evaluation of elevated peak prosthetic aortic jet velocity
incorporating DVI, jet contour, and measures of acceleration time (AT) and the ratio of AT to
ejection time (ET). Improper PW Doppler sample volume influences both DVI and EOA calculations:
too close to the valve will increase DVI and EOA, while too far (apical) will decrease them.»

- Entrada: «Prosthetic Aortic Jet Velocity > 3 m/s»
- **Jet Contour** → **Early Peak**: `AT < 100 ms`, `AT/ET < 0.37` · **Late Peak**: `AT > 100 ms`,
  `AT/ET > 0.37`
- **DVI** → `≥ 0.30` · `0.29 - 0.25` · `< 0.25`
- Desenlaces: **Normal AVR** `§` · **Possible Stenosis** `*§` · **Stenosis** `*§`
- Caja de **Normal AVR**: «Indexed EOA (cm²/m²): `>0.85`: High flow state; `<0.85`:
  **Patient-prosthesis mismatch**»
- `*` «Valve stenosis is further substantiated by EOA compared to respective reference values of
  similar valve type and size.»

**Las dos cosas que esta figura sostiene en la aplicación:** usa el AT y el AT/ET **juntos** y para
describir el **contorno del chorro** (lo que dice la nota corregida del commit 3), y ubica el
**desajuste protésico-paciente dentro de la rama de DVI normal**, es decir en una prótesis que no
obstruye (lo que sostiene la regla del commit 7).

### El texto que esta tanda RETIRÓ, literal

La nota del AT decía, carácter por carácter:

> «El AT solo NO establece estenosis protésica: la guía exige además un parámetro dependiente del
> flujo (velocidad o gradiente medio) y uno independiente (AEO o DVI). Se afecta por la función
> ventricular izquierda y por la frecuencia cardíaca. Corte de la Tabla 5 — el algoritmo de la
> Figura 13 de la misma guía usa 100 ms como único punto de corte, así que la banda 80–100 ms no es
> sospechosa por ese camino.»

Se retiró la tercera oración: enfrenta dos partes del mismo documento y concluye de la comparación,
que es lo que la regla fija del proyecto prohíbe, y además invita a descontar la banda que la fila
de arriba pinta de amarillo.

### Cambios de evidencia de esta tanda

| # | qué | de dónde | hoja · folio |
|---|---|---|---|
| 1 | la nota del AT deja de enfrentar la Figura 13 con la Tabla 5 | Figura 13 | 18 · 19 |
| 2 | la nota dice que la Figura 13 usa el AT **y** el AT/ET para el contorno del chorro | Figura 13 | 18 · 19 |
| 3 | la función del VI y la frecuencia se le atribuyen **sólo al AT** | nota `*` de la Tabla 5 | 18 · 19 |
| 4 | Referencias publica los tres tramos del AT | Tabla 5 | 18 · 19 |
| 5 | Referencias publica los tres tramos del AT/ET | Tabla 5 | 18 · 19 |
| 6 | Referencias publica la regla de integración de la nota general | nota general de la Tabla 5 | 18 · 19 |
| 7 | la fila del AT/ET aplica `<0,32` / `0,32-0,37` / `>0,37` con el operador estricto | Tabla 5 | 18 · 19 |
| 8 | la TAVI se gradúa con los cortes absolutos de la quirúrgica | bloque «todas las prótesis aórticas» + ausencia de cortes absolutos de TAVI | 18 · 19 |
| 9 | la salvedad de TAVI dice que la tabla expresa los tres como cambio respecto de un estudio previo | bloque TAVI y nota `‖` | 18 · 19 |
| 10 | el desajuste no se escribe con una estenosis significativa | Figura 13, caja «Normal AVR» | 18 · 19 |

**Ningún corte se movió.** Los seis de la Tabla 5 que la app ya aplicaba —Vmax, AT, AT/ET,
gradiente medio SAVR, DVI y la regla de integración— coinciden uno por uno con la imagen, igual
que los había dejado el censo de la tanda W1.

---

# La tanda PANT-19 — el catálogo de prótesis por modelo y tamaño (2026-11-06)

**ASE 2024 — Zoghbi W y col., «Guidelines for the Evaluation of Prosthetic Valve Function With
Cardiovascular Imaging», *J Am Soc Echocardiogr* 2024;37:2-63.** Archivo
`Zoghbi_2024_Protesis.pdf` de `~/Desktop/EcoSmart_Biblioteca_Fuentes/05_Protesis_valvulares/`,
**62 hojas**. Todo lo de esta tanda se leyó **en imagen a 300 ppp** y se cruzó con la capa de
texto por coordenadas; donde las dos difieren, manda la imagen.

⚠️ **Los tres archivos de esa carpeta son el MISMO documento con md5 distinto**
(`ASE 2024 Apendice.pdf`, `ASE protesis 2024.pdf`, `Zoghbi_2024_Protesis.pdf`): 62 hojas cada uno
y las mismas primeras líneas en las 62. Se usa el tercero, que es el que leyó PANT-18.

## La regla de folio, comprobada en las ONCE hojas del apéndice

**Folio = hoja + 1**, verificado en el encabezado impreso de cada una, no deducido de dos:

| hoja | lo que dice el encabezado |
|---|---|
| 50 | «Zoghbi et al **51**» |
| 51 | «**52** Zoghbi et al» |
| 52 | «Zoghbi et al **53**» |
| 53 | «**54** Zoghbi et al» |
| 54 | «Zoghbi et al **55**» |
| 55 | «**56** Zoghbi et al» |
| 56 | «Zoghbi et al **57**» |
| 57 | «**58** Zoghbi et al» |
| 58 | «Zoghbi et al **59**» |
| 59 | «**60** Zoghbi et al» |
| 60 | «Zoghbi et al **61**» |

Y la Tabla 5 se releyó en la hoja 18, cuyo encabezado remata «Zoghbi et al **19**».

## Lo que cada tabla imprime, y lo que NO

| tabla | hojas · folios | título impreso | modelos | tamaños | celdas con dato |
|---|---|---|---|---|---|
| **A4** aórtica quirúrgica | 52-57 · 53-58 | «Normal Doppler echocardiographic values for surgical prosthetic aortic valves» | **49** | 211 | **523** |
| **A1** SAPIEN | 50 · 51 | «… for percutaneous SAPIEN valves in native aortic stenosis by valve size» | 3 | 15 | — |
| **A2** CoreValve / Evolut R | 50 · 51 | «… for percutaneous CoreValve and Evolut R valves by valve size in native aortic stenosis» | 2 | 10 | — |
| **A3** valve-in-valve aórtico | 51 · 52 | «Doppler echocardiographic parameters for percutaneous aortic ViV at 1 year after the procedure» | 4 | 4 | — |
| A1 + A2 + A3 | | | **9** | **29** | **78** |
| **A5** mitral quirúrgica | 57-60 · 58-61 | «Normal Doppler echocardiographic values for surgical prosthetic mitral valves» | **30** | 122 | **391** |
| **A6** SAPIEN mitral | 60 · 61 | «Mean Doppler echocardiographic gradients for normal SAPIEN Valves placed percutaneously in the mitral position» | **no se carga** | — | — |

**Notas al pie, textuales:**
- A4: «Data are expressed as mean ± SD. Modified from Rajani *et al.*²³¹»
- A1 y A2: «*NA*, Not applicable.» · «Data are expressed as mean ± SD. Data are modified from Hahn *et al.*¹¹ with permission.»
- A3: «*THV*, Transcatheter heart valve.» · «Data are expressed as mean ± SD. Data are derived from the respective publications.»
- A5: «Data are expressed as mean ± SD. Modified from Rosenhek *et al.*²³²»
- A6: «*NA*, Not applicable; *ViMAC*, valve–in–mitral annular calcification.» · «Data are expressed as median (IQR) or as mean ± SD. Data are in millimeters of mercury from each publication. Data for individual valve size are computed from Eleid *et al.*¹⁴⁰ None of the SAPIEN valves had >2+ MR.» · «\*Limited data, no SD reported.»

## La Tabla 5, fila de la EOA — hoja 18, folio 19

Bloque «Specific AVR considerations → SAVR», fila `EOA §`, **textual**:

| Normal | Possible stenosis | Suggests significant stenosis |
|---|---|---|
| `Reference EOA ± 1 SD` | `1 SD smaller than reference EOA` | `2 SDs smaller than reference EOA` |

La nota `§` dice «Flow independent». La nota general, textual: «Significant stenosis should meet
at least one flow-dependent (i.e., velocity and mean gradient) and one flow-independent (i.e.,
EOA or DVI) parameter.»

⚠️ **Los tres textos son claros en lo que gradúan.** Lo que la tabla **no** resuelve son los
bordes: el «± 1 SD» de la columna normal se superpone con «1 SD smaller», y una EOA **por encima**
de la del modelo no cae en ninguna de las tres. La aplicación lo resuelve por **complemento** y lo
declara en `docs/PENDIENTES.md` → **P19-b**.

## Las diez filas de control del índice, verificadas en imagen

| # | fila | lo leído | ¿coincide con el índice? |
|---|---|---|---|
| 1 | A4 · St. Jude Medical Standard 23 | pico 21,8 ± 7,5 · medio 13,4 ± 5,6 · EOA 1,6 ± 0,4 | ✅ |
| 2 | A4 · Medtronic Mosaic 23 | pico 23,8 ± 11,0 · medio 13,7 ± 4,8 · EOA 1,5 ± 0,4 | ✅ |
| 3 | A4 · Abbott Trifecta 23 | sin pico · medio 7,2 ± 2,8 · EOA 1,81 ± 0,30 | ✅ |
| 4 | A4 · Edwards Mira 25 | EOA «1.9» **sin desvío** | ✅ |
| 5 | A4 · St. Jude Haem Plus 21 | medio «10.6 ± 5.1**)**», con un paréntesis de más | ✅ |
| 6 | A4 · Edwards Mosaic / Medtronic Mosaic | dos filas distintas con valores distintos | ✅ |
| 7 | A1 · SAPIEN 3 «All sizes» | EOA 1,66 ± 0,38 · GM 11,18 ± 4,35 · DVI 0,43 ± 0,09 | ✅ |
| 8 | A3 · SAPIEN 3 | pico 33,93 ± 10,11 · medio 27,00 ± 10,20 · EOA 1,07 ± 0,32 | ✅ |
| 9 | A5 · Carpentier-Edwards Perimount 29 | medio 6,0 ± 1,41 · V pico 1,8 ± 0,19 · PHT 76 ± 17,9 · EOA 2,02 ± 0,57 | ✅ |
| 10 | A5 · Hancock II y Medtronic Mosaic | impresos idénticos en las cinco columnas y los cinco tamaños | ✅ |
| 11 | A5 · St. Jude Medical 27 | pico 11 ± 4 · medio 5 ± 1,82 · V pico 1,61 ± 0,29 · PHT 75 ± 10 · EOA 1,67 ± 0,17 | ✅ |

**Las once coinciden.** Lo que no coincidió con el índice es de **estructura**, no de celdas, y
está en **P19-a**.

## Cambios de evidencia

| # | qué | antes | ahora | fuente |
|---|---|---|---|---|
| 1 | el catálogo aórtico quirúrgico | no existía | 49 modelos, 211 tamaños, 523 celdas | A4, hojas 52-57, folios 53-58 |
| 2 | el catálogo transcatéter | no existía | 9 modelos, 29 tamaños, 78 celdas | A1 y A2 (hoja 50, folio 51), A3 (hoja 51, folio 52) |
| 3 | el catálogo mitral quirúrgico | no existía | 30 modelos, 122 tamaños, 391 celdas | A5, hojas 57-60, folios 58-61 |
| 4 | la EOA como eje independiente del flujo | «no se evalúa» | se evalúa con un modelo quirúrgico del catálogo con desvío | Tabla 5, hoja 18, folio 19 |
| 5 | la salvedad de la tarjeta | «esta aplicación no registra marca ni modelo» | «en este estudio no hay un modelo del catálogo cargado —se carga con el botón Modelo y tamaño—» | la propia aplicación |
| 6 | el globo ⓘ `ea-prot-sev` | «El área valvular NO gradúa una prótesis … no registra marca ni modelo» | «El área valvular gradúa una prótesis sólo con el modelo cargado …» | la propia aplicación |
| 7 | la EOA indexada predicha | no existía | EOA esperada ÷ ASC, con los cortes de la Tabla 7 por IMC | Tabla 7, hoja 19, folio 20 (ya implementada) |

**Ningún corte de la aplicación se movió por esta tanda.** Los de la Tabla 7 y los de la Tabla 5
son los que ya estaban; lo único nuevo son los tres de la fila de la EOA (−1 DE y −2 DE), que
hasta hoy no se aplicaban.

## Notas de trabajo (R1)

- **El símbolo ± se lee por GEOMETRÍA**, porque el PDF lo codifica como el carácter «6». El glifo
  mide 6,6 pt y un dígito 4,4: si el ancho real de un token supera en ~2,2 pt el ancho esperado de
  sus caracteres, uno de sus «6» es el símbolo. Lee bien los dos casos difíciles —«11 ± 6», donde
  el seis es un desvío de verdad, y «21.46», que es «21.4 ±» pegado—. **12 de 12** celdas de
  control contra la imagen.
- **El nombre y el descriptor se separan por la FUENTE del PDF** (`AdvPSA183` romana contra
  `Advhelvneue-italic` cursiva). El PDF codifica la mayúscula inicial del span cursivo en la
  fuente romana en siete filas de la A4 («Biocor **S**» + «tented porcine»): se repone
  mecánicamente.
- **El extractor de texto plano NO sirve como fuente** y se usó sólo como cruce: devuelve el ±
  como «6» y pega los superíndices de referencia al nombre («SAPIEN XT100,230»).
- **La cantidad de decimales que la pantalla publica puede tener un cero final menos que la
  tabla** —«1.81 ± 0.3» donde el papel imprime «1.81 ± 0.30»—: la tabla de datos guarda el
  **número** y JS lo serializa sin ceros no significativos. El número es el mismo; lo impreso
  queda literal en la transcripción. Declarado en **P19-f**.

---

# La tanda PANT-22 (2026-11-07) — los textos que comparaban fuentes

⚠️ **ESTA TANDA NO ABRIÓ UN SOLO PDF DE GUÍA, Y SE DECLARA.** No agrega contenido clínico: lo que
hace es **retirar** de los textos ya escritos la oración o la parte que compara dos fuentes, que
juzga una, o que declara una ausencia como hallazgo, dejando a cada fuente por lo que ella dice,
con la **misma** hoja y el **mismo** folio que ya traía.

**La regla que la gobierna es la REGLA FIJA del 2026-11-04** —«Ningún texto habla mal de las
guías»— que nació en PANT-13. Es su **segunda** aplicación: PANT-13 la aplicó a Masas y al resto de
la pantalla, y ésta a la **Evidencia** y a **Referencias**.

## Las veintinueve cadenas

### Las siete del commit 4 — Hemodinámica y prótesis mitral

| # | dónde | lo que salió (literal) | lo que queda |
|---|---|---|---|
| 1 | nota del bloque del Forrester | «…de modo que el 2,2 justo cae **de un lado distinto** del que resuelve la clasificación original. **Del otro lado coincide**: …así que el 18 exacto tampoco está definido acá.» | «Esta aplicación marca hipoperfusión con un índice cardíaco de 2,2 o menos y congestión cuando la presión capilar supera los 18 mmHg.» |
| 2 | ⓘ del índice cardíaco | «**sale de la columna** del Shock Trial…, que es una **tabla comparativa de definiciones**. La tabla de fórmulas del folio 162 **no publica** el índice cardíaco» | cada fuente en su oración: la ESC/ERS 2022 con su rango de 2,5 a 4,0 (folio 30), la Tabla 1 del consenso argentino con su columna (folio 2), lo que la app hace, y de dónde salen las fórmulas (folio 162, en afirmativo) |
| 3 | ⓘ de la resistencia vascular sistémica | «**Los dos libros de referencia no coinciden** en un rango único, y por eso…» | lo que la app hace —publicar el número sin banda— y después cada libro en su oración: 1.170 ± 270 (Tabla 11.2, folio 260) y 1.100 con intervalo de 700 a 1.600 (Tabla 19-3, folio 375) |
| 4 | prótesis mitral, desajuste | «**Las dos definiciones … de la misma guía no coinciden**» | las dos definiciones, que ya estaban cada una en su oración con sus números |
| 5 | ídem, ejemplo | «Para un IMC de 30 o más **las dos versiones se contradicen**: una AEO indexada de **1,1 cm²/m²** es moderada por el texto y normal por la tabla» | «La calculadora de esta aplicación aplica la **Tabla 7**, la estratificada por IMC.» |
| 6 | ídem, ESC/EACTS 2025 | «**Y hay una tercera voz:**» | la oración entera de la guía, con su «faltan definiciones establecidas», que es lo que la fuente dice de **sí misma** y la regla excluye |
| 7 | ídem, ACC/AHA 2020 | «**coincide con la europea en**» | «La ACC/AHA 2020 indica la reintervención quirúrgica…», con su clase, su nivel y su salvedad del valve-in-valve aórtico |

### Las veintidós del commit 5

| grupo | cuántas | lo que salió |
|---|---|---|
| títulos de bloque | 4 | «Las diferencias entre las dos guías, **sin resolver**» (×3) y su singular → **«Lo que cada guía publica»**. Las líneas y los números del bloque no se movieron |
| tramos y notas de congénitas | 13 | la insuficiencia tricuspídea «que pide cada guía»; el umbral de resistencia (10 contra 5 unidades Wood); el tramo de **2 a 3 unidades Wood** (×3, → «lo fija cada guía en su propia línea»); la clase de la terapia combinada; la del cierre aislado por embolia; la primera línea del tratamiento dirigido; el «**no dicen lo mismo**» de la utilidad incierta; el «la ACC/AHA 2025 **no gradúa nada por encima** de 8 unidades Wood» (×2 → «**gradúa hasta** 8 unidades Wood», afirmativo y con el mismo número); la fracción de eyección con 60 exactos (×2); el Qp:Qs de 1,5 (×2); y el «**la guía no coincide consigo misma**» de la CIV |
| válvulas y prótesis | 4 | la nota «Coincide con la europea **y con mejor nivel de evidencia** (B-NR contra C)» → «Nivel B-NR, acotada a la regurgitación protésica severa.»; la línea de la ACC/AHA de la prótesis aórtica; el «**Y discrepan** en la auricular» de la tricúspide —donde además sale «**y con clase más baja**», que es un juicio—; y «Las dos **coinciden en el número y difieren** en el nivel de evidencia» de la bicúspide |
| Fallot, subaórtica | 4 | dos y dos |
| «ninguna guía / ninguna fuente» | 4 | la constricción en su fila y en su ficha, y la reparabilidad mitral en la pantalla (`REPAR_PRIM_TXT`) y en su línea de Evidencia. Las cuatro pasan a decir, en afirmativo, que el recuento y el criterio son **propios de la aplicación**, con su Figura S1 |
| sueltas | 5 | el VTI del reverso diastólico aórtico; la nota de fabricante de la orejuela y su punto de referencia del orificio; la edición 2024 de la miocardiopatía hipertrófica; y el estadio de la insuficiencia mitral secundaria («**A diferencia de la primaria**») |
| Referencias | 1 | el foramen oval decía «las dos guías **no coinciden** sobre cómo ese ensayo lo definió». Cada una queda por lo que escribe, con su folio, y la advertencia que evita el error —que el tamaño del shunt está «definido de manera variable»— **la sostiene la propia nota al pie citada**. Las 10 microburbujas de Pristipino y las 20 del RESPECT siguen |

⚠️ **Y UN ENCABEZADO, EN LA TARJETA DE CRITERIOS DE LA MIOCARDIOPATÍA HIPERTRÓFICA:** «Dónde no
coinciden» → **«Qué dice cada guía»**. Sus **siete filas no se tocaron**: la tabla es comparativa
**por diseño** —dos columnas, una por guía— y cada fila ya pone lo que cada guía dice en **su**
columna. Rediseñarla no es de esta tanda → **P22-a**.

## Ningún número se perdió, salvo uno, y está declarado

Contado **valor por valor** contra `e727fe2` en las **diez** secciones medidas y en Referencias:
cero folios, hojas, tablas y clases perdidas. Hemodinámica conserva sus **32** folios, 1 hoja, 11
tablas y 3 clases; la prótesis mitral sus 4 folios, 4 hojas, 11 tablas y 9 clases.

**El único valor que sale en toda la tanda es el «1,1 cm²/m²»** del ejemplo de la prótesis mitral:
era el valor que **ilustraba la contradicción** y no vive en ningún otro lado de la sección, así que
no se puede conservar sin conservar la comparación que la regla prohíbe. **Los cinco cortes de las
dos definiciones —1,2, 0,90, 1,0, 0,75 y el 30 del IMC— siguen enteros.** → **P22-a**, y lo fija
**TC-751 (C3)**.

## El censo: cómo se hace y cómo NO

- **Dos caminos, cada uno con su denominador declarado:** el **DOM abierto** con los globos de cada
  fila desplegados —de 3.906 a 18.947 caracteres por sección, y 75.136 en Referencias— y las
  **cadenas de datos** de los quince registros `*_PREG`.
- ⚠️ **EL GREP CRUDO NO SIRVE:** con los mismos patrones devuelve **469** líneas y la enorme mayoría
  son **comentarios**, que en esta casa van sin tilde y sin pulir a propósito. El filtro que sirve
  cuenta comillas y se queda sólo con lo que está **dentro de una cadena literal**: **89** cadenas
  al abrir la tanda y **46** al cerrarla.
- **CONTROL POSITIVO**, en los dos commits: las **seis** cadenas viejas, inyectadas como texto, se
  detectan las seis. **CONTROL NEGATIVO**: la válvula tricúspide y la reparabilidad mitral dan
  **cero** en los **dos** árboles.

### Las dos formas que quedan y NO caen bajo la regla

Son **«el folio impreso coincide con la hoja del PDF»**, dos veces: es la **regla de folio** de una
fuente —cómo se numera— y no una comparación con otra. Declarado.

### Y una forma que NO entra en la lista de las secciones

**«no gradúa»**, cuando el sujeto es un gradiente, un cociente o una tabla y no una guía: «esta
lista no gradúa ni concluye» es lo que la app dice de **sí misma**. Entra sólo en el censo de
**notas de tramo**, donde el sujeto es siempre una guía (`PROH_TRAMO`).

⚠️ **TRES DENOMINADORES VACÍOS, CORREGIDOS ANTES DE CREERLE A LA MEDICIÓN:** la sonda sembraba
`tdf_ip_rf` y `esub_grad_medio`, que **no existen** —son `ip_grado` + `tdf_func_vd` y
`esub_gradiente_medio`—, y abría la pestaña `'referencias'`, que es **`'refs'`**. Con los tres mal,
dos secciones y Referencias **entera** medían sobre **cero** caracteres.

## Tabla «Cambios de evidencia»

| # | qué | antes | después | fuente |
|---|---|---|---|---|
| 1 | una sección de Evidencia de sector avanzado | existía con sólo el dato basal cargado | existe **sólo** si el sector está incluido en el informe | decisión del médico, 07/11/2026 |
| 2 | los cortes del Forrester | 2,2 y 18 | **los mismos** | Braunwald, Tabla 52-9, folio 1125 |
| 3 | las bandas de resistencia vascular | dos, enfrentadas | **las mismas dos**, cada una en su oración | Tabla 11.2 (folio 260) y Tabla 19-3 (folio 375) |
| 4 | las dos definiciones del desajuste mitral | las mismas, con un ejemplo que las contradecía | **las mismas**, sin el ejemplo | Tabla 7 y texto, ASE 2024 |
| 5 | el tramo de 2 a 3 unidades Wood | «las dos guías no lo fijan igual» | «lo fija cada guía en su propia línea» | ACC/AHA 2025 y ESC 2020 |
| 6 | el techo de resistencia de la ACC/AHA 2025 | «no gradúa nada por encima de 8» | «gradúa hasta 8 unidades Wood» | la misma, mismo número |
| 7 | el recuento de la constricción | «ninguna guía publica un recuento así» | «es una regla propia de la aplicación» | Figura S1, ya citada |
| 8 | el criterio de reparabilidad mitral | «ninguna fuente de la biblioteca publica cifras equivalentes» | «criterio propio de la aplicación» | la propia aplicación |
| 9 | el tamaño del shunt del foramen oval | «las dos guías no coinciden» | cada una con su folio, y la nota al pie que dice que está «definido de manera variable» | Pristipino y RESPECT, ya citados |
| 10 | el «1,1 cm²/m²» del ejemplo | estaba | **sale** — el único valor perdido | declarado en P22-a |

## Las TRES del commit 5b — las que el censo del commit 1 no vio

⚠️ **EL CENSO DEL COMMIT 1 CAPTURÓ UNA DE LAS CUATRO APARICIONES DE «ninguna guía» Y NO VIO LAS
OTRAS TRES**, que viven en **fichas de Referencias**. El motivo está medido y es el mismo que
TC-751 (E4) ya cobró: las fichas se pintan **al abrir su subpestaña**, y la sonda del censo midió el
DOM de Referencias sin recorrerlas todas. Las encontró la **sonda de dos motores al cerrar la
tanda**, con una lista de formas más amplia, y después un censo rehecho sobre los **75.136**
caracteres de la pestaña con **todas** sus fichas abiertas.

| # | dónde | lo que salió (literal) | lo que queda |
|---|---|---|---|
| 30 | ficha de la orejuela | «**Ninguna guía de la biblioteca publica** rangos de tamaño de dispositivo: son datos de fabricante y no recomendaciones.» | «Los rangos de tamaño de dispositivo son datos de fabricante y no recomendaciones.» |
| 31 | ficha del taponamiento | «**Ninguna guía fija un número** de signos ecocardiográficos que lo defina.» | la oración **sale**; lo que la fuente dice queda entero: el diagnóstico es **clínico** con confirmación por ecocardiografía (Tabla 17), con sus signos y su folio 62 |
| 32 | ficha de la constricción | «las reglas de conteo …, **que ninguna guía de la biblioteca publica**;» | «… que son una **regla propia de la aplicación**;» — la MISMA redacción que el panel ya usa para lo mismo en `cvr-ecosmart` y en la fila del recuento |

⚠️ **LA 31 NO SE REEMPLAZÓ POR UNA AFIRMACIÓN NUEVA, Y ES DELIBERADO:** decir que **la aplicación**
fija ese número sería contenido clínico nuevo y no está medido. Se retira la ausencia y se deja lo
que la fuente afirma.

**Ningún número, hoja, folio, tabla ni clase se perdió**, contado contra el árbol anterior: folios
**2052 → 2052**, tablas **1227 → 1227** y hojas **1176 → 1176**, idénticos. El diff son **106 bytes
menos** y **cero líneas** de diferencia.

**El censo queda cerrado: Referencias pasa de TRES hallazgos a CERO** sobre 75.030 caracteres con
todas las fichas abiertas. **Los DOS que quedan son LA MISMA cadena** contada por dos patrones, y
**no cae** bajo la regla: va precedida literalmente por «**Lo que la tabla dice de sí misma:** sus
dos columnas son «normal» y «posible obstrucción», y no publica una tercera de obstrucción severa»
— lo que la **fuente dice de sí misma**, que la regla excluye.

## La tanda PANT-31 (2026-11-10) — cero fuentes nuevas, y por qué

**Esta tanda no cita ni una fuente nueva, y no leyó ni una hoja de ninguna guía.** Es de **diseño y
paginación**: el botón de «Documentos», la hoja de pantalla, el pegado, el cierre, el encabezado, el
cuerpo y el salto de hoja de los tres consentimientos, y la casilla de PPT de una sección del
Laboratorio.

**Lo que hay que saber, y está verificado:**

- **El texto de los cuatro documentos no cambió una palabra.** La orden lo prohibía expresamente
  («NO cambies el texto de los consentimientos: solo su diseño y su paginación»), y la constancia
  se **partió en tres oraciones** sin reescribir ninguna. Lo fija **TC-798**, que compara los
  párrafos uno por uno.
- **No se tocó un corte, un umbral, un rótulo de grado ni una frase clínica.** Cero contenido
  clínico nuevo.
- **La única frase que se retiró es «HOJAS COMUNES A LOS CONSENTIMIENTOS»**, que es una etiqueta de
  archivo y no contenido: sus dos apartados quedan enteros, con sus subtítulos.
- **Y la línea de «capacitado para recibir la información» se arregló SIN tocar su texto.** Tenía
  dos casillas escritas con el carácter U+2610 **dentro** de la oración, y la fuente del PDF no lo
  dibuja: `docSan` lo convierte en un espacio, así que en el papel salían **dos huecos en blanco**.
  Hoy se **dibujan** dos cuadrados donde está cada glifo (bloque `pchk`, función
  `parrafoCasillas`). El texto es el mismo, palabra por palabra.

**Tabla «Cambios de evidencia»: ninguno.**

---

# La tanda PARTE-2 (2026-11-16) — el operador del corte de 20 mmHg de la coartación

Una sola lectura nueva, y sirvió para **repartir** el crédito entre la fuente y la aplicación:
qué medida de 20 mmHg opera en `≥` **porque la guía lo imprime así** y cuál lo hace **por
decisión de esta aplicación**. El reparto importa porque de él depende dónde va el rótulo
«Criterio de EcoSmart» y dónde no.

## El documento y su regla de folio, re-comprobada

| Documento | Ruta | Hojas | Regla | Comprobada en |
|---|---|---|---|---|
| **ESC 2020** de congénitas del adulto, **en inglés** (Baumgartner et al, *Eur Heart J* 2021;42:563-645) | `08_Cardiopatias_congenitas/ESC congenitos en ingles 2020.pdf` | **84** | folio = hoja + **562** | **hojas 42, 43, 44 y 60 → folios 604, 605, 606 y 622**, los cuatro leídos del folio impreso de la propia hoja |

Es la misma regla que este archivo ya registraba en dos lugares; se volvió a comprobar en **cuatro**
hojas y no en dos, y en las cuatro dio exacto.

## Lo que la ESC 2020 imprime, leído literal

Censadas **todas** las apariciones de «20 mmHg» de las hojas 40 a 47:

| Medida | Operador que imprime la ESC 2020 | Folio |
|---|---|---|
| Gradiente de presión sistólica **brazo-pierna** | **≥ 20 mmHg** | **603** y **604** |
| **Pico-pico invasivo** por manometría | **≥ 20 mmHg** | **604** |
| El complementario del anterior, en la Tabla 69 | «< 20 mmHg» | 604 |

La oración del pico-pico, literal (folio 604, apartado 4.6.3):

> «Cardiac catheterization with manometry (a peak-to-peak gradient **≥20 mmHg**) indicates a
> haemodynamically significant CoA in the absence of well-developed collaterals and is performed
> in the setting of interventional treatment. It should be noted that, in patients under general
> anaesthesia, invasive measurement of gradient may be underestimated.»

El bloque «Gradiente pico-pico invasivo» del globo ⓘ de la coartación ya era una paráfrasis fiel
de esa oración —incluidas las dos salvedades, la de las colaterales y la de la anestesia— pero
**no nombraba de dónde salía**: desde esta tanda lleva su atribución y su folio.

## ⚠️ El operador `≥` de este PDF NO se puede leer del texto extraído sin un control

La extracción devuelve **`>_`** donde el documento imprime **≥**, y **`<_`** donde imprime ≤: el
glifo se serializa como el signo más un guión bajo. Un censo que buscara el carácter `≥` daría
**cero** sobre un documento que lo usa en todas sus tablas, y se leería como «la guía no usa ≥».

**El control que lo cierra:** en las 84 hojas hay **87 apariciones de `>_` y 10 de `<_`**, y
**cero** del `≥` y del `≤` literales. O sea que `>_` *es* la única forma en que este PDF puede
expresar ≥ — no hay otra. Es la misma clase de trampa que PANT-19 y PANT-20 pagaron con el `±`
serializado como «6», y que PANT-36 pagó con «(20–30%)» extraído como «(2030%)».

## La Figura 6 (hoja 43, folio 605) — leída en imagen por Maicol, no por mí

**Dice «Peak-to-peak gradient ≥20 mmHg» en sus DOS cajas**, la de sin hipertensión y la de con
hipertensión. Lectura **hecha en imagen por Maicol** y comunicada el 16/11/2026.

⚠️ **Queda anotado de quién es la lectura, y no se la apropia esta sesión.** La regla de la casa
es que «verificada» quiere decir texto completo leído; acá el texto completo lo leyó el médico y
yo no pude (ver abajo por qué). Se registra como lectura suya para que la próxima tanda sepa que
el dato está verificado y de qué forma, sin que parezca que salió de la medición automática.

**Y confirma, por una vía independiente, lo que el texto ya decía:** los folios 603 y 604
imprimen `≥ 20 mmHg` para el pico-pico invasivo y para el gradiente brazo-pierna. La figura y el
texto del mismo documento **coinciden**, así que la hipótesis que esta sesión había dejado abierta
—que la figura pudiera imprimir otro operador que su propio texto— queda **cerrada**.

## ⚠️ Por qué esta sesión no la pudo leer

Esa hoja trae la **leyenda** de la Figura 6 en su capa de texto —«Figure 6 Management of
coarctation and re-coarctation of the aorta»—, así que la figura está donde se dijo. Pero su
**interior no es texto**: la hoja tiene **cero imágenes embebidas** y los rótulos del diagrama son
dibujo vectorial, de modo que no hay nada que extraer, y renderizar la página a imagen quedó
bloqueado en esta sesión.

**La atribución de arriba NO se apoya en la figura**, se apoya en el **texto** de los folios 603 y
604, que sí se leyó. Si alguna vez la figura publicara un operador distinto del de su propio texto,
esta lectura habría que rehacerla — pero eso es una hipótesis, no un hallazgo. Queda en
`docs/PENDIENTES.md`.

## Tabla «Cambios de evidencia»

| Qué | Antes | Ahora | Por qué |
|---|---|---|---|
| Operador del **gradiente medio por Doppler** | `> 20` | **`>= 20`**, rotulado **criterio de EcoSmart** | decisión del médico, 16/11/2026. Ninguna de las dos guías que publican esa medida lo imprime con `≥`: la ESC 2024 escribe «Gradiente MEDIO > 20 mmHg» (Figura 44, folio 120) y la ACC/AHA 2025, «mayor de 20 mmHg» (Tabla 25) |
| Operador del **pico-pico invasivo** en la sección de Evidencia | `'gt'` | **`'ge'`** | **alineación con la fuente y con el propio papel**, no un criterio nuevo: el papel ya lo tomaba con `>=` y la ESC 2020 lo imprime `≥` (folio 604). **Sin rótulo** |
| Operador del **gradiente entre miembros** (etiqueta) | «mayor de 20 mmHg» | «de 20 mmHg o más» | **la propia entrada ya citaba** «20 mmHg o más (hoja 42, folio 604)» en su `ref2`: la etiqueta contradecía a su cita. **Sin rótulo** |
| Atribución del pico-pico en el globo ⓘ | sin fuente nombrada | **ESC 2020, folio 604** | la paráfrasis era fiel y anónima, así que su `≥` parecía propio de la app |
| Citas de la **ACC/AHA 2025** (Tabla 25) y de la **ESC 2024** (Figura 44) | «mayor de 20 mmHg» | **intactas** | una cita que se reescribe deja de ser una cita |
| Los dos renglones del resumen de coartación de Referencias | «mayor de 20 mmHg» | **intactos** | son dos de los quince resúmenes de **PANT-36**, que se **generan** con `scripts/_gen_p36resumenes.py` y tienen trazabilidad en `docs/CONTROL_CONGENITAS_P36.md`. Editarlos a mano desincroniza el generador |

---

## La tanda 3A (2026-11-17) — lo leído en los PDF

### ASE 2025 de corazón derecho — Mukherjee M, Rudski LG y cols., *JASE* 2025;38(3):141-186

Archivo: `03_VD_y_corazon_derecho/ASE-Right-Heart-Guidelines-May-2025.pdf` (46 hojas).
**Regla de folio: folio = hoja + 140**, comprobada en el pie impreso de la hoja leída:
hoja 5 → «Journal of the American Society of Echocardiography · Volume 38 Number 3 ·
Mukherjee, M et al · **145**».

⚠️ **ESTA LECTURA DA VUELTA CUATRO AFIRMACIONES QUE `index.html` SOSTENÍA «MEDIDAS EN IMAGEN».**
El archivo decía, en el comentario de los cortes, en la ficha `FUN-VD-008`, en el bloque de las
tres reglas del voto y en el bloque del piso del strain, que **la Tabla 1 no bandea el strain** y
que los cortes de moderada y de severa **«no existen en la fuente»**. Es falso. La **Tabla 1**
(hoja 5, folio **145**) trae, con las cuatro columnas que tiene toda la tabla —Normal Reference
Value · Mild · Moderate · Severe—:

| fila de la Tabla 1 | Normal | Leve | Moderada | Severa |
|---|---|---|---|---|
| **RV longitudinal free wall strain (three segment), %\*** | **>20** | **≤20 a ≥15** | **<15 a ≥11** | **<11** |
| RV longitudinal global strain (six segment), %\* | >17 | ≤17 a >13 | ≤13 a >9 | ≤9 |

**Nota al pie `*` verificada, texto completo:** «Absolute values and ranges for strain are shown.»
—o sea **rangos**, en plural, que es exactamente lo que el comentario viejo negaba—.
La fila del strain **global** queda transcrita y **no se aplica**: es otra magnitud y la app no
tiene campo para ella (`docs/PENDIENTES.md` → **P3A-b**).
Dos filas de contexto, leídas en la misma tabla y con el mismo operador, que confirman que las
cuatro columnas son las de siempre: `TAPSE, cm` **>1.7 | ≤1.7 a >1.3 | ≤1.3 a >1.0 | ≤1.0` y
`FAC, %` **>35 | ≤35 a >29 | ≤29 a >22 | ≤22`.

### ACC/AHA 2025 de congénitas del adulto — Gurvitz M y cols., *Circulation* 2026;153:e115-e251

Archivo: `08_Cardiopatias_congenitas/gurvitz-et-al-2025-…-congenital-heart-disease-a.pdf`
(137 hojas, la copia **sin** el sufijo `-2`). **Regla de folio: folio = «e» + hoja + 114.**
Apartado **4.2.1 «Cor Triatriatum Sinister»**, hojas 49 a 51 → folios **e163 a e165**.

Verificado, texto completo del *Synopsis*: «Cor triatriatum sinister is a rare congenital
malformation (**0.1% of clinical congenital heart disease**) characterized by a **fenestrated
fibromuscular membrane** that divides the left atrium into proximal and distal chambers, with
attachments to the atrial septum medially and to the embryologic left lateral ridge laterally. The
**distal chamber contains both the left atrial appendage and mitral valve**. Given a shared
pathophysiology with mitral stenosis, clinical manifestations are similar.»

Recomendación diagnóstica 1, verificada: **COR 2a · LOE B-NR** — el transesofágico o una imagen de
corte «can be useful to identify the size and location of the membrane orifice and to assess for
the presence of associated congenital cardiac defects».

⚠️ **EL >15 mmHg ES UN UMBRAL PROPUESTO PREVIAMENTE Y NO UN CORTE DE LA GUÍA**, y por eso el globo
lo publica con ese encuadre y la aplicación no gradúa el cor triatriatum. Texto verificado: «For
asymptomatic patients, **a previously proposed threshold** for hemodynamically severe obstruction
(**mean estimated membrane gradient >15 mm Hg at rest or with exercise, by noninvasive Doppler
interrogation**) or evidence of PAH are each associated with adverse cardiac outcomes and comport
with existing guidelines for mitral valve stenosis intervention.»

⚠️ **LAS DOS COPIAS DEL PDF DIFIEREN SÓLO EN LA MARCA DE DESCARGA.** Medido carácter por carácter
sobre las hojas 49, 50 y 51: **dos caracteres por hoja**, la fecha del pie («October **17**, 2026»
contra «October **24**, 2026»). El contenido clínico es idéntico. **Se cita la copia sin el sufijo
`-2`.**

**Ninguna de las dos fuentes clasifica el cor triatriatum por tipos**, así que no se cita a Lucas,
Loeffler, Marín-García, Niwayama ni Thilenius.

### ASE 2019 de ETE en niños y cardiopatía congénita — Puchalski MD y cols., *JASE* 2019;32(2):173-215

Archivo: `14- ETE/TEE-Ped-CHD-2019_Spanish.pdf` (86 hojas). **Las hojas 44 a 86 son el original en
inglés; regla de folio: folio = hoja + 129.** Hoja 66 → folio **195**, hoja 67 → folio **196**.
DOI 10.1016/j.echo.2018.08.016.
⚠️ **SE USA EL ORIGINAL EN INGLÉS Y NO LA TRADUCCIÓN DE LA HOJA 26**, que tiene un error de tipeo.

Apartado **«Role of TEE in Abnormalities of the Atria. Cor Triatriatum»**, hoja 66, folio 195 —
verificado, texto completo: la banda fibromuscular que divide las aurículas en porción proximal y
distal; la distinción con el anillo mitral supravalvular por la **localización de la orejuela
izquierda, que es siempre distal a la membrana en el cor triatriatum sinister**; el estudio que
**empieza en el plano esofágico medio de 4 cámaras con la sonda levemente retroflexionada** para
no comprimir una posible cámara venosa pulmonar hipertensiva, y el **giro antihorario** para
identificar la membrana y su inserción **por debajo de las venas pulmonares izquierdas y por
encima de la orejuela**; el **Doppler color** para identificar las comunicaciones entre las dos
cámaras en los planos de 4 y de 2 cámaras, con los **orificios frecuentemente excéntricos** que
hay que ver **en distintos ángulos** para encontrar la mejor alineación, valorar el grado de
estenosis y **estimar la presión venosa pulmonar**; el **retorno venoso pulmonar completo**,
porque hay **formas parciales** en que sólo las venas derechas o sólo las izquierdas entran en la
cámara proximal; el **septo interauricular** desde 4 cámaras, bicava y transgástrica, para
identificar una CIA o un foramen oval permeable; la **válvula mitral**, para descartar lesiones
obstructivas o insuficiencia; y, **tras la resección quirúrgica**, el transesofágico para ver
membrana residual, cortocircuito residual a nivel auricular y el drenaje de las venas pulmonares.

**Key Point 2**, hoja 67, folio 196 — verificado: el transesofágico «can identify unusual systemic
venous anomalies … and atrial anomalies such as **juxtaposed atrial appendages and cor
triatriatum**».

⚠️ **EL PÁRRAFO DEL DOPPLER DE VENAS PULMONARES DE LA MISMA HOJA 66 NO SE USÓ**, y es a propósito:
el patrón trifásico con onda S y D anterógradas y una onda A reversa corta, la medición del
gradiente medio sobre uno o dos ciclos y la pérdida del patrón fásico son de las venas pulmonares
**en general**. Atribuírselos al cor triatriatum sería hacerle decir a la fuente algo que no dice.

### ASE 2024 de prótesis — Zoghbi WA y cols., y VARC-3 2021 — Généreux P y cols.

Las dos ya estaban verificadas, texto completo, en `docs/fuentes/FUENTES-protesis.md`, y esta
tanda **no releyó ningún PDF**: lo que hizo fue llevar a la pantalla lo que esa transcripción ya
sostenía.
- **Tabla 12, folio 28** (hoja 27): el gradiente medio **≥5 mmHg** en la prótesis **mecánica con
  THP normal** como hallazgo sugestivo de regurgitación protésica significativa, **sensibilidad
  90 %, especificidad 70 %**, a frecuencias fisiológicas. El mismo número que la **Tabla 11, folio
  27** lee como normal: de ahí el solapamiento que el globo del gradiente declara.
- **Tabla 8, folio 23** (hoja 22): la extensión circunferencial de la fuga `<10 / 10-29 / ≥30 %`.
- **Tabla 16 de la VARC-3, folio 1846** (hoja 22): **las dos escalas en la misma tabla**, la de
  tres clases (None/Trace · Mild · Moderate · Severe) y la de **cinco** (None/Trace · Mild ·
  Mild-moderate · Moderate · Moderate-severe · Severe). Agrupada en tres, su extensión
  circunferencial **coincide** con la de la ASE 2024.

### Las tres guías de función diastólica — los autores que el globo cita

Confirmados contra este mismo archivo antes de escribir el globo: **ASE 2025 = Nagueh SF** y cols.,
*JASE* 2025;38(7):537-69 (folio = hoja + 536); **ASE/EACVI 2016 = Nagueh SF** y cols., *JASE*
2016;29(4):277-314; **BSE 2024 = Robinson S** y cols., *Echo Res Pract* 2024;11:16.
Ninguna de las tres define un criterio para separar el patrón restrictivo reversible del fijo: las
dos de la ASE **mencionan** la maniobra de Valsalva sin publicar un corte, y la BSE define
restrictivo reversible o irreversible por la respuesta a la maniobra pero **no usa grados**. El
globo lo dice con autor y año, y sin folios en pantalla.

### Cambios de evidencia — tanda 3A

| dato | valor antes | valor ahora | fuente | fecha |
|---|---|---|---|---|
| Strain de pared libre del VD, tramos de disfunción | leve 15 a 20 % declarada **criterio propio**; moderada y severa **no existían** | **leve ≤20 a ≥15 · moderada <15 a ≥11 · severa <11**, las tres de **guía** y verificadas | ASE 2025 (Mukherjee), Tabla 1, folio 145 | 17/11/2026 |
| El mismo strain, en el informe firmado | por debajo de 15 % decía «disfunción sistólica» **sin grado** | gradúa **moderada** y **severa** | la misma fila | 17/11/2026 |
| Alcoholización septal previa en el HCM Risk-SCD | **exclusión**: apagaba el score | **salvedad**: el score se publica con su nota | orden de Maicol | 17/11/2026 |
| Gradiente medio de la prótesis mitral, lectura del 5,0 | el solapamiento sólo en un comentario del código | declarado en el globo, con sensibilidad y especificidad | ASE 2024 (Zoghbi), Tablas 11 y 12, folios 27 y 28 | 17/11/2026 |

---

## La tanda PR6 (2026-11-23) — los cuatro contenidos de la Evidencia de estenosis aórtica

Las cuatro cosas que la decisión de Maicol del 23/11 manda a la Evidencia, **leídas en los PDF de
la biblioteca con el folio comprobado en el pie o el encabezado impreso de CADA hoja**, no deducido
de dos. Van en el arreglo `notas` de `_indEA`, con redacción descriptiva y cada fuente en su propia
oración, por la regla fija del 2026-11-04.

### Las dos reglas de folio, comprobadas

| documento | archivo | regla | comprobado en |
|---|---|---|---|
| **ACC/AHA 2020 de valvulopatías** (Otto) | `04_Valvulopatias/AHA 2020 Valvulopatias.pdf` | `folio = «e» + (hoja 1-based + 71)` | el **pie** impreso: hoja 19 → «e90 February 2, 2021», hoja 21 → «e92», hoja 25 → «e96» |
| **ESC/EACTS 2025 de valvulopatías** (Praz) | `04_Valvulopatias/2025 ESC:EACTS Guidelines for the management of valvular heart Disease. .pdf` | `folio = hoja 1-based + 4634` | el **encabezado** impreso: hoja 29 → «ESC Guidelines 4663», hoja 30 → «4664 ESC Guidelines», hoja 32 → «4666», hoja 36 → «4670» |

⚠️ **LA ESC/EACTS 2021 DE VALVULOPATÍAS NO ESTÁ EN LA BIBLIOTECA**, y la orden la nombraba.
Buscada por nombre y por año en **todo** `EcoSmart_Biblioteca_Fuentes`: la de valvulopatías que hay
es la **2025**, en dos copias, y la que lleva los folios impresos es la de la tabla de arriba —cuya
regla coincide con la que `CLAUDE.md` ya declara para `ehaf194.pdf`—. Se citó ésa. Ver **PR6-g**.

⚠️ **DE LA ASE/EAE 2009 DE ESTENOSIS VALVULAR NATIVA (Baumgartner) NO SE CITÓ NADA**, y la orden
también la nombraba. Su PDF tiene las dos columnas **entrelazadas** en la extracción de texto —«the
lvot diameter is emeasuredatbaselineandthesamediameterisused»—, así que no se pudo leer una oración
completa con su folio sin renderizar hoja por hoja. **Esta casa no cita lo que no leyó.** Los cuatro
contenidos quedaron igual sostenidos por las otras dos. Ver **PR6-g**.

### Los cuatro contenidos, con su cita

**1 · El score de calcio por TAC en la rama paradojal** (flujo bajo, gradiente bajo, FEVI
conservada).

- **ACC/AHA 2020, hoja 19, folio e90** — recomendación 5 de la sección 3.2, literal: «In patients
  with suspected low-flow, low-gradient severe AS with normal or reduced LVEF (stages D2 and D3),
  measurement of aortic valve calcium score by CT imaging is reasonable to further define
  severity.» **Clase 2a · Nivel B-NR.** El estadio **D3** es el de FEVI normal, o sea la rama
  paradojal.
- **ESC/EACTS 2025, hoja 30, folio 4664** — nota **c** de la **Figura 6** («Integrative imaging
  assessment of patients with aortic stenosis»), literal: «Available evidence refers to patients
  with preserved LVEF. […] Depending on symptoms, integrated assessment complemented by CCT AV
  calcium scoring may be pursued.»

**Los dos umbrales**, que la nota de la calcificación de esa sección ya publicaba y que en esta
tanda **ganan su folio**: **ESC/EACTS 2025, hoja 32, folio 4666** — nota **c** de la **Figura 7**,
literal: «AVCS >2000 in men, >1200 in women.» ⚠️ **No se repiten en las notas nuevas**: dos cifras
del mismo corte en la misma sección es cómo una se queda vieja.

**2 · La medición incorrecta del tracto de salida como causa de gradiente bajo con flujo normal.**

- **ESC/EACTS 2025, hoja 36, folio 4670** — nota **c** de su tabla de recomendaciones de estenosis
  aórtica, literal: «Explanations (such as measurement errors, uncontrolled blood pressure, and
  conditions lowering the stroke volume) other than severe AS for a small AVA but low gradient
  despite preserved LVEF are frequent and must be carefully excluded.»
- **ACC/AHA 2020, hoja 21, folio e92**, literal: «the outflow tract–to–aortic velocity ratio is
  independent of body size and eliminates potential errors in calculated valve area related to
  measurement of LV outflow tract diameter or area.»

**3 · El repaso de las integrales velocidad-tiempo cuando hay FEVI reducida sin bajo flujo.**

- **ESC/EACTS 2025, hoja 30, folio 4664** — nota **a** de la Figura 6, literal: «In particular,
  verify LVOT diameter and multiwindow Doppler interrogation.» Es el **primer nodo** de la
  evaluación integrada, el que confirma las mediciones, y es el que aplica cuando los parámetros
  ecocardiográficos discordan.

**4 · La discordancia de grado** —cuando el grado de la pastilla no coincide con las mediciones—.

- **ESC/EACTS 2025, hoja 30, folio 4664** — la misma nota **a**.
- **ESC/EACTS 2025, hoja 29, folio 4663**, literal: «Aortic stenosis may be further categorized
  according to flow state based on stroke volume index (SVi) when there is discordance between
  echocardiographic parameters (Figure 6).»

⚠️ **LAS CUATRO FORMAS DISCORDANTES QUE ESA GUÍA ENUMERA** (hoja 29, folio 4663) son: bajo flujo /
bajo gradiente con FEVI reducida; bajo flujo / bajo gradiente con FEVI conservada; **flujo normal**
/ bajo gradiente con FEVI conservada; y alto gradiente discordante. **No se escribió en la
aplicación que una forma de la app quede fuera de esa lista**, por la regla fija del 2026-11-04: lo
que cada nota dice es lo que la fuente dice, en su propia oración.

### Cambios de evidencia

| qué | antes | después |
|---|---|---|
| Evidencia de estenosis aórtica, `notas` | cinco notas, **ninguna con cita** | **nueve** notas, **cuatro con cita** —las de PR6— |
| la nota de la calcificación por tomografía | sus dos umbrales **sin folio** | los mismos umbrales **con hoja 32, folio 4666**; el texto clínico, intacto |
| bibliografía `ahaVc2020` | folios de la **mitral** (e113, e116, e121, e124) | los mismos **más** los de la **aórtica**: hoja 19 → e90 y hoja 21 → e92 |
| informe, EN SUMA y PDF, línea de discordancia de grado | «… que corresponderían a estenosis severa. **Revisar el diámetro del tracto de salida y el trazado de las integrales velocidad-tiempo.**» | «… que corresponderían a estenosis severa.» — la descripción entera, sin la indicación |

**Ningún corte, umbral ni fórmula se movió.**

---

## La tanda PR5 (2026-11-23) — lo releído en los PDF de la biblioteca

Tres documentos releídos por esta sesión, **cada folio comprobado por su regla además de por su
contenido**. Nada de esto se retipeó de memoria.

### Devereux RB y col., *Am J Cardiol* 2012;110:1189-94 — el valor esperado de los senos

**Se cita por HOJA con su pie impreso.** El PDF de la biblioteca es el **manuscrito** de catorce
hojas y su pie dice «Devereux et al. Page N»: la numeración del manuscrito, no la de la revista,
que son seis páginas. Es la misma regla que MARFAN-1 fijó.

| Dato | Hoja | Texto literal |
|---|---|---|
| Población | 1 | «Among **1,207** apparently normal individuals ≥15 years old (54% female)» |
| Criterios de la población | 2 | «individuals who were **non-obese, normotensive, non-diabetic** and free of clinically overt cardiovascular disease or aortic valve disease» |
| La salvedad de la obesidad | 2 (Introducción) | «it is **uncertain whether use of BSA as the measure of body size under-recognizes aortic dilatation in obese individuals**» |
| Superficie corporal | 2 | DuBois y DuBois |
| Técnica | 3 | diámetro en **diástole** por la convención de **borde de ataque**, en paraesternal eje largo, al máximo diámetro paralelo al plano del anillo |
| El desvío | 4 | «The standard errors of the estimate, upon which calculation of z-scores is based, were **0.261** and 0.215 cm» — 0,261 es el del modelo con superficie |
| El criterio | 4 | «Aortic dilatation can be recognized when the difference between observed **sinuses of Valsalva** diameter and the value predicted for age, gender and body size **>1.96 standard errors of the estimate**» |
| La ecuación | 13, Tabla 1 | Intercept **2.423** · Age (decade) **0.090** · Body Surface Area (m2) **0.461** · Gender Male **−0.267** / Female **−0.534** |

⚠️ **Los dos coeficientes del sexo SON el término `−0,267 × sexo` con 1 = varón y 2 = mujer**, que
es la forma en que la aplicación lo aplica desde MARFAN-1: −0,267 × 1 = −0,267 y −0,267 × 2 =
−0,534, los dos valores impresos. Coinciden exactamente.

⚠️ **EL 0,261 APARECE DOS VECES Y SON DOS COSAS DISTINTAS.** En la **Tabla 1** es el **error
estándar del INTERCEPTO** (columna SE) y en la **hoja 4** es el **error estándar de la
ESTIMACIÓN**, que es el que se usa para el Z. Coinciden por casualidad, y por eso el código cita la
hoja 4 y no la Tabla 1.

⚠️ **EL ARTÍCULO PUBLICA UNA GRADUACIÓN POR Z QUE NO SE IMPLEMENTÓ.** Hoja 4: «For convenience,
mild, moderate and severe aortic dilatation can be recognized by positive z-score values from these
models of **1.97–3.0, 3.01–4.0 and >4.0**, following a previously-reported convention». Declarado en
**PR5-c**; esta aplicación no gradúa el seno con este cálculo.

### ESC 2024 de aorta, edición inglesa — regla de folio: folio = hoja + 3537

Comprobada en los **cuatro** folios de la orden, y es la misma con la que este archivo ya cita la
Figura 5 en el folio 3563 (hoja 26).

| Folio | Hoja | Qué dice |
|---|---|---|
| **3562** | 25 | apartado 5.4.1 — «sured using the **leading-to-leading edge** method during **end-diastole**» |
| **3565** | 28 | recomendación 5.4 — «age, sex, and body surface, use **nomograms or z-score** calculation for-…» y «of nomograms, z-scores, or **other indexing methods**» (Clase IIa · Nivel B, Tabla 3) |
| **3566** | 29 | Tabla 4 — «the **leading-to-leading edge convention** in …» (Clase I · Nivel C) |
| **3603** | 66 | «Aortic dilatation … is defined as an aortic diameter **>2 standard deviations** of … (z-score >2)» y «correcting for BSA can lead to **underestimation in overweight patients**, therefore a correction for height (aortic height index) is becoming more popular» |

⚠️ **Y ESA MISMA HOJA 66 CONFIRMA DOS NÚMEROS QUE LA APLICACIÓN YA USA**: «in females at **>36
mm**» y «an indexed diameter/BSA (aortic size index) **>22 mm/m2**», que son exactamente
`AO_DIL_MM.F` y `AO_IDA_MAX`.

### ACC/AHA 2022 de aorta (Isselbacher) — regla de folio: folio = «e» + hoja + 333

| Folio | Hoja | Qué dice |
|---|---|---|
| **e344** | 11 | los umbrales «are intended for those whose height, body surface area …» y en quien es «shorter or taller than average, these diameters need to …»; y «z-scores are limited, so the **z-score is not typically used** to …» |
| **e345** | 12 | la continuación de esa discusión, con el índice de tamaño aórtico y el índice de altura |
| **e350** | 17 | **2a** — «it is reasonable that a **dilated root or ascending aorta be indexed to patient height or BSA in the report**, to aid in clinical risk …»; y **2a** — «it is reasonable to measure the aorta from **leading-edge to leading-edge, perpendicular** …» |

### ACC/AHA de congénitas del adulto (Gurvitz) — el folio del cor triatriatum

El umbral del **gradiente medio estimado por la membrana por encima de 15 mmHg** vive en el folio
**e165** (hoja 51), en el **texto de apoyo de la recomendación 5** —resección en el asintomático
con obstrucción grave, **clase 2a · nivel C-LD**—, y **no tiene clase ni nivel propios**: la clase
es de la recomendación, no del número. Con síntomas por obstrucción la resección es **clase 1 ·
nivel B-NR** (recomendación 3, folio **e163**). La ficha decía **e164** y queda corregida.
**El nombre de la guía NO se tocó**: sigue siendo «ACC/AHA 2025», que es lo que la regla fija del
2026-11-06 de `CLAUDE.md` manda.

### Cambios de evidencia

| Qué | Antes | Después | Fuente | Fecha |
|---|---|---|---|---|
| Valor esperado de los senos de Valsalva en pantalla | no existía | línea descriptiva con el esperado, la diferencia y el z | Devereux 2012, hojas 2, 4 y 13 | 23/11/2026 |
| El mismo esperado en el informe y en el PDF | no existía | **una** oración entre paréntesis; nada en el EN SUMA | la misma | 23/11/2026 |
| La ecuación de Devereux | escrita **dentro** de `mfsZCalc` | **un solo dueño**, `aorPredSenosCm`, que Marfan consume | la misma | 23/11/2026 |
| Las tres posturas sobre indexar el diámetro aórtico | sólo el nomograma de la ASE 2015 en el globo | los cinco bloques con Devereux 2012, ESC 2024 y ACC/AHA 2022, con sus nueve folios | las tres de arriba | 23/11/2026 |
| Score de calcio valvular por TAC en el informe | «Considerar score de calcio valvular por TAC para confirmar severidad.» | **retirado** del papel | orden de Maicol | 23/11/2026 |
| Medición incorrecta del TSVI en el informe | «Considerar medición incorrecta del TSVI o pseudo-severidad.» | **retirada** del papel | orden de Maicol | 23/11/2026 |
| Repaso de las integrales en el informe | «revisar el diámetro del tracto de salida y el trazado de las integrales…» | **retirado**; se conserva «No configura la forma clásica» | orden de Maicol | 23/11/2026 |
| Folio del umbral del cor triatriatum | e164 | **e165**, en el texto de apoyo de la recomendación 5, sin clase propia | ACC/AHA de congénitas, folio e165 | 23/11/2026 |

---

# La tanda PR12 (2026-11-25) — nada nuevo se citó, y dos cosas quedaron declaradas

**NINGUNA FUENTE NUEVA ENTRÓ A LA APP EN ESTA TANDA.** Lo que hubo fue una relectura de lo ya
transcrito y una decisión de **no citar**.

## El corte de espesor parietal relativo: la fuente ya decía «≥»

La TAREA 2 iba a escribir el corte como «≥ 0,42» y encontró que **ya estaba así**. Al verificar la
atribución se releyó lo que este mismo archivo ya tenía transcrito de la **ASE/EACVI 2015** (Lang
RM y cols., recomendaciones de cuantificación de cavidades):

| dato | ubicación | hoja | folio | lo impreso |
|---|---|---|---|---|
| los cuatro cuadrantes | **Figura 6** | 17 | 17 | «concentric remodeling (normal LV mass with increased RWT **≥ 0.42**) or normal geometry (**RWT ≤ 0.42**)… increased LV mass can have either concentric (**RWT ≥ 0.42**) or eccentric (**RWT ≤ 0.42**) hypertrophy» |
| el espesor relativo normal | **Tabla 6** | 17 | 17 | `Relative wall thickness (cm)` **0,22–0,42** (M) y **0,24–0,42** (H) |

O sea que las fichas `GEO-VI-001` y `GEO-VI-002`, que dicen «con **0,42 o más** … está aumentado» y
se lo atribuyen a esa Figura 6, **atribuyen bien**. La cláusula 2.2 de la orden de PR12 —«si algún
texto de fuente o ⓘ atribuye a una fuente el símbolo «>», no le atribuyas «≥»»— **no se disparó**.

⚠️ **Y LA CONTRADICCIÓN INTERNA DE ESA FUENTE EN EL 0,42 EXACTO SIGUE RESUELTA COMO ESTABA.** La
Tabla 6 pone el 0,42 **adentro** del rango normal y la Figura 6 usa `≥` y `≤`, que **se solapan**
en ese valor. La app lo resuelve **hacia el lado concéntrico**, que es la lectura de la Figura 6, y
eso estaba declarado desde antes en `docs/PENDIENTES.md` → **L-5**. **No se tocó.**

El criterio de **HFA-PEFF** conserva su «**> 0,42**» y su atribución a **Pieske 2019, Figura 3,
folio 3305**, que es lo que esa figura imprime —ya transcrito más arriba en este archivo—. La orden
de PR12 decía expresamente no tocarlo, y **TC-1065** lo fija con un control negativo que mide las
**dos** filas de esa tabla por separado.

## El rango de NT-proBNP: 375–600 pg/mL va **sin fuente**, como criterio de la aplicación

La decisión de Maicol del **25/11/2026** fija el rango de NT-proBNP de esta aplicación en
**375–600 pg/mL**, y la orden prohíbe expresamente citar una guía para el **600**.

⚠️ **Y HAY UN NÚMERO PARECIDO EN LA BIBLIOTECA QUE NO ES ÉSTE Y NO SE MEZCLÓ.** La **Pieske 2019**
publica, para el criterio **menor** del HFA-PEFF en fibrilación auricular, **375–660 pg/mL** en el
texto del folio 3304 y **365–660** en su Figura 3 del folio 3305 —las dos formas están transcritas
más arriba, con la nota de que la figura es un bitmap—. **Ése es otro corte, de otro criterio y de
otra pregunta clínica**, y el rango de PR12 **no se le atribuye**.

Por eso el renglón de ayuda de la casilla `hfaicos_bnp` va con el chip **`CRITERIO DE ECOSMART`** y
**sin nombrar ninguna guía**, y **TC-1066** lo mide: cero apariciones de «Pieske», «ESC», «ACC»,
«AHA», «ASE», «EACVI», «HFA-PEFF» y «660» en el texto de esa etiqueta.

## La paleta del mapa de SGL del visor: una decisión, no una fuente

Los ocho tramos de cinco puntos entre −20 y +20 son la **paleta propia** de esta aplicación, que
PR7 ya declaró «no se presenta como la de ninguna marca» y **sin fuente**. PR12 sólo hace que el
mapa del visor **lea** esa misma paleta en vez de tener una propia. **Ningún corte clínico se
movió**, y el módulo sigue declarando que **no gradúa severidad** y que el único corte que la app
aplica sobre el SGL —el −16 % del marco HFA-ICOS— está definido para **speckle tracking**, que no
es ese método.

## Cambios de evidencia

| qué | antes | después |
|---|---|---|
| el corte de RWT de la geometría del VI | «0,42 o más», atribuido a la ASE/EACVI 2015, Figura 6, folio 17 | **sin cambio** — se verificó que la atribución es correcta |
| el corte de RWT del HFA-PEFF | «> 0,42», atribuido a Pieske 2019, Figura 3, folio 3305 | **sin cambio** |
| el rango de NT-proBNP de la casilla del HFA-ICOS | no existía | **375–600 pg/mL, criterio de la aplicación, sin fuente** |
| la paleta del mapa de SGL del visor | rampa de intensidad propia, sin fuente | **los ocho tramos de `STRAIN_PAL`, sin fuente** |

---

## El lote 19 (2026-11-30) — el eje largo del biplano, para el VI y para la AI

**Documento.** Lang RM y cols. *Recommendations for Cardiac Chamber Quantification by
Echocardiography in Adults: An Update from the American Society of Echocardiography and the European
Association of Cardiovascular Imaging.* **J Am Soc Echocardiogr 2015;28:1-39.**
Archivo: `~/Desktop/EcoSmart_Biblioteca_Fuentes/01_VI_y_camaras/Chamber-quantification.-Guidelines-and-standards.-ASE-2015.pdf`
(53 hojas).

**Regla de folio: `folio = hoja`.** Comprobada en el pie o la cabecera **impresos** de las hojas
**1, 2, 10, 11, 20, 21, 30, 31 y 53** —nueve hojas, no deducida de dos—: la 2 imprime
«2 Lang et al», la 11 «Lang et al 11», la 21 «Lang et al 21», la 31 «Lang et al 31» y la 53
«Lang et al 39.e14» (que es el suplemento, fuera del cuerpo numerado).

### Lo leído, textual

**Hoja 5 / folio 5** — Tabla 1 (continuación), el VENTRÍCULO izquierdo:

> «LV length is defined as the distance between the bisector of this line and the apical point of
> the LV contour, which is most distant to it. **The use of the longer LV length between the apical
> two- and four-chamber views is recommended.**»

**Hoja 27 / folio 27** — Tabla 11 (continuación), la AURÍCULA izquierda:

> «**LA length L is defined as the shortest of the two long axes measured in the apical two- and
> four-chamber views** (to provide reliable calculations the two lengths should not differ more than
> 5 mm). Volumes can be computed by using the area-length approximation: … Alternatively LA volume
> can be calculated using the **disk summation technique** by adding the volume of a stack of
> cylinders of height h and area calculated by orthogonal minor and major transverse axes (D1 and
> D2) assuming an oval shape: **π/4 (h) Σ (D1)(D2)**»

**Hoja 6 / folio 6** y **hoja 7 / folio 7** — el método recomendado y la FEVI:

> «The most commonly used method for 2D echocardiographic volume calculations is the **biplane
> method of disks summation (modified Simpson's rule)**, which is the recommended 2D
> echocardiographic method by consensus of this committee (Table 1).»

> «The biplane method of disks (modified Simpson's rule) is the currently recommended 2D method to
> assess LV EF by consensus of this committee.»

### Lo que la aplicación hace, y qué coincide

| cámara | la guía | el código | ¿coincide? |
|---|---|---|---|
| **ventrículo izquierdo** | el eje **MÁS LARGO** (hoja 5 / folio 5) | `Math.max(c1.Lcm, c2.Lcm)` en `_simpCalcular` | **SÍ** |
| **aurícula izquierda** | el eje **MÁS CORTO** (hoja 27 / folio 27) | `Math.max(a.t.Lcm, b.t.Lcm)` en `_aivVolBi` | **NO** |
| la fórmula del sumatorio | `π/4 (h) Σ (D1)(D2)`, con `h` el alto del cilindro | `Math.PI/4 * Σ(a_i·b_i) * (Lcm/20)` | **SÍ** |

**El cálculo de la aurícula NO se cambió** —mueve un volumen que el informe firmado publica, y eso lo
decide el médico; queda en `docs/PENDIENTES.md` → **L19-d** con su impacto medido—. Lo que cambió es
el **texto**: la frase del globo ⓘ que publicaba esa regla vivía dentro de un bloque que cierra con
«Fuente: Lang y cols., J Am Soc Echocardiogr 2015», o sea le atribuía a la guía una regla que la guía
no escribe. Hoy la frase es **«Criterio de la aplicación: con las dos ventanas, el eje largo que se
usa es el más largo de los dos.»** y no nombra guía ni autor.

⚠️ **NINGÚN TEXTO DE LA APLICACIÓN DICE QUE LAS DOS COSAS NO COINCIDAN**, por la regla fija del
2026-11-04: se declara el criterio propio y nada más. Y el folio vive acá, no en la aplicación.

### El dato que la guía da y la aplicación ya publicaba

La salvedad de que **los dos ejes largos deberían ser parecidos** —«the two lengths should not differ
more than 5 mm»— ya estaba en `_AIV_NOTAS` como «los ejes largos de las dos deberían ser parecidos»,
así que esa frase **sí** está respaldada por la hoja 27 / folio 27 y se conserva.

### Cambios de evidencia

| qué | antes | ahora | hoja / folio |
|---|---|---|---|
| la regla del eje de la AI, en el globo ⓘ | dentro del bloque atribuido a Lang 2015 | «Criterio de la aplicación: …» | sin fuente, declarado |
| el comentario de `_aivVolBi` | «textual de la guia» | corregido, con el folio de lo que la guía sí dice | 27 / 27 |
| el comentario de `_simpCalcular` | «textual de la guía» | igual, con su folio | 5 / 5 |

## El lote 20 (2026-11-30) — el momento del ciclo de cada trazado del strain auricular

**Badano LP, Kolias TJ, Muraru D y cols.** *Standardization of left atrial, right ventricular, and
right atrial deformation imaging using two-dimensional speckle tracking echocardiography: a
consensus document of the EACVI/ASE/Industry Task Force to standardize deformation imaging.*
**Eur Heart J Cardiovasc Imaging 2018;19(6):591-600.**

Archivo: `~/Desktop/EcoSmart_Biblioteca_Fuentes/17- Doppler tisular y strain/ehjcimaging_19_6_591.pdf`
(10 hojas).

**REGLA DE FOLIO: `folio = hoja + 590`**, comprobada en el borde impreso de **las diez hojas** —591,
592, 593, 594, 595, 596, 597, 598, 599 y 600—, no deducida de dos. Las hojas que esta tanda usa son
la **3 (folio 593)** y la **4 (folio 594)**.

### Lo leído, literal

**Hoja 3 / folio 593**, sección «Definition of end-diastole and onset of atrial contraction», en sus
recomendaciones del grupo de trabajo:

> «End-diastole and onset of atrial contraction should be defined according to the mitral valve
> inflow profile. The R- and P-waves in the ECG can only be used as rough estimates.»

Y en el cuerpo de esa misma hoja:

- «Commonly, the nadir of the LA strain curve will coincide with mitral valve closure.»
- «Current strain software packages usually provide an ECG trigger as time reference, which is
  frequently situated at the upslope of the R-wave. This time reference is only a surrogate for
  end-diastole and may be misleading in certain pathologies, such as bundle branch block.»
- «The onset of atrial contraction can be visualized as onset of the A-wave in the mitral inflow
  profile (Figure 1). Also, here the ECG can only provide limited guidance as this occurs after the
  beginning of the P-wave.»
- «In any case of uncertainty, the mitral inflow profile should be consulted for comparison.»
- Definición de las fases: «**Reservoir phase: Starts at the end of ventricular diastole (mitral
  valve closure) and continues until mitral valve opening.** It encompasses the time of left
  ventricular isovolumic contraction, ejection, and isovolumic relaxation.» · «**Conduit phase:**
  Occurs from the time of mitral valve opening through diastasis until the onset of LA contraction
  in patients in sinus rhythm.»

**Hoja 4 / folio 594**, pie de la Figura 1: «MVO, mitral valve opening; MVC, mitral valve closure;
E, A, E- and A-wave of the mitral inflow.»

### Qué se escribió en la aplicación, y qué NO

Los tres momentos del ciclo que cada paso del panel publica salen de esas frases:

- **AI mínima** — «el final de la diástole ventricular, con la válvula mitral recién cerrada. En el
  electrocardiograma cae hacia el inicio del QRS, que sólo orienta: el criterio es la válvula.»
  Respaldado por el nadir que coincide con el cierre mitral y por el disparador del ECG en la
  pendiente de la onda R, que la fuente llama *surrogate*.
- **AI máxima** — «el final de la sístole ventricular, justo cuando la válvula mitral se abre.»
  Respaldado por la definición de la fase de reservorio, que termina en la apertura mitral.
  ⚠️ **Y ESTO CORRIGE EL RÓTULO DEL PASO 3**: «apertura mitral» nombraba el momento del tamaño
  **MÁXIMO**, no el de la pre-contracción. Hoy el paso 3 se llama «AI justo antes de contraerse».
- **Pre-contracción** — «el comienzo de la onda A del flujo mitral, al final de la diástasis. En el
  electrocardiograma cae después del comienzo de la onda P, que sólo orienta: el criterio es el
  flujo de la válvula.» Respaldado palabra por palabra.

⚠️ **UNA COSA NO ESTÁ RESPALDADA Y VA DECLARADA «CRITERIO DE LA APLICACIÓN»**: la orientación de la
AI máxima por el **final de la onda T**. La fuente nombra la onda **R** (fin de diástole) y la onda
**P** (contracción auricular), y para la apertura mitral **no nombra ninguna onda** — nombra la
válvula y el final de la sístole ventricular. Así que el texto del paso lo rotula como criterio de
esta aplicación, que es lo que esta casa manda con lo que una fuente no escribe.

⚠️ **LA CITA VA AL GLOBO ⓘ, NO AL PANEL.** La frase del globo es: «El fin de la diástole y el
comienzo de la contracción auricular se definen por el perfil del flujo de la válvula mitral; las
ondas R y P del electrocardiograma sólo sirven como estimación aproximada (Badano 2018).» El panel
**describe** y no nombra ninguna guía: medido, cero apariciones de «Badano», «folio», «Eur Heart» y
«hoja N» en los tres pasos. **El folio vive acá y en ningún otro lado.**

### Cambios de evidencia — lote 20

| qué | antes | ahora | fuente |
|---|---|---|---|
| rótulo del paso 3 del LARS | «Trazado 3 — apertura mitral» | «Trazado 3 — AI justo antes de contraerse» | Badano 2018, hoja 3 / folio 593 (la apertura mitral cierra el reservorio, o sea la AI máxima) |
| momento del ciclo de cada paso | sólo en el globo, en tres frases propias | en el panel, con un dueño único que el globo lee | la misma |
| criterio del fin de diástole y de la contracción auricular | no se decía | el flujo de la válvula mitral; el ECG sólo orienta | la misma, literal |
| orientación de la AI máxima por el ECG | no se decía | «criterio de la aplicación: hacia el final de la onda T» | **ninguna**: la fuente no la escribe, y por eso se declara |

**Cero cortes, cero fórmulas y cero umbrales se movieron en esta tanda.** El corte del reservorio
(18 %) y el valor normal (39 %) siguen siendo los del lote post-PR13, con su propia fuente y su
propio folio ya registrados más arriba.

---

## El lote 24 (2026-12-05) — el eje largo del volumen biplano de la AURÍCULA izquierda

**Lang RM y cols.** «Recommendations for Cardiac Chamber Quantification by Echocardiography in
Adults.» *J Am Soc Echocardiogr* 2015;28:1-39.
**Regla de folio: `folio = hoja`**, comprobada en el pie o la cabecera impresos de nueve hojas
(la dejó medida la tanda PR13 y la reusa el lote 17).

**Hoja 27 / folio 27, Tabla 11 — la AURÍCULA izquierda**, textual:

> «LA length L is defined as the **shortest** of the two long axes measured in the apical two- and
> four-chamber views»

**Hoja 5 / folio 5 — el VENTRÍCULO izquierdo**, textual, y es la regla CONTRARIA:

> «The use of the **longer** LV length between the apical two- and four-chamber views is
> recommended»

**Son dos cámaras y dos reglas distintas del MISMO documento**, y unificarlas sería el error. El
lote 19 (TAREA 4) leyó las dos en imagen y dejó el cálculo de la aurícula tomando el **más largo**
—o sea lo que la guía NO pide— declarando la frase del globo como criterio propio de la
aplicación y la decisión abierta en `docs/PENDIENTES.md` → **L19-d**. La decisión de Maicol del
**05/12/2026** cierra esa entrada: la aurícula pasa a tomar el **más corto**, `_aivVolBi` usa
`Math.min`, y la frase del globo vuelve a citar la Tabla 11 porque la aplicación hace lo que el
documento escribe. **El folio no se publica en la aplicación**: vive acá.

**Lo que el cambio mueve, medido** sobre los insumos sembrados del lote 19 (A4C con eje 5,05 cm y
A2C con 5,35):

| | con el eje más largo (antes) | con el más corto (hoy) |
|---|---|---|
| monoplanar A4C | 29,6971 mL | 29,6971 mL (no cambia) |
| monoplanar A2C | 29,1071 mL | 29,1071 mL (no cambia) |
| **biplano** | **30,2613 mL** | **28,5644 mL** |
| indexado con superficie 1,60 / 1,80 / 2,00 m² | 18,91 / 16,81 / 15,13 ml/m² | 17,85 / 15,87 / 14,28 |
| banda en los tres | normal | **normal** (no cambia) |

⚠️ **EL RIESGO ES EL BORDE DE BANDA, Y ESTÁ CUANTIFICADO.** El volumen escala con el cociente de
los dos ejes —acá **0,943925**, o sea una caída del **5,61 %**— así que **todo paciente cuyo
volumen indexado con el eje largo cayera entre 34,00 y 36,02 ml/m² pasa de «levemente dilatada» a
«de dimensiones normales»**. Con superficie 1,80 m²: un indexado de **35,0** (63,0 mL) pasa a
**33,04** (59,5 mL) y cruza la banda; uno de **36,5** (65,7 mL) pasa a **34,45** y **no** la cruza.
Los cortes de `AI_VOL_BANDAS` —34, 41 y 48 ml/m²— **no se movieron**.

## El lote 23 (2026-12-02) — los tres pedidos que faltaban del contrato 1.5 de CeiboLink

**No hay ninguna fuente clínica en esta tanda**, y queda dicho: lo que mueve es **la pantalla de
Configuración** —cómo se muestran los datos de red de la computadora y del ecógrafo, y qué dice un
panel de diagnóstico—. **Cero cortes clínicos, cero umbrales, cero fórmulas de severidad y cero
bandas.**

Las fuentes son **dos documentos del repositorio del conector**, leídos en **solo lectura**:

| documento | qué aportó | qué se usó |
|---|---|---|
| `ecosmart-conector/docs/CONTRATO.md` | **§Q1** (los tres campos nuevos de `GET /v1/conexion`, con los tres casos en que `ecografo` viene `null` y por qué no se inventa), **§Q2** (`GET /v1/comprobacion`: los seis pasos, sus **tres** estados y los dos casos reales del `no_se_sabe`) y **§7** (`'1.5.0'` y `'1.5.1'` implementan los dos el contrato 1.5) | **manda sobre el handoff**, y se siguió él |
| `ecosmart-conector/docs/MAPA_DE_PROBLEMAS.md` | los **cuatro** textos de ayuda: su **5.8** (el ping con error es normal, medido con el «Verificar» del SonoScape dando Éxito), su **4.1** (el código, una vez por computadora), su **7.1** (la cuarentena, con los 13 ms medidos en liberar las imágenes) y su **6.1** (la puerta de enlace, medido en el SonoScape E2 que no deja guardar sin ella) | **reescritos** en criollo y en descriptivo |

⚠️ **LOS CUATRO TEXTOS NO SE COPIARON: SE REESCRIBIERON.** La regla de esta casa es que el texto de
la app es **descriptivo** y **no nombra una guía, una sociedad ni un documento**, y el mapa de
problemas es un documento interno del otro repositorio. Lo que entró a la app es **qué pasa y qué
hacer**, con los hechos medidos que esos puntos declaran. Lo fija **TC-1133 (a3)**, que busca nueve
formas de nombrar una fuente y exige **cero**.

⚠️ **Y DONDE EL HANDOFF Y EL CONTRATO DIFIEREN, MANDA EL CONTRATO**, que es lo que la orden pide.
Se encontró **una** diferencia y es de valor, no de forma: el handoff escribe el rótulo del tipo de
dirección como `"wifi"` y la app lo **muestra** como **«Wi-Fi»** —eso ya lo hacía `clnkDirRotulo`
desde la 1.3, y no se tocó—.

### Cambios de evidencia — lote 23

**Ninguno.** Esta tanda no agrega, quita ni mueve una sola cita, nota, clase, nivel, tabla ni folio
del panel de Evidencia ni de Referencias. Los cuatro textos nuevos viven en el **registro de globos**
(`VINFO`, que pasa de **173** a **177** entradas) y **ninguno** de los cuatro tiene entrada en
Referencias ni publica un folio.
