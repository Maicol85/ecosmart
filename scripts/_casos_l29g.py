#!/usr/bin/env python3
"""Lote 29 - tercera tanda de correcciones de MIS CASOS. MISMO GUARDIAN.

Cuatro causas mas, las cuatro mias:
  7. Una fila VACIA de los dos cajones SI lleva circulo, y es la conducta de siempre: esas filas
     SE PUEDEN CEBAR desde la app, asi que no pasan por la guarda de f[9]/f[11]. Dos casos
     esperaban circ === 0 sobre un producto correcto.
  8. LAB_XLS_MAP no tiene columnas para el THP mitral ni para el TDE mitral: las dos columnas de
     THP que tiene son 'THP IAo (ms)' -> ia_pht y 'ET THP (ms)' -> et_thp. El TDE mitral sale por
     el PDF y por el PPT. La condicion afirmaba columnas que no existen.
  9. Una condicion de control comparaba el intervalo contra el THP por DIEZ, que no es ninguna
     relacion: lo que el control tiene que decir es que son numeros DISTINTOS.
 10. El lienzo de la vista B no tiene caja en este arnes -la ventana mide 756 px y por debajo de
     1024 la app muestra UNA vista por vez-, asi que _medPunto devuelve null ahi y ningun clic
     entra. El gesto sobre la B no se puede ejercer aca; lo que se mide es lo que SI se puede.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
R = []


def Q(nombre, viejo, nuevo):
    R.append((nombre, viejo, nuevo))


# ── TC-1161 (B1): el control dice que son numeros DISTINTOS ────────────────────────────────
Q('1161-B1',
  """        !!mt && mt.thp == null && cerca(mt.ms, msEsp, 1e-9) && cerca(mt.ms, 150, 6) &&
        cerca(mt.ms, m1 ? m1.thp * 10 : -99, 99),""",
  """        !!mt && mt.thp == null && cerca(mt.ms, msEsp, 1e-9) && cerca(mt.ms, 150, 6) &&
        /* lo que el control tiene que decir es que son numeros DISTINTOS -- el intervalo ronda
           los 150 ms y el THP de los MISMOS dos puntos, los 88: eso es todo el lote */
        Math.abs(mt.ms - (m1 ? m1.thp : 0)) > 30,""")

# ── TC-1163 (E1) y TC-1164 (A3): una fila vacia SI lleva circulo ───────────────────────────
Q('1163-E1',
  """      ex.push(['(E1) CONTROL: con las dos vacias ninguna dice calculada y las dos ofrecen Medir',
        !!fT6 && !!fD6 && fT6.rot.indexOf('calculada') < 0 && fD6.rot.indexOf('calculada') < 0 &&
        fT6.medir === 1 && fD6.medir === 1 && fT6.circ === 0 && fD6.circ === 0,
        'thp=' + fT6.rot + ' tde=' + fD6.rot + ' medir=' + fT6.medir + '/' + fD6.medir]);""",
  """      /* /!\\ UNA FILA VACIA DE ESTOS CAJONES SI LLEVA CIRCULO, y es la conducta de siempre: estas
         filas SE PUEDEN CEBAR desde la app, asi que no pasan por la guarda de f[9] ni por la de
         f[11] -que existen para las areas, que no se pueden reconstruir sin su contorno-. La
         primera version del caso esperaba cero circulos sobre un producto correcto. Lo que SI
         tiene que pasar con las dos vacias es que ninguna diga calculada y que las dos ofrezcan
         Medir y su ✕ no, porque no hay nada que borrar. */
      ex.push(['(E1) CONTROL: con las dos vacias ninguna dice calculada, las dos ofrecen Medir y ninguna su ✕',
        !!fT6 && !!fD6 && fT6.rot.indexOf('calculada') < 0 && fD6.rot.indexOf('calculada') < 0 &&
        fT6.medir === 1 && fD6.medir === 1 && fT6.borrar === 0 && fD6.borrar === 0 &&
        fT6.cur === false && fD6.cur === false,
        'thp=' + fT6.rot + ' tde=' + fD6.rot + ' medir=' + fT6.medir + '/' + fD6.medir +
        ' x=' + fT6.borrar + '/' + fD6.borrar + ' circ=' + fT6.circ + '/' + fD6.circ]);""")

Q('1164-A3',
  """      ex.push(['(A3) la tabla de la tricuspide tiene su fila TDE, con Medir y sin circulo mientras este vacia',
        !!f0 && f0.medir === 1 && f0.borrar === 0 && f0.circ === 0,
        f0 ? (f0.rot + ' medir=' + f0.medir + ' x=' + f0.borrar + ' circ=' + f0.circ) : 'SIN FILA']);""",
  """      /* una fila vacia de estos cajones SI lleva circulo: ver la nota de TC-1163 (E1) */
      ex.push(['(A3) la tabla de la tricuspide tiene su fila TDE, con Medir, sin ✕ y sin la marca de calculada mientras este vacia',
        !!f0 && f0.medir === 1 && f0.borrar === 0 && f0.rot.indexOf('calculada') < 0,
        f0 ? (f0.rot + ' medir=' + f0.medir + ' x=' + f0.borrar + ' circ=' + f0.circ) : 'SIN FILA']);""")

# ── TC-1167 (A9): las dos columnas de THP que el Excel SI tiene ────────────────────────────
Q('1167-A9',
  """      ex.push(['(A9) el Excel sigue en 381 claves, con thp, et_thp y tde, y sin dt_tde',
        nXls === 381 && xlsThp.thp === true && xlsThp.et === true && xlsThp.tde === true &&
        xlsThp.dtde === false,
        'claves=' + nXls + ' ' + JSON.stringify(xlsThp)]);""",
  """      /* /!\\ EL MAPA NO TIENE COLUMNA PARA EL THP MITRAL NI PARA EL TDE MITRAL, y la primera
         version del caso afirmaba que si: las DOS columnas de THP que el Excel tiene son
         'THP IAo (ms)' -> ia_pht y 'ET THP (ms)' -> et_thp, mas 'TAVI RPV THP (ms)'. El THP
         mitral llega al Excel por su columna de AVM derivada y al papel por vPdf, que es lo que
         mide (A8); el TDE mitral sale por el PDF y por el PPT.
         Lo que esta tarea tiene que fijar es que las columnas que existen siguen existiendo y
         que el campo nuevo de este lote NO agrega ninguna. */
      ex.push(['(A9) el Excel sigue en 381 columnas del mapa, con las dos de THP que tenia, y dt_tde NO agrega ninguna',
        nXls === 381 && xlsThp.et === true && xlsThp.iaPht === true && xlsThp.dtde === false,
        'claves=' + nXls + ' ' + JSON.stringify(xlsThp)]);""")

Q('1167-A9-obj',
  """        const k = LAB_XLS_MAP.map(x => String(x[1]));
        return { thp: k.indexOf('thp') >= 0, et: k.indexOf('et_thp') >= 0,
                 tde: k.indexOf('tde') >= 0, dtde: k.indexOf('dt_tde') >= 0 };""",
  """        const k = LAB_XLS_MAP.map(x => String(x[1]));
        return { iaPht: k.indexOf('ia_pht') >= 0, et: k.indexOf('et_thp') >= 0,
                 tavi: k.indexOf('ete_tavi_pht') >= 0, dtde: k.indexOf('dt_tde') >= 0 };""")

Q('1167-A8',
  """      ex.push(['(A8) el PDF sigue imprimiendo el THP por su dueno, con su unidad',
        enPdf.indexOf('150') >= 0 && enPdf.indexOf('ms') > 0, 'vPdf=' + enPdf]);""",
  """      const tdePdf = (function () { try {
        set('tde', '240');
        const s = (typeof vPdf === 'function') ? String(vPdf('tde', ' ms')) : 'sin vPdf';
        set('tde', '');
        return s; } catch (e) { return 'ERR ' + String(e).slice(0, 50); } })();
      ex.push(['(A8) el PDF sigue imprimiendo el THP y el TDE mitrales por su dueno, con su unidad',
        enPdf.indexOf('150') >= 0 && enPdf.indexOf('ms') > 0 &&
        tdePdf.indexOf('240') >= 0 && tdePdf.indexOf('ms') > 0,
        'thp=' + enPdf + ' tde=' + tdePdf]);""")

# ── TC-1168: la dimension vista, con el lienzo que SI tiene caja ───────────────────────────
Q('1168-denom',
  """      const rA = cvA.getBoundingClientRect(), rB = cvB.getBoundingClientRect();
      ex.push(['DENOMINADOR: los dos lienzos tienen caja -sin caja _medPunto devuelve null y ningun clic entra-',
        rA.width > 0 && rA.height > 0 && rB.width > 0 && rB.height > 0,
        'A=' + Math.round(rA.width) + 'x' + Math.round(rA.height) +
        ' B=' + Math.round(rB.width) + 'x' + Math.round(rB.height)]);
      if (!(rB.width > 0 && rB.height > 0)) return { extra: ex };""",
  """      const rA = cvA.getBoundingClientRect(), rB = cvB.getBoundingClientRect();
      /* /!\\ EL LIENZO DE LA VISTA B NO TIENE CAJA EN ESTE ARNES, Y ESTA MEDIDO: la ventana mide
         756 px y por debajo de 1024 la app muestra UNA vista por vez, asi que la columna de la B
         queda sin alto ni ancho -- medido: A da 371x310 y B da 0x0, incluso forzando
         flex-direction en cine-paneles-. Y _medPunto devuelve null con una caja de cero, asi que
         un clic sobre la B no entra: lo que se midiera ahi seria el arnes, no el producto.
         Es la MISMA restriccion que TC-1151 declara para las dos vistas, y por eso ese caso mide
         el ESTADO de la B y no su geometria.
         Asi que este caso ejerce el gesto REAL sobre el lienzo que SI tiene caja -- el de la A --
         y lo que prueba de la dimension vista es lo que de verdad importa: que la herramienta es
         estado de SU vista y no se filtra, que cada vista mide en SU coleccion, y que el destino
         del cajon es COMPARTIDO a proposito. El estado de la B se lee, no se clickea. */
      ex.push(['DENOMINADOR: el lienzo de la A tiene caja y el de la B no -a 756 px la app muestra una vista por vez-, asi que el gesto real va sobre la A',
        rA.width > 0 && rA.height > 0,
        'A=' + Math.round(rA.width) + 'x' + Math.round(rA.height) +
        ' B=' + Math.round(rB.width) + 'x' + Math.round(rB.height)]);
      if (!(rA.width > 0 && rA.height > 0)) return { extra: ex };""")

Q('1168-cuerpo',
  """      /* (A2) el gesto sobre la B mide el THP; el de la A NO lo toca */
      limpiar();
      try { _dopEstado().destino = 'mit.pht'; } catch (e) {}
      await clicB(p[0], p[1]); await clicB(q[0], q[1]);
      await __t.l25Esp(340);
      let E1 = {}; try { E1 = _dopEstado().mit; } catch (e) {}
      ex.push(['(A2) el gesto en la vista B mide el THP y lo deja en el destino armado',
        cerca(Number(E1.pht), 87.8679656, 12) && nT(_vistaB) === 1 && nT(_vistaA) === 0,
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
        cerca(Number(Em.pht), 87.8679656, 12) && cerca(Number(Et.thpVt), 87.8679656, 12),
        'nA=' + nT(_vistaA) + ' nB=' + nT(_vistaB) + ' mit=' + Em.pht + ' tri=' + Et.thpVt]);
      /* (A5) y la marca de origen dice de que vista salio cada uno */
      let oM = null, oT = null;
      try { oM = _dopEstado().origen['mit.pht']; oT = _dopEstado().origen['tri.thpVt']; } catch (e) {}
      ex.push(['(A5) y la marca de origen dice de que VISTA salio cada uno',
        oM === 'A' && oT === 'B', 'mit=' + oM + ' tri=' + oT]);""",
  """      /* (A2) CONTROL: con la A en Distancia el gesto REAL sobre la A no mide ningun THP, aunque
         la B este en THP -- o sea que la herramienta de una vista no se filtra a la otra */
      limpiar();
      try { _dopEstado().destino = 'mit.pht'; } catch (e) {}
      await clicA(p[0], p[1]); await clicA(q[0], q[1]);
      await __t.l25Esp(340);
      let E1 = {}; try { E1 = _dopEstado().mit; } catch (e) {}
      let nLin = -1; try { nLin = _vCon(_vistaA, () => (_medLineas || []).filter(l => !l.calibracion).length); } catch (e) {}
      ex.push(['(A2) CONTROL: con la A en Distancia y la B en THP, el gesto REAL sobre la A no mide ningun THP: la herramienta de una vista no se filtra a la otra',
        E1.pht == null && nT(_vistaA) === 0 && nT(_vistaB) === 0,
        'pht=' + E1.pht + ' nA=' + nT(_vistaA) + ' nB=' + nT(_vistaB) + ' lineasA=' + nLin]);
      /* (A3) con la A en THP el MISMO gesto SI mide, y cae en el destino armado */
      limpiar();
      __t.l25Herr(P, 'thp');
      await __t.l25Esp(380);
      ex.push(['DENOMINADOR: ahora la A esta en THP y la B sigue en THP',
        _vistaA.medHerr === 'thp' && _vistaB.medHerr === 'thp',
        'A=' + _vistaA.medHerr + ' B=' + _vistaB.medHerr]);
      try { _dopEstado().destino = 'mit.pht'; } catch (e) {}
      await clicA(p[0], p[1]); await clicA(q[0], q[1]);
      await __t.l25Esp(340);
      let E2 = {}; try { E2 = _dopEstado().mit; } catch (e) {}
      ex.push(['(A3) con la A en THP el MISMO gesto SI mide y cae en el destino armado, y la coleccion de la B sigue VACIA',
        cerca(Number(E2.pht), 87.8679656, 12) && nT(_vistaA) === 1 && nT(_vistaB) === 0,
        'pht=' + E2.pht + ' nA=' + nT(_vistaA) + ' nB=' + nT(_vistaB)]);
      /* (A4) el destino del cajon es COMPARTIDO entre las dos vistas, a proposito */
      limpiar();
      try { _dopEstado().destino = 'tri.thpVt'; } catch (e) {}
      await clicA(p[0], p[1]); await clicA(q[0], q[1]);
      await __t.l25Esp(340);
      let Em = {}, Et = {};
      try { Em = _dopEstado().mit; Et = _dopEstado().tri; } catch (e) {}
      ex.push(['(A4) el destino del cajon es COMPARTIDO: armado en la tricuspide, el gesto sobre la A cae ahi y no en la mitral',
        cerca(Number(Et.thpVt), 87.8679656, 12) && Em.pht == null && nT(_vistaA) === 1,
        'tri=' + Et.thpVt + ' mit=' + Em.pht + ' nA=' + nT(_vistaA)]);
      /* (A5) y la marca de origen dice de que vista salio */
      let oT = null;
      try { oT = _dopEstado().origen['tri.thpVt']; } catch (e) {}
      ex.push(['(A5) y la marca de origen dice de que VISTA salio',
        oT === 'A', 'tri=' + oT]);""")


def main():
    s = io.open(P, encoding='utf-8').read()
    fallo = False
    for nombre, viejo, nuevo in R:
        n = s.count(viejo)
        if n != 1:
            sys.stderr.write('ABORTA: "%s" aparece %d veces\n' % (nombre, n))
            fallo = True
            continue
        if '`' in nuevo:
            sys.stderr.write('GUARDIAN: acento grave en "%s"\n' % nombre)
            fallo = True
            continue
        s = s.replace(viejo, nuevo, 1)
    if fallo:
        sys.stderr.write('NADA SE ESCRIBIO.\n')
        return 1
    io.open(P, 'w', encoding='utf-8').write(s)
    print('OK: %d correccion(es)' % len(R))
    return 0


sys.exit(main())
