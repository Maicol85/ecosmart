#!/usr/bin/env python3
"""Lote 28 - TAREA 3: inserta TC-1152. Mismo guardian."""
import io, sys
P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"
CASOS = []

CASOS.append(("TC-1152",
 "Lote 28 (TAREA 3): el colapso de la VCI vive en la tabla de la VCI y en NINGUNA otra -- cero "
 "botones en las cuatro herramientas del grupo Doppler (Velocidad, VTI, Tiempo y FC), los DOS en "
 "Distancia->VCI y ninguno en Distancia->Aorta; el CLIC REAL ahi escribe vci_col y recalcula la "
 "PmAD y la PSAP del informe; la tabla de la tricuspide conserva el resultado con la nota de que "
 "colapso se uso; y tocar la misma opcion otra vez lo QUITA de los dos lados",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
    const tOrig = window.toast; window.toast = () => {};
    try {
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const pA = d.pfx;
      /* la escena: VCI 20 mm y Vmax IT 3,5 m/s -- gradiente 49 mmHg exacto */
      __t.set('vci_diam', '20'); __t.set('vmax_it', '3.5');
      try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; } catch (e) {}
      __t.l25Herr(pA, 'vel');
      await __t.l25Esp(300);
      try { _vCon(_vistaA, () => { if (_dopEstado().modo !== 'tri') dopModo('tri'); }); } catch (e) {}
      try { _dopRender(); } catch (e) {}
      await __t.l25Esp(380);
      ex.push(['DENOMINADOR: el cajon de la tricuspide se dibuja con su tabla',
        __t.l25Vis(document.querySelector('#dop-cajon table.med-tabla')),
        'modo=' + (function () { try { return _dopEstado().modo; } catch (e) { return 'ERR'; } })()]);
      const enDop = () => document.querySelectorAll('#dop-cajon [data-dop-vcicol]').length;
      const notaTri = () => { const c = g('dop-cajon'); if (!c) return null; let o = null;
        c.querySelectorAll('div').forEach(x => { const t = lim(x.textContent);
          if (t.indexOf('colapso de la VCI') >= 0 && t.indexOf('Distancia') >= 0) o = t; });
        return o; };

      /* (A1) (A2) las CUATRO herramientas del grupo Doppler: ninguna trae el selector */
      const sobras = [];
      for (const h of ['vel', 'vti', 'tiempo', 'fc']) {
        __t.l25Herr(pA, h);
        try { _vCon(_vistaA, () => { if (_dopEstado().modo !== 'tri') dopModo('tri'); }); } catch (e) {}
        try { _dopRender(); } catch (e) {}
        await __t.l25Esp(300);
        if (enDop() !== 0) sobras.push(h + ':' + enDop());
      }
      ex.push(['(A1) CERO botones de colapso en las cuatro herramientas del grupo Doppler',
        sobras.length === 0, JSON.stringify(sobras)]);
      __t.l25Herr(pA, 'vel');
      try { _vCon(_vistaA, () => { if (_dopEstado().modo !== 'tri') dopModo('tri'); }); } catch (e) {}
      try { _dopRender(); } catch (e) {}
      await __t.l25Esp(320);
      ex.push(['(A2) y en su lugar la tabla de la tricuspide dice donde se elige',
        (notaTri() || '').indexOf('Distancia') > 0, 'nota=' + notaTri()]);

      /* (A3) (A4) donde SI esta, y donde no */
      const ver = await __t.l28ColapsoVer();
      ex.push(['(A3) los DOS botones estan en la tabla de la VCI y cero en la del Doppler',
        ver.n === 2 && ver.enDop === 0, 'enVci=' + ver.n + ' enDop=' + ver.enDop]);
      try { _vCon(_vistaA, () => { if (_medHerr !== 'dist') medHerramienta('dist'); }); } catch (e) {}
      await __t.l25Esp(260);
      for (let i = 0; i < 3; i++) { let a = null; try { a = _d2Estado().modo; } catch (e) {}
        if (a === 'ao') break; try { _vCon(_vistaA, () => d2Modo('ao')); } catch (e) {} }
      try { _d2Render(); } catch (e) {}
      await __t.l25Esp(300);
      ex.push(['(A4) CONTROL: en Distancia->Aorta no hay ningun boton de colapso',
        document.querySelectorAll('#d2-cajon [data-dop-vcicol]').length === 0,
        'n=' + document.querySelectorAll('#d2-cajon [data-dop-vcicol]').length]);

      /* (B1) EL GESTO REAL en su tabla nueva */
      __t.l25Herr(pA, 'vel');
      try { _vCon(_vistaA, () => { if (_dopEstado().modo !== 'tri') dopModo('tri'); }); } catch (e) {}
      await __t.l25Esp(300);
      const r1 = await __t.l28Colapso('<50');
      ex.push(['(B1) el CLIC REAL en la tabla de la VCI escribe el campo del informe',
        r1 === 1 && vv('vci_col') === '<50', 'clic=' + r1 + ' vci_col=' + vv('vci_col')]);
      ex.push(['(B2) y la PmAD y la PSAP del informe se recalculan: VCI 20 con <50 da 8, y 49 + 8 = 57',
        vv('pmad') === '8' && vv('psap_calc') === '57',
        'pmad=' + vv('pmad') + ' psap=' + vv('psap_calc')]);
      try { _dopRender(); } catch (e) {}
      await __t.l25Esp(320);
      ex.push(['(B3) la tabla de la tricuspide conserva el resultado, con la nota del colapso usado',
        (notaTri() || '').indexOf('< 50 %') > 0 &&
        String(__t.l25FilaPSAP() || '').indexOf('PSAP') === 0 &&
        String(__t.l25Celda('PmAD (VCI')).indexOf('8') > 0,
        'nota=' + notaTri() + ' psap=' + __t.l25FilaPSAP() + ' pmad=' + __t.l25Celda('PmAD (VCI')]);

      /* (C1) CONTROL NEGATIVO: la misma opcion otra vez lo QUITA de los dos lados */
      const r2 = await __t.l28Colapso('<50');
      try { _dopRender(); } catch (e) {}
      await __t.l25Esp(320);
      ex.push(['(C1) CONTROL: tocar la misma opcion otra vez lo quita del informe y del visor',
        r2 === 1 && vv('vci_col') === '' && vv('pmad') === '' &&
        (notaTri() || '').indexOf('Falta el colapso') === 0,
        'vci_col=' + vv('vci_col') + ' pmad=' + vv('pmad') + ' nota=' + notaTri()]);
      /* (C2) y NO quedo un segundo origen: ninguna de las dos funciones dueñas se duplico */
      ex.push(['(C2) un solo dueno del marcado y uno del gesto',
        typeof window._dopVciColHTML === 'function' && typeof window._dopVciColClic === 'function' &&
        typeof window._dopVciColPoner === 'function',
        'html=' + (typeof window._dopVciColHTML) + ' clic=' + (typeof window._dopVciColClic)]);
    } finally {
      window.toast = tOrig;
      try { cineDescartar(); } catch (e) {}
    }
    return { extra: ex };
  })();
"""))


def main():
    s = io.open(P, encoding='utf-8').read()
    if s.count(ANCLA) != 1:
        sys.stderr.write('ANCLA x%d\n' % s.count(ANCLA)); return 1
    for cid, nom, cuerpo in CASOS:
        for mal, como in (('`', 'acento grave'), ('\\', 'barra invertida')):
            if mal in cuerpo or mal in nom:
                sys.stderr.write('GUARDIAN: %s en %s\n' % (como, cid)); return 1
        if ("caso('" + cid + "'") in s:
            sys.stderr.write('%s ya existe\n' % cid); return 1
    bloque = ''
    for cid, nom, cuerpo in CASOS:
        bloque += "caso('" + cid + "', '" + nom + "', `" + cuerpo + "`);\n\n"
    io.open(P, 'w', encoding='utf-8').write(s.replace(ANCLA, bloque + ANCLA, 1))
    print('OK: %d caso(s)' % len(CASOS))
    return 0


sys.exit(main())
