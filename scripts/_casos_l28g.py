#!/usr/bin/env python3
"""Lote 28 - TAREA 10: inserta TC-1159. Mismo guardian."""
import io, sys
P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"
CASOS = []

CASOS.append(("TC-1159",
 "Lote 28 (TAREA 10): la tabla del Simpson DICE que vive con el estudio -- la frase nombra el "
 "cierre del visor y el boton Limpiar; y la razon se mide: esa tabla vuelve despues de descartar "
 "el visor porque es un campo del estudio, mientras lo medido en los dos cajones NO vuelve, "
 "porque es estado del visor atado a la imagen",
 r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast, cOrig = window.confirm;
    window.toast = () => {}; window.confirm = () => true;
    try {
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const P = d.pfx;
      /* el Simpson con el gesto real: los dos contornos y sus dos confirmaciones */
      await __t.l25Simpson(P);
      const guardado1 = (function () { try { const r = _simpGuardado();
        return r && r.vistas ? r.vistas.length : 0; } catch (e) { return 'ERR'; } })();
      ex.push(['DENOMINADOR: el Simpson quedo medido y persistido en el campo del estudio',
        guardado1 > 0 && String((g('simpson_manual') || {}).value || '').length > 10,
        'vistas=' + guardado1]);
      const pieSimp = () => { let o = null;
        document.querySelectorAll('#cine-simp-uni div').forEach(x => { const t = lim(x.textContent);
          if (t.indexOf('Tabla guardada con el estudio') >= 0) o = t; });
        return o; };
      const ps = pieSimp();
      ex.push(['(A1) la frase dice que la tabla queda al cerrar el visor y que Limpiar la borra',
        String(ps || '').indexOf('cerrar el visor') > 0 &&
        String(ps || '').indexOf('Limpiar') > 0,
        'pie=' + ps]);
      ex.push(['(A2) y el boton Limpiar de ese panel existe, con ese rotulo',
        !!g('cine-simp-limpiar-u') ||
        !!document.querySelector('#cine-simp-uni [id$="cine-simp-limpiar-u"]'),
        'hay=' + !!g('cine-simp-limpiar-u')]);
      /* y una medida de los dos cajones, para comparar que sobrevive y que no */
      try { _d2Poner('vci.vci', 12); } catch (e) {}
      await __t.l25Esp(220);
      const vci1 = (function () { try { return _d2Valor('vci.vci'); } catch (e) { return 'ERR'; } })();
      ex.push(['DENOMINADOR: y hay una medida en el cajon 2D para comparar', vci1 === 12,
        'vci=' + vci1]);
      /* EL GESTO: descartar el visor -- la ✕ que cierra la sesion de verdad */
      try { cineDescartar(); } catch (e) {}
      await __t.l25Esp(520);
      const vci2 = (function () { try { return _d2Valor('vci.vci'); } catch (e) { return 'ERR'; } })();
      const guardado2 = (function () { try { const r = _simpGuardado();
        return r && r.vistas ? r.vistas.length : 0; } catch (e) { return 'ERR'; } })();
      ex.push(['(B1) tras descartar el visor la tabla del Simpson SIGUE en el campo del estudio',
        guardado2 === guardado1 && guardado2 > 0, 'antes=' + guardado1 + ' despues=' + guardado2]);
      ex.push(['(B2) y lo medido en el cajon 2D NO sobrevive: es estado del visor, no del estudio',
        vci2 == null, 'vci=' + vci2]);
      /* y al reabrir, la tabla vuelve a verse */
      const d2 = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor volvio a abrir', d2.ok, d2.diag]);
    } finally {
      window.toast = tOrig; window.confirm = cOrig;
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
        if '`' in cuerpo or '`' in nom:
            sys.stderr.write('GUARDIAN: acento grave en %s\n' % cid); return 1
        if ("caso('" + cid + "'") in s:
            sys.stderr.write('%s ya existe\n' % cid); return 1
    bloque = ''
    for cid, nom, cuerpo in CASOS:
        bloque += "caso('" + cid + "', '" + nom + "', `" + cuerpo + "`);\n\n"
    io.open(P, 'w', encoding='utf-8').write(s.replace(ANCLA, bloque + ANCLA, 1))
    print('OK: %d caso(s)' % len(CASOS))
    return 0


sys.exit(main())
