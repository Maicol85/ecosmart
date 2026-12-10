#!/usr/bin/env python3
"""LOTE 32: arregla el bloque (E) de TC-1181 -- el orden de la herramienta y de la valvula.
La herramienta Doppler va ANTES de abrir la valvula y la THP DESPUES, que es la secuencia que
TC-1151 y TC-1163 ya usan: con los dos cajones compartiendo el id `cine-est-ao`, elegir THP
antes deja el boton de la valvula resolviendo contra el cajon 2D y el modo no cambia."""
import sys, io, subprocess
P='scripts/test_clinico.mjs'
s=io.open(P,encoding='utf-8',newline='').read()

A = """    const pfx = V.pfx;
    __t.l25Herr(pfx, 'thp');
    await esp(220);
    await __t.l28AbrirDop(pfx, 'mit');
    await esp(240);
    const E = _dopEstado();
    E.mit.pht = null;
    const b = (document.getElementById('dop-cajon') || document)
      .querySelector('[data-dop-armar="mit.pht"]');
    if (b) {
      b.click();
      _dopCapturar('thp', { ms: 700 });
      await esp(220);
      const tras700 = _dopEstado().mit.pht;
      b.click();
      _dopCapturar('thp', { ms: 150 });
      await esp(220);
      const tras150 = _dopEstado().mit.pht;
      ex.push(['(E1) con el GESTO REAL: un THP de 700 ms NO se guarda y uno de 150 ms si -- el borde consulta la banda del dueno',
        tras700 === null && tras150 === 150,
        'tras 700 ms: ' + String(tras700) + ' · tras 150 ms: ' + String(tras150)]);
      E.mit.pht = null;
      try { _dopRender(); } catch (e) {}
    } else {
      ex.push(['(E1) con el GESTO REAL: un THP de 700 ms NO se guarda y uno de 150 ms si',
        false, 'no se encontro el boton Medir de mit.pht']);
    }
"""

B = """    const pfx = V.pfx;
    /* (!) EL ORDEN IMPORTA Y ES EL QUE TC-1151 Y TC-1163 YA USAN: la herramienta Doppler va
       ANTES de abrir la valvula y la THP DESPUES. Con los dos cajones compartiendo el id
       cine-est-ao, elegir THP primero deja el boton de la valvula resolviendo contra el cajon
       2D y el modo del Doppler se queda donde estaba -- medido: pedia mit y devolvia ao, y las
       dos capturas caian en la fila generica con el campo en null. */
    __t.l25Herr(pfx, 'vel');
    await esp(220);
    const modo = await __t.l28AbrirDop(pfx, 'mit');
    ex.push(['(D3) DENOMINADOR: la mitral queda abierta en el cajon Doppler por el gesto de su boton',
      modo === 'mit', 'modo=' + String(modo)]);
    __t.l25Herr(pfx, 'thp');
    await esp(240);
    const E = _dopEstado();
    E.mit.pht = null;
    const b = (document.getElementById('dop-cajon') || document)
      .querySelector('[data-dop-armar="mit.pht"]');
    if (b && modo === 'mit') {
      b.click();
      await esp(200);
      const dest1 = _dopEstado().destino;
      _dopCapturar('thp', { ms: 700 });
      await esp(220);
      const tras700 = _dopEstado().mit.pht;
      b.click();
      await esp(200);
      const dest2 = _dopEstado().destino;
      _dopCapturar('thp', { ms: 150 });
      await esp(220);
      const tras150 = _dopEstado().mit.pht;
      /* (!) EL DESTINO SE MIDE APARTE, porque sin el las dos capturas caen en la fila generica
         y el campo queda en null las DOS veces -- que se lee igual que «rechazo las dos». */
      ex.push(['(D4) DENOMINADOR: el boton Medir de la fila del THP arma SU destino las dos veces',
        dest1 === 'mit.pht' && dest2 === 'mit.pht',
        'dest1=' + String(dest1) + ' dest2=' + String(dest2)]);
      ex.push(['(E1) con el GESTO REAL: un THP de 700 ms NO se guarda y uno de 150 ms si -- el borde consulta la banda del dueno',
        tras700 === null && tras150 === 150,
        'tras 700 ms: ' + String(tras700) + ' · tras 150 ms: ' + String(tras150)]);
      E.mit.pht = null;
      try { _dopRender(); } catch (e) {}
    } else {
      ex.push(['(E1) con el GESTO REAL: un THP de 700 ms NO se guarda y uno de 150 ms si',
        false, 'boton=' + String(!!b) + ' modo=' + String(modo)]);
    }
"""

n=s.count(A)
if n!=1: sys.exit('ABORTA: el ancla empareja %d veces'%n)
s=s.replace(A,B,1)
io.open(P,'w',encoding='utf-8',newline='').write(s)
r=subprocess.run(['node','--check',P],capture_output=True,text=True)
if r.returncode!=0: sys.exit('ABORTA: no parsea:\n'+r.stderr[:800])
print('OK: bloque (E) de TC-1181 corregido; node --check pasa')
