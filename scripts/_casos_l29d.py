#!/usr/bin/env python3
"""Lote 29 (cuarta parte) - la dimension VISTA de la matriz. MISMO GUARDIAN."""
import io, sys

P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"
CASOS = []

CASOS.append(("TC-1168",
 "Lote 29 (TAREA 2, dimension vista): el THP por pendiente se mide en CUALQUIERA de las dos "
 "vistas y cae en el destino armado -- la herramienta es estado de SU vista, con la A en "
 "Distancia y la B en THP el gesto sobre la B mide y el de la A no, y el valor llega al mismo "
 "campo del cajon, que es compartido a proposito",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    try {
      const d = await __t.l29Visor();
      ex.push(['DENOMINADOR: el visor abrio sobre un trazo espectral sintetico', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const P = d.pfx;
      const m0 = await __t.l28AbrirDop(P, 'mit');
      ex.push(['DENOMINADOR: la mitral quedo abierta', m0 === 'mit', 'modo=' + m0]);
      /* se monta la vista B con la misma imagen, igual que TC-1151 */
      try { if (!_vistaB) { const cont = g('cine-vistas') || g('cine-ov');
        const VB = _vNueva('b-', 'B'); _vMontarPanel(cont, 'b-'); _vistaB = VB; _vCablear(VB);
        VB.datos = _vistaA.datos; _vActivarMedicion(VB); } } catch (e) {}
      await __t.l25Esp(560);
      ex.push(['DENOMINADOR: la vista B se monto', !!_vistaB, 'hayB=' + !!_vistaB]);
      if (!_vistaB) return { extra: ex };
      const cvA = g(P + 'cine-med'), cvB = g('b-cine-med');
      ex.push(['DENOMINADOR: los dos lienzos existen', !!cvA && !!cvB,
        'A=' + !!cvA + ' B=' + !!cvB]);
      if (!cvA || !cvB) return { extra: ex };
      const mk = cv => async (x, y) => { const r = cv.getBoundingClientRect();
        cv.dispatchEvent(new MouseEvent('click', { bubbles: true,
          clientX: r.left + x * (r.width / cv.width),
          clientY: r.top + y * (r.height / cv.height) })); await __t.l25Esp(200); };
      const clicA = mk(cvA), clicB = mk(cvB);
      const pt = (v, t) => [100 + t / 3, 250 - v / 2];
      const p = pt(400, 0), q = pt(200, 150);
      const limpiar = () => { try { const E = _dopEstado();
        E.mit.pht = null; E.mit.tde = null;
        delete E.origen['mit.pht']; delete E.origen['mit.tde'];
        _vCon(_vistaA, () => { _medTiempos.length = 0; _medPuntos = []; });
        _vCon(_vistaB, () => { _medTiempos.length = 0; _medPuntos = []; });
        _dopRender(); } catch (e) {} };
      const nT = V => { try { return _vCon(V, () => _medTiempos.length); } catch (e) { return -1; } };
      const cerca = (a, b, t) => (a != null && isFinite(a) && Math.abs(a - b) <= t);

      /* (A1) la herramienta es estado de SU vista: la A en Distancia y la B en THP */
      __t.l25Herr(P, 'dist');
      __t.l25Herr('b-', 'thp');
      await __t.l25Esp(420);
      ex.push(['(A1) la herramienta es estado de SU vista: la A en Distancia y la B en THP',
        _vistaA.medHerr === 'dist' && _vistaB.medHerr === 'thp',
        'A=' + _vistaA.medHerr + ' B=' + _vistaB.medHerr]);
      /* (A2) el gesto sobre la B mide el THP; el de la A NO lo toca */
      limpiar();
      try { _dopEstado().destino = 'mit.pht'; } catch (e) {}
      await clicB(p[0], p[1]); await clicB(q[0], q[1]);
      await __t.l25Esp(340);
      let E1 = {}; try { E1 = _dopEstado().mit; } catch (e) {}
      ex.push(['(A2) el gesto en la vista B mide el THP y lo deja en el destino armado',
        cerca(Number(E1.pht), 87.8679656, 0.05) && nT(_vistaB) === 1 && nT(_vistaA) === 0,
        'pht=' + E1.pht + ' nB=' + nT(_vistaB) + ' nA=' + nT(_vistaA)]);
      /* (A3) CONTROL: el MISMO gesto en la A, que esta en Distancia, NO mide ningun THP */
      limpiar();
      try { _dopEstado().destino = 'mit.pht'; } catch (e) {}
      await clicA(p[0], p[1]); await clicA(q[0], q[1]);
      await __t.l25Esp(340);
      let E2 = {}; try { E2 = _dopEstado().mit; } catch (e) {}
      let nLin = -1; try { nLin = _vCon(_vistaA, () => (_medLineas || []).filter(l => !l.calibracion).length); } catch (e) {}
      ex.push(['(A3) CONTROL: el MISMO gesto en la vista A -que esta en Distancia- no mide ningun THP',
        E2.pht == null && nT(_vistaA) === 0,
        'pht=' + E2.pht + ' nA=' + nT(_vistaA) + ' lineasA=' + nLin]);
      /* (A4) y con las DOS en THP cada una mide en su propia coleccion */
      limpiar();
      __t.l25Herr(P, 'thp');
      await __t.l25Esp(380);
      try { _dopEstado().destino = 'mit.pht'; } catch (e) {}
      await clicA(p[0], p[1]); await clicA(q[0], q[1]);
      await __t.l25Esp(300);
      try { _dopEstado().destino = 'tri.thpVt'; } catch (e) {}
      await clicB(p[0], p[1]); await clicB(q[0], q[1]);
      await __t.l25Esp(340);
      let Em = {}, Et = {};
      try { Em = _dopEstado().mit; Et = _dopEstado().tri; } catch (e) {}
      ex.push(['(A4) con las dos en THP cada vista mide en SU coleccion y cada valor cae en SU destino',
        nT(_vistaA) === 1 && nT(_vistaB) === 1 &&
        cerca(Number(Em.pht), 87.8679656, 0.05) && cerca(Number(Et.thpVt), 87.8679656, 0.05),
        'nA=' + nT(_vistaA) + ' nB=' + nT(_vistaB) + ' mit=' + Em.pht + ' tri=' + Et.thpVt]);
      /* (A5) y la marca de origen dice de que vista salio cada uno */
      let oM = null, oT = null;
      try { oM = _dopEstado().origen['mit.pht']; oT = _dopEstado().origen['tri.thpVt']; } catch (e) {}
      ex.push(['(A5) y la marca de origen dice de que VISTA salio cada uno',
        oM === 'A' && oT === 'B', 'mit=' + oM + ' tri=' + oT]);
      try { if (typeof vistaCerrarUna === 'function') vistaCerrarUna(_vistaB); } catch (e) {}
      await __t.l25Esp(320);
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
