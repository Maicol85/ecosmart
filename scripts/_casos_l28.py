#!/usr/bin/env python3
"""Lote 28 - inserta los casos nuevos. MISMO GUARDIAN que L26-h y el lote 27.

Aborta ANTES de escribir si algun cuerpo trae un acento grave o una barra invertida: el cuerpo
de un caso es un template literal, asi que un backtick cierra la cadena y el archivo deja de
parsear con un SyntaxError que apunta decenas de lineas ANTES del culpable, y una barra
invertida no sobrevive a la escritura -una regex de espacios llega sin su barra y reemplaza las
ESES-. Es la trampa que esta casa paga desde cuarenta y siete tandas.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"
CASOS = []

# == TC-1151 - TAREA 2 =======================================================================
CASOS.append(("TC-1151",
 "Lote 28 (TAREA 2): cada tabla del visor vive SOLO en su boton -- con la VCI medida con el "
 "GESTO REAL (Distancia, estructura VCI, Medir y dos clics), Distancia->VCI muestra una sola "
 "fila y NINGUNA de la tricuspide; Area, Volumen AI y Simpson no arrastran ninguna tabla; "
 "Velocidad->Pulmonar no trae abajo la fila VCI; y al volver al boton el dato sigue ahi",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    try {
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const P = d.pfx;
      const cv = g(P + 'cine-med');
      ex.push(['DENOMINADOR: el lienzo de medicion existe', !!cv, 'cv=' + !!cv]);
      if (!cv) return { extra: ex };
      const ac = (x, y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x * (r.width / cv.width), clientY: r.top + y * (r.height / cv.height) }; };
      const clic = (x, y) => cv.dispatchEvent(new MouseEvent('click',
        Object.assign({ bubbles: true }, ac(x, y))));
      const toc = async (id) => { const b = g(P + id); if (b) b.click();
        await __t.l25Esp(300); return !!b; };
      /* lee el estado de los dos cajones: visible y los rotulos de sus filas */
      const vis = (id) => { const c = g(id);
        return !!(c && c.style.display !== 'none' && c.offsetParent !== null); };
      const rots = (id) => { const c = g(id); const o = [];
        if (c) c.querySelectorAll('table.med-tabla tbody tr td:first-child')
          .forEach(td => { const t = lim(td.textContent); if (t) o.push(t); });
        return o; };
      const foto = () => ({ d2: vis('d2-cajon'), dop: vis('dop-cajon'),
        f2: rots('d2-cajon'), fd: rots('dop-cajon') });
      const hayVci = (F) => F.f2.concat(F.fd).filter(t => t.indexOf('VCI') >= 0).length;
      const hayTri = (F) => F.fd.filter(t => t.indexOf('tricusp') >= 0 ||
        t.indexOf('Vmax IT') >= 0).length;

      /* == GESTO REAL 1: Distancia -> estructura VCI -> Medir -> dos clics ================== */
      const b1 = await toc('cine-med-dist');
      const b2 = await toc('cine-est-vci');
      ex.push(['DENOMINADOR: los botones de Distancia y de la estructura VCI existen',
        b1 && b2, 'dist=' + b1 + ' vci=' + b2]);
      const arm = document.querySelector('[data-d2-armar="vci.vci"]');
      ex.push(['DENOMINADOR: la fila de la VCI ofrece Medir', !!arm, 'armar=' + !!arm]);
      if (arm) { arm.click(); await __t.l25Esp(280); }
      clic(120, 200); await __t.l25Esp(160); clic(120, 260); await __t.l25Esp(420);
      let vVci = null; try { vVci = _d2Valor('vci.vci'); } catch (e) {}
      ex.push(['DENOMINADOR: el gesto real midio la VCI y quedo en su campo',
        vVci != null && isFinite(Number(vVci)), 'vci=' + vVci]);

      /* == GESTO REAL 2: Distancia -> estructura Aorta -> Medir -> dos clics =============== */
      await toc('cine-est-ao');
      const armA = document.querySelector('[data-d2-armar="ao.sinusal"]');
      if (armA) { armA.click(); await __t.l25Esp(280); }
      clic(150, 180); await __t.l25Esp(160); clic(150, 300); await __t.l25Esp(420);
      let vAo = null; try { vAo = _d2Valor('ao.sinusal'); } catch (e) {}
      ex.push(['DENOMINADOR: y midio tambien el seno de Valsalva, en OTRA estructura',
        vAo != null && isFinite(Number(vAo)), 'ao=' + vAo]);

      /* == y la tricuspide queda ABIERTA como estructura del cajon Doppler ================= */
      await toc('cine-med-vel');
      await toc('cine-est-tri');
      const Ftri = foto();
      ex.push(['(B1) CONTROL: Velocidad->Tricuspide SI muestra su tabla, con sus filas',
        Ftri.dop && hayTri(Ftri) > 0 && !Ftri.d2,
        'dop=' + Ftri.dop + ' tri=' + hayTri(Ftri) + ' d2=' + Ftri.d2]);

      /* == (A1) Distancia -> VCI: UNA fila y ninguna de la tricuspide ====================== */
      await toc('cine-med-dist');
      await toc('cine-est-vci');
      const Fvci = foto();
      ex.push(['(A1) Distancia->VCI: el cajon 2D con UNA fila y el Doppler ESCONDIDO',
        Fvci.d2 && Fvci.f2.length === 1 && Fvci.f2[0].indexOf('VCI') >= 0 &&
        !Fvci.dop && hayTri(Fvci) === 0,
        'd2=' + Fvci.d2 + ' f2=' + JSON.stringify(Fvci.f2) + ' dop=' + Fvci.dop +
        ' tri=' + hayTri(Fvci)]);
      ex.push(['(A1b) y la fila publica el valor que el gesto real midio',
        lim(rots('d2-cajon')[0] || '').indexOf('VCI') >= 0 &&
        String(g('d2-cajon').textContent || '').indexOf(String(Number(vVci).toFixed(1))) >= 0,
        'buscado=' + Number(vVci).toFixed(1)]);

      /* == (A2) (A3) (A4) las tres herramientas 2D que arrastraban la tabla =============== */
      await toc('cine-med-area');
      const Far = foto();
      ex.push(['(A2) con Area NINGUN cajon queda pegado debajo',
        !Far.d2 && !Far.dop && Far.f2.length === 0 && Far.fd.length === 0,
        'd2=' + Far.d2 + ' dop=' + Far.dop + ' f2=' + Far.f2.length + ' fd=' + Far.fd.length]);
      await toc('cine-med-aiv');
      const Fav = foto();
      ex.push(['(A3) con Volumen AI tampoco',
        !Fav.d2 && !Fav.dop, 'd2=' + Fav.d2 + ' dop=' + Fav.dop]);
      await toc('cine-med-simp');
      const Fsi = foto();
      ex.push(['(A4) con Simpson tampoco',
        !Fsi.d2 && !Fsi.dop, 'd2=' + Fsi.d2 + ' dop=' + Fsi.dop]);

      /* == (A5) Velocidad -> Pulmonar: ninguna fila VCI abajo ============================= */
      await toc('cine-med-vel');
      await toc('cine-est-pul');
      const Fpu = foto();
      ex.push(['(A5) Velocidad->Pulmonar: el Doppler a la vista y CERO filas VCI del cajon 2D',
        Fpu.dop && !Fpu.d2 && hayVci(Fpu) === 0 && Fpu.fd.length > 0,
        'dop=' + Fpu.dop + ' d2=' + Fpu.d2 + ' vci=' + hayVci(Fpu) + ' fd=' + Fpu.fd.length]);

      /* == (B2) CONTROL: Distancia -> Aorta muestra LO SUYO y nada de la VCI ============== */
      await toc('cine-med-dist');
      await toc('cine-est-ao');
      const Fao = foto();
      ex.push(['(B2) CONTROL: Distancia->Aorta muestra sus filas y ninguna VCI',
        Fao.d2 && Fao.f2.length >= 6 && hayVci(Fao) === 0 && !Fao.dop,
        'f2=' + Fao.f2.length + ' vci=' + hayVci(Fao) + ' dop=' + Fao.dop]);

      /* == (C1) ESCONDER NO ES LIMPIAR: al volver al boton el dato sigue ahi =============== */
      await toc('cine-est-vci');
      const Fv2 = foto();
      let vVci2 = null; try { vVci2 = _d2Valor('vci.vci'); } catch (e) {}
      ex.push(['(C1) al volver a Distancia->VCI el dato medido sigue ahi, intacto',
        vVci2 != null && Number(vVci2) === Number(vVci) && Fv2.d2 && Fv2.f2.length === 1,
        'antes=' + vVci + ' despues=' + vVci2 + ' filas=' + Fv2.f2.length]);
      let vAo2 = null; try { vAo2 = _d2Valor('ao.sinusal'); } catch (e) {}
      ex.push(['(C1b) y el de la OTRA estructura tampoco se perdio al esconderse su tabla',
        vAo2 != null && Number(vAo2) === Number(vAo), 'antes=' + vAo + ' despues=' + vAo2]);

      /* == (D1) DOS VISTAS: la regla sigue siendo -alguna vista-, que es lo declarado ====== */
      try { if (!_vistaB) { const cont = g('cine-vistas') || g('cine-ov');
        const VB = _vNueva('b-', 'B'); _vMontarPanel(cont, 'b-'); _vistaB = VB; _vCablear(VB);
        VB.datos = _vistaA.datos; _vActivarMedicion(VB); } } catch (e) {}
      await __t.l25Esp(520);
      ex.push(['DENOMINADOR: la vista B se monto', !!_vistaB, 'hayB=' + !!_vistaB]);
      if (_vistaB) {
        __t.l25Herr(P, 'dist');
        __t.l25Herr('b-', 'area');
        try { _vCon(_vistaA, () => _medEstado()); } catch (e) {}
        await __t.l25Esp(460);
        const Fdv = foto();
        ex.push(['(D1) con la A en Distancia y la B en Area el cajon 2D se ve: la regla es ALGUNA vista',
          Fdv.d2, 'd2=' + Fdv.d2 + ' herrA=' + (_vistaA ? _vistaA.medHerr : '?') +
          ' herrB=' + (_vistaB ? _vistaB.medHerr : '?')]);
        __t.l25Herr(P, 'area');
        try { _vCon(_vistaA, () => _medEstado()); } catch (e) {}
        await __t.l25Esp(460);
        const Fdv2 = foto();
        ex.push(['(D2) y con las DOS en Area ninguno de los dos cajones se ve',
          !Fdv2.d2 && !Fdv2.dop, 'd2=' + Fdv2.d2 + ' dop=' + Fdv2.dop]);
        try { if (typeof vistaCerrarUna === 'function') vistaCerrarUna(_vistaB); } catch (e) {}
        await __t.l25Esp(320);
      }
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
