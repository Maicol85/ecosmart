#!/usr/bin/env python3
"""LOTE 32: el escenario de BORDE DEL REDONDEO, que es el hueco que el barrido destapo.
Con el escenario de referencia (9 mm, 40 cm/s, 5 m/s, 150 cm) los dos encadenamientos
-- del EROA redondeado y del crudo -- publican el MISMO numero, asi que tres mutaciones que
cambian el encadenamiento SOBREVIVIAN. Con r=4 mm, Valiasing 15 cm/s, Vmax 2 m/s y VTI 131 cm
el Vol-R sale 9,8 por el redondeado y 9,9 por el crudo, y la FR 12 % contra 13 %.
CHEQUEA ANTES DE ESCRIBIR."""
import sys, io, subprocess, tempfile, os
P='scripts/test_clinico.mjs'
s=io.open(P,encoding='utf-8',newline='').read()

# ── TC-1178: el escenario de borde en la pantalla y en la columna de Excel ──
A1 = """  campos.forEach(id => pon(id, ''));
  try { calcIM_ESC(); calcIA_ESC(); calcIT_ESC(); cxPisa(); } catch (e) {}
  return { extra: ex };
"""
B1 = """  /* ── (B4) EL BORDE DEL REDONDEO, que es lo que distingue los DOS encadenamientos ──
     (!) ESTE ESCENARIO LO PIDIO EL BARRIDO DE MUTACIONES, no la lectura. Con el escenario de
     referencia -- 9 mm, 40 cm/s, 5 m/s y 150 cm -- el Vol-R sale 61,1 ml por los DOS caminos: el
     que encadena desde el EROA redondeado a un decimal y el que encadena desde el crudo. O sea
     que una mutacion que cambie el encadenamiento NO se puede matar con ese escenario, y tres
     sobrevivieron. Con r 4 mm, Valiasing 15 cm/s, Vmax 2 m/s y VTI 131 cm el EROA da 7,5 mm2 y
     ahi los dos caminos se separan: 9,8 ml por el redondeado y 9,9 por el crudo. */
  campos.forEach(id => pon(id, ''));
  pon('pisa_r', 4); pon('pisa_val', 15); pon('im_vmax', 2); pon('im_itv', 131);
  pon('diam_tsvi', 20); pon('itv_tsvi', 22);
  try { calcIM_ESC(); } catch (e) {}
  await esp(240);
  const bEroa = lim((EL('eroa-val') || {}).textContent);
  const bVolr = lim((EL('volr-val') || {}).textContent);
  const bFr = lim((EL('freg-val') || {}).textContent);
  let xlsB = 'ERR';
  try { const r2 = _labExcelRow({ campos: { pisa_r: '4', pisa_val: '15', im_vmax: '2',
                                            im_itv: '131' } });
        xlsB = String(r2['EROA IM (mm\\u00b2)']) + '/' + String(r2['Vol R IM (ml)']); } catch (e) {}
  ex.push(['(B4) EN EL BORDE DEL REDONDEO la pantalla publica 7.5 mm2 / 9.8 ml / 12%, que es el encadenamiento desde el EROA REDONDEADO y no desde el crudo (que daria 9.9 y 13%)',
    bEroa.indexOf('7.5') === 0 && bVolr.indexOf('9.8') === 0 && bFr.indexOf('12') === 0,
    'pantalla: ' + bEroa + ' | ' + bVolr + ' | ' + bFr]);
  ex.push(['(B5) y la columna de Excel publica el MISMO 9.8, no el 9.9 del encadenamiento crudo',
    xlsB === '7.5/9.8', 'xls=' + xlsB]);

  campos.forEach(id => pon(id, ''));
  try { calcIM_ESC(); calcIA_ESC(); calcIT_ESC(); cxPisa(); } catch (e) {}
  return { extra: ex };
"""

# ── TC-1179: el mismo borde en el visor, contra el informe ──
A2 = """  /* ── (G) CONTROL NEGATIVO: sacar el TSVI deja EROA y Vol-R y se lleva SOLO la FR ── */
"""
B2 = """  /* ── (H) EL BORDE DEL REDONDEO: el visor tiene que encadenar como el informe ──
     (!) ESTE ESCENARIO LO PIDIO EL BARRIDO, igual que el (B4) de TC-1178: con el escenario de
     referencia los dos encadenamientos publican el mismo numero y las mutaciones que lo cambian
     sobreviven. Aca se SIEMBRA el estado en vez de medir con el gesto, a proposito: el gesto ya
     esta medido en (B) y (C), y lo que esta condicion mide es el REDONDEO. */
  const Eb = _dopEstado();
  Object.assign(Eb.mit, { pisa: 4, vmaxAlias: 15, vmaxIm: 2, vtiIm: 131 });
  Object.assign(Eb.ao, { diam: 20, vtiTsvi: 22 });
  await __t.l28AbrirDop(pfx, 'mit');
  await esp(280);
  const borde = filasCalc();
  pon('pisa_r', 4); pon('pisa_val', 15); pon('im_vmax', 2); pon('im_itv', 131);
  pon('diam_tsvi', 20); pon('itv_tsvi', 22);
  try { calcIM_ESC(); } catch (e) {}
  await esp(260);
  const bI = [lim((EL('eroa-val') || {}).textContent), lim((EL('volr-val') || {}).textContent),
              lim((EL('freg-val') || {}).textContent)];
  ex.push(['(H1) EN EL BORDE DEL REDONDEO el visor publica 7.5 mm2 / 9.8 mL / 12%, o sea encadena desde el EROA REDONDEADO -- desde el crudo daria 9.9 y 13%',
    borde !== 'NONODO' &&
    borde.filas.filter(f => f.indexOf('EROA por PISA=7.5mm\\u00b2') === 0).length === 1 &&
    borde.filas.filter(f => f.indexOf('Vol. regurgitante=9.8mL') === 0).length === 1 &&
    borde.filas.filter(f => f.indexOf('Fracci\\u00f3n regurgitante=12%') === 0).length === 1,
    borde === 'NONODO' ? 'NONODO' : borde.filas.join(' / ')]);
  ex.push(['(H2) y el informe publica los MISMOS tres numeros con los mismos insumos',
    bI[0].indexOf('7.5') === 0 && bI[1].indexOf('9.8') === 0 && bI[2].indexOf('12') === 0,
    'informe: ' + bI.join(' | ')]);

  /* ── (G) CONTROL NEGATIVO: sacar el TSVI deja EROA y Vol-R y se lleva SOLO la FR ── */
"""

for i,(a,b) in enumerate([(A1,B1),(A2,B2)]):
    n=s.count(a)
    if n!=1: sys.exit('ABORTA: ancla %d empareja %d veces'%(i,n))
for a,b in [(A1,B1),(A2,B2)]:
    s=s.replace(a,b,1)

if s.count('`') % 2 != 0:
    sys.exit('ABORTA: numero IMPAR de acentos graves tras el parche')

fd,tmp=tempfile.mkstemp(suffix='.mjs'); os.close(fd)
io.open(tmp,'w',encoding='utf-8',newline='').write(s)
r=subprocess.run(['node','--check',tmp],capture_output=True,text=True)
os.unlink(tmp)
if r.returncode!=0: sys.exit('ABORTA (no escribo): no parsea:\n'+r.stderr[:800])
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('OK: el escenario de borde del redondeo entro en TC-1178 y en TC-1179')
