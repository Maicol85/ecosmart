#!/usr/bin/env python3
"""LOTE 32: cierra los DOS sobrevivientes del barrido, que son huecos reales de mis casos.

  mutacion  5: `cr` pasa a FILTRAR el infinito. Tras el arreglo de L32-g `cr` ya solo cubre las
               entradas PRIMARIAS, y ninguna condicion las probaba con Infinity -- el escenario
               `alias-desbord` usa 1e200, que es FINITO. Con la mutacion, un vmaxCms infinito
               -im_vmax 1e307 x 100- devuelve null y el .toFixed del llamador vuelve a LANZAR,
               que es justo el defecto que L32-g cerro.
  mutacion 11: la FR del visor deriva del Vol-R y del VSV SIN redondear. Con TSVI 20 mm / 22 cm
               los dos caminos dan 12 %, asi que el escenario del borde no la discrimina. Con
               TSVI 16 mm / 14 cm y VTI 140 cm da 30 % contra 29 %.
CHEQUEA ANTES DE ESCRIBIR."""
import sys, io, subprocess, tempfile, os
P='scripts/test_clinico.mjs'
s=io.open(P,encoding='utf-8',newline='').read()

# ── TC-1178: el infinito por las entradas PRIMARIAS ──
A1 = """  /* ── (B) LAS CINCO COPIAS, con el MISMO dato fisico ──
"""
B1 = """  /* ── (A5) EL INFINITO TAMBIEN PASA POR LAS ENTRADAS PRIMARIAS, y esto lo pidio el barrido ──
     (!) EL HUECO ERA MIO: la coercion de las primarias es distinta de la de las sobreescrituras
     -- rechaza NaN y deja pasar el infinito -- y ninguna condicion la probaba con Infinity. El
     escenario de desborde que ya tenia usa 1e200, que es FINITO. Y el caso REAL existe: con la
     Vmax IM en 1e307 el campo vale 1e307 y vmaxIM * CMS_POR_MS desborda a Infinity. Si las
     primarias lo filtraran, el EROA volveria a ser null y el .toFixed(1) del llamador
     volveria a LANZAR, que es exactamente el defecto que L32-g cerro. */
  const infP = _pisaCadena({ rMm: 9, valiasCms: 40, vmaxCms: Infinity });
  const infN = _pisaCadena({ rMm: 9, valiasCms: Infinity, vmaxCms: 500 });
  ex.push(['(A5) con la Vmax infinita el EROA da 0 y con el Valiasing infinito da Infinity -- las primarias NO filtran el infinito, y de eso depende que el llamador no lance',
    infP.eroaMm2 === 0 && infN.eroaMm2 === Infinity,
    'vmax=Infinity -> ' + String(infP.eroaMm2) + ' · valiasing=Infinity -> ' + String(infN.eroaMm2)]);
  /* (!) Y DE PUNTA A PUNTA, que es lo que lo vuelve un defecto y no una curiosidad: con la Vmax
     en 1e307 la pantalla tiene que publicar algo y NO tirar una excepcion que la deje escrita por
     partes. */
  let cayo = null;
  const ponI = (id, v) => { const e = EL(id); if (e) e.value = String(v); };
  ['pisa_r','pisa_val','im_vmax','im_itv','diam_tsvi','itv_tsvi'].forEach(id => ponI(id, ''));
  ponI('pisa_r', 1e200); ponI('pisa_val', 40); ponI('im_vmax', 1e307); ponI('im_itv', 150);
  try { calcIM_ESC(); } catch (e) { cayo = String(e && e.message || e).slice(0, 110); }
  await esp(240);
  const nanEroa = lim((EL('eroa-val') || {}).textContent);
  const nanVolr = lim((EL('volr-val') || {}).textContent);
  ex.push(['(A6) con la Vmax IM en 1e307 la pantalla publica NaN en las DOS filas y NO lanza -- sin esto la funcion quedaba a la mitad y el Vol-R conservaba el valor del paciente anterior',
    cayo === null && nanEroa.indexOf('NaN') === 0 && nanVolr.indexOf('NaN') === 0,
    'excepcion=' + String(cayo) + ' · eroa=' + nanEroa + ' · volr=' + nanVolr]);

  /* ── (B) LAS CINCO COPIAS, con el MISMO dato fisico ──
"""

# ── TC-1179: el segundo borde, donde SOLO la FR discrimina ──
A2 = """  /* ── (G) CONTROL NEGATIVO: sacar el TSVI deja EROA y Vol-R y se lleva SOLO la FR ── */
"""
B2 = """  /* ── (H3) UN SEGUNDO BORDE, DONDE SOLO LA FR DISCRIMINA — tambien lo pidio el barrido ──
     (!) CON TSVI 20 mm / 22 cm LOS DOS CAMINOS DE LA FR DAN 12 %, asi que (H1) no podia matar la
     mutacion que la deriva del Vol-R y del VSV sin redondear. Con TSVI 16 mm / 14 cm y VTI del
     jet 140 cm el EROA da 8,4 mm2, el Vol-R 11,8 mL y la FR 30 % por el camino redondeado contra
     29 % por el crudo. Buscado por barrido numerico pidiendo que el Vol-R mostrado tambien
     discrimine, asi que este escenario solo mata las DOS. */
  Object.assign(Eb.mit, { pisa: 4, vmaxAlias: 15, vmaxIm: 1.8, vtiIm: 140 });
  Object.assign(Eb.ao, { diam: 16, vtiTsvi: 14 });
  await __t.l28AbrirDop(pfx, 'mit');
  await esp(280);
  const borde2 = filasCalc();
  pon('pisa_r', 4); pon('pisa_val', 15); pon('im_vmax', 1.8); pon('im_itv', 140);
  pon('diam_tsvi', 16); pon('itv_tsvi', 14);
  try { calcIM_ESC(); } catch (e) {}
  await esp(260);
  const b2I = [lim((EL('eroa-val') || {}).textContent), lim((EL('volr-val') || {}).textContent),
               lim((EL('freg-val') || {}).textContent)];
  ex.push(['(H3) en el SEGUNDO borde el visor publica 8.4 mm2 / 11.8 mL / 30%, o sea que la FR tambien encadena desde los numeros REDONDEADOS -- desde los crudos daria 29%',
    borde2 !== 'NONODO' &&
    borde2.filas.filter(f => f.indexOf('EROA por PISA=8.4mm\\u00b2') === 0).length === 1 &&
    borde2.filas.filter(f => f.indexOf('Vol. regurgitante=11.8mL') === 0).length === 1 &&
    borde2.filas.filter(f => f.indexOf('Fracci\\u00f3n regurgitante=30%') === 0).length === 1,
    borde2 === 'NONODO' ? 'NONODO' : borde2.filas.join(' / ')]);
  ex.push(['(H4) y el informe publica los MISMOS tres con los mismos insumos',
    b2I[0].indexOf('8.4') === 0 && b2I[1].indexOf('11.8') === 0 && b2I[2].indexOf('30') === 0,
    'informe: ' + b2I.join(' | ')]);

  /* ── (G) CONTROL NEGATIVO: sacar el TSVI deja EROA y Vol-R y se lleva SOLO la FR ── */
"""

for i,(a,b) in enumerate([(A1,B1),(A2,B2)]):
    n=s.count(a)
    if n!=1: sys.exit('ABORTA: ancla %d empareja %d veces'%(i,n))
for a,b in [(A1,B1),(A2,B2)]:
    s=s.replace(a,b,1)

if s.count('`') % 2 != 0:
    sys.exit('ABORTA: numero IMPAR de acentos graves')
fd,tmp=tempfile.mkstemp(suffix='.mjs'); os.close(fd)
io.open(tmp,'w',encoding='utf-8',newline='').write(s)
r=subprocess.run(['node','--check',tmp],capture_output=True,text=True)
os.unlink(tmp)
if r.returncode!=0: sys.exit('ABORTA (no escribo):\n'+r.stderr[:800])
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('OK: (A5), (A6), (H3) y (H4) agregados')
