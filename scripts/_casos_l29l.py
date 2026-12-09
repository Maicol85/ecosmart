#!/usr/bin/env python3
"""Lote 29 - TC-1169: la MISMA recta da el MISMO THP por las DOS rutas. MISMO GUARDIAN.

Es el caso que la decision del medico del 09/12/2026 pide, y lo que mide es la invariante que
esa decision COMPRA y que antes NO se cumplia: con dos constantes, la herramienta medía una recta
y publicaba THP = FACTOR x TDE, pero la fila de al lado derivaba con 0,29 -- o sea que sobre la
MISMA recta la app tenia dos THP distintos segun por donde se entrara, y el circulo de la fila
derivada podia cargar al informe un numero que la herramienta no habia medido.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"
CASOS = []

CASOS.append(("TC-1169",
 "Lote 29 (decision del 09/12): la MISMA recta da el MISMO THP por las DOS rutas -- la "
 "herramienta por pendiente y la conversion usan la MISMA constante, asi que el TDE medido de una "
 "recta derivado de vuelta devuelve EXACTAMENTE el THP medido de esa recta, y la ida y vuelta "
 "cierra en los dos sentidos; con el factor redondeado NO cerraria, y eso tambien se mide",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const tOrig = window.toast; window.toast = () => {};
    try {
      const F = window.THP_FACTOR;
      const cerca = (a, b, t) => (a != null && isFinite(a) && Math.abs(a - b) <= t);
      /* DENOMINADOR: una sola constante, y el segundo dueno retirado. Sin esto, todo lo de abajo
         mediria sobre dos numeros y la invariante no podria cumplirse. */
      ex.push(['DENOMINADOR: la constante es UNA SOLA -el factor exacto- y el segundo dueno ya no existe',
        Math.abs(F - 0.2928932188134524) < 1e-12 && typeof window.THP_TDE_K === 'undefined' &&
        typeof window._thpPorPendiente === 'function' && typeof window._thpTdeDe === 'function',
        'FACTOR=' + F + ' K=' + String(window.THP_TDE_K)]);
      if (!(Math.abs(F - 0.2928932188134524) < 1e-12)) return { extra: ex };

      /* ══ (A) LA CUENTA PURA: el THP y el TDE que la herramienta publica de UNA recta son la
         misma recta leida de dos formas, sin redondeo en el medio ═══════════════════════════ */
      const r1 = _thpPorPendiente(400, 0, 200, 150);
      ex.push(['(A1) de una recta la cuenta publica un THP y un TDE que cumplen THP = FACTOR x TDE, exacto',
        r1.ok === true && cerca(r1.thp, F * r1.tde, 1e-12),
        'thp=' + r1.thp + ' tde=' + r1.tde + ' Fxtde=' + (F * r1.tde)]);

      const d = await __t.l29Visor();
      ex.push(['DENOMINADOR: el visor abrio sobre un trazo espectral sintetico', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const P = d.pfx, cv = g(P + 'cine-med');
      if (!cv) { ex.push(['DENOMINADOR: el lienzo existe', false, 'no']); return { extra: ex }; }
      /* clientX es un ENTERO en la norma del DOM: ver la nota de TC-1161 */
      const efec = (x, y) => { const r = cv.getBoundingClientRect();
        const cx = Math.round(r.left + x * (r.width / cv.width));
        const cy = Math.round(r.top + y * (r.height / cv.height));
        return { cx: cx, cy: cy }; };
      const clicE = async (e) => { cv.dispatchEvent(new MouseEvent('click',
        { bubbles: true, clientX: e.cx, clientY: e.cy })); await __t.l25Esp(200); };
      const pt = (v, t) => [100 + t / 3, 250 - v / 2];
      const herr = h => { try { _vCon(_vistaA, () => medHerramienta(h)); } catch (e) {} };
      const limpiar = () => { try { const E = _dopEstado();
        E.mit.pht = null; E.mit.tde = null;
        delete E.origen['mit.pht']; delete E.origen['mit.tde'];
        _vCon(_vistaA, () => { _medTiempos.length = 0; _medPuntos = []; });
        _dopRender(); } catch (e) {} };

      herr('vel'); await __t.l25Esp(240);
      const m0 = await __t.l28AbrirDop(P, 'mit');
      ex.push(['DENOMINADOR: la mitral quedo abierta en el cajon Doppler', m0 === 'mit', 'modo=' + m0]);
      if (m0 !== 'mit') return { extra: ex };

      /* ══ (B) EL GESTO REAL: se mide UNA recta con la herramienta por pendiente ══════════ */
      limpiar();
      herr('thp'); await __t.l25Esp(240);
      const arm = document.querySelector('[data-dop-armar="mit.pht"]');
      ex.push(['DENOMINADOR: la fila del THP ofrece Medir', !!arm, 'armar=' + !!arm]);
      if (arm) { arm.click(); await __t.l25Esp(280); }
      const zA = pt(400, 0), zB = pt(200, 150);
      await clicE(efec(zA[0], zA[1])); await clicE(efec(zB[0], zB[1]));
      await __t.l25Esp(340);
      let med = null;
      try { const A = _vCon(_vistaA, () => _medTiempos); med = (A && A.length) ? A[A.length - 1] : null; } catch (e) {}
      ex.push(['DENOMINADOR: el gesto real midio la recta y guardo su THP y su TDE',
        !!med && med.thp != null && med.tde != null && med.thp > 0 && med.tde > 0,
        'thp=' + (med ? med.thp : null) + ' tde=' + (med ? med.tde : null)]);
      if (!med) return { extra: ex };
      let phtEst = null; try { phtEst = _dopEstado().mit.pht; } catch (e) {}
      ex.push(['DENOMINADOR: ese THP quedo en el campo de la fila',
        cerca(Number(phtEst), med.thp, 1e-9), 'campo=' + phtEst + ' medido=' + med.thp]);

      /* ══ (C) RUTA 1 -> RUTA 2: el TDE que la fila derivada publica, derivado de vuelta,
         devuelve EXACTAMENTE el THP medido. Es la invariante que la decision compra. ══════ */
      let derTde = null;
      try { const q = _thpTdeDe('mit.tde'); derTde = q ? q.val : null; } catch (e) {}
      ex.push(['(C1) con el THP medido, la fila del TDE publica el TDE de ESA MISMA recta: el que la herramienta calculo',
        derTde != null && cerca(derTde, med.tde, 1e-9),
        'derivado=' + derTde + ' medido por la herramienta=' + med.tde +
        ' diferencia=' + (derTde == null ? 'x' : Math.abs(derTde - med.tde))]);
      /* y ahora al reves: ese TDE como valor MEDIDO, y el THP derivado de el */
      limpiar();
      try { _dopEstado().mit.tde = med.tde; _dopRender(); } catch (e) {}
      await __t.l25Esp(260);
      let derThp = null;
      try { const q = _thpTdeDe('mit.pht'); derThp = q ? q.val : null; } catch (e) {}
      ex.push(['(C2) y con ese TDE cargado, el THP derivado es EXACTAMENTE el que la herramienta midio de la misma recta',
        derThp != null && cerca(derThp, med.thp, 1e-9),
        'derivado=' + derThp + ' medido=' + med.thp +
        ' diferencia=' + (derThp == null ? 'x' : Math.abs(derThp - med.thp))]);
      /* (C3) la IDA Y VUELTA cierra: THP -> TDE -> THP sobre el mismo numero */
      const ida = med.thp / F, vuelta = F * ida;
      ex.push(['(C3) la ida y vuelta cierra: THP -> TDE -> THP devuelve el mismo numero',
        cerca(vuelta, med.thp, 1e-9), 'ida=' + ida + ' vuelta=' + vuelta + ' original=' + med.thp]);

      /* ══ (D) CONTROL: con el factor REDONDEADO la invariante NO se cumpliria ════════════
         Sin esto, (C1) y (C2) pasarian en verde con CUALQUIER constante unica y no estarian
         midiendo la decision, sino una tautologia. Lo que la decision compra es que la constante
         de la conversion sea LA MISMA que la de la herramienta, y eso se ve comparando contra la
         que NO lo era. Se usa un TDE exacto de 300 ms para que el numero sea deterministico. */
      const conK = 0.29 * 300, conF = F * 300;
      ex.push(['(D1) CONTROL: con el factor redondeado 0,29 la conversion de la MISMA recta daria otro THP',
        Math.abs(conK - conF) > 0.5 &&
        String(Math.round(conK)) === '87' && String(Math.round(conF)) === '88' &&
        Math.round(conK) !== Math.round(conF),
        '0,29x300=' + conK + ' Fx300=' + conF + ' diferencia=' + Math.abs(conK - conF) +
        ' redondeados=' + Math.round(conK) + '/' + Math.round(conF)]);
      ex.push(['(D2) CONTROL: y sobre la recta MEDIDA, el redondeado se aparta del THP de la herramienta mas de medio milisegundo',
        Math.abs(0.29 * med.tde - med.thp) > 0.5 &&
        Math.abs(F * med.tde - med.thp) < 1e-9,
        'con 0,29=' + (0.29 * med.tde) + ' con F=' + (F * med.tde) + ' medido=' + med.thp]);

      /* ══ (E) Y LO QUE EL MEDICO VE: las dos filas publican numeros coherentes ═══════════ */
      limpiar();
      try { _dopEstado().mit.pht = med.thp; _dopRender(); } catch (e) {}
      await __t.l25Esp(280);
      const filas = () => { const o = []; const c = g('dop-cajon');
        if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
          const td = tr.querySelector('td:first-child');
          o.push({ rot: __t.l25Lim(td ? td.textContent : ''), txt: __t.l25Lim(tr.textContent) }); });
        return o; };
      const fTde = filas().filter(f => f.rot.indexOf('TDE') === 0)[0] || null;
      const fThp = filas().filter(f => f.rot.indexOf('THP VM') === 0)[0] || null;
      ex.push(['(E1) en pantalla la fila del THP publica el medido y la del TDE el de la MISMA recta, marcada como calculada',
        !!fThp && !!fTde && fThp.rot.indexOf('calculada') < 0 &&
        fTde.rot.indexOf('calculada') > 0 &&
        fThp.txt.indexOf(String(Math.round(med.thp))) > 0 &&
        fTde.txt.indexOf(String(Math.round(med.tde))) > 0,
        'thp=' + (fThp ? fThp.txt.slice(0, 40) : 'SIN') + ' buscado=' + Math.round(med.thp) +
        ' | tde=' + (fTde ? fTde.txt.slice(0, 44) : 'SIN') + ' buscado=' + Math.round(med.tde)]);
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
        sys.stderr.write('ANCLA x%d -- no se escribe nada\n' % s.count(ANCLA))
        return 1
    for cid, nom, cuerpo in CASOS:
        for mal, como in (('`', 'acento grave'), ('\\', 'barra invertida')):
            if mal in cuerpo or mal in nom:
                sys.stderr.write('GUARDIAN: %s en %s -- no se escribe nada\n' % (como, cid))
                return 1
        if ("caso('" + cid + "'") in s:
            sys.stderr.write('%s ya existe -- no se escribe nada\n' % cid)
            return 1
    bloque = ''
    for cid, nom, cuerpo in CASOS:
        bloque += "caso('" + cid + "', '" + nom + "', `" + cuerpo + "`);\n\n"
    s = s.replace(ANCLA, bloque + ANCLA, 1)
    io.open(P, 'w', encoding='utf-8').write(s)
    print('OK: %d caso(s) insertado(s)' % len(CASOS))
    return 0


sys.exit(main())
