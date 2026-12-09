#!/usr/bin/env python3
"""Lote 29 (segunda parte) - los casos de las TAREAS 3, 4 y 5. MISMO GUARDIAN."""
import io, sys

P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"
CASOS = []

# ══ TC-1162 — TAREA 3: la aortica ═══════════════════════════════════════════════════════════
CASOS.append(("TC-1162",
 "Lote 29 (TAREA 3): la aortica lleva UNA sola fila de THP y NINGUNA de TDE -- su destino se "
 "arma con la herramienta THP y no con Tiempo, el GESTO REAL de dos clics deja el valor en la "
 "fila, el circulo lo carga en ia_pht y esa fila NO se convierte con nada",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    try {
      /* (A1) QUE HERRAMIENTA MIDE CADA FILA -- el cambio que todo el lote viene a hacer */
      const H = (typeof _DOP_HERR !== 'undefined') ? _DOP_HERR : {};
      ex.push(['(A1) los TRES THP se miden con la herramienta THP y los TDE siguen en Tiempo',
        H['ao.pht'] === 'thp' && H['mit.pht'] === 'thp' && H['tri.thpVt'] === 'thp' &&
        H['mit.tde'] === 'tiempo' && H['tri.tde'] === 'tiempo' && H['mit.triv'] === 'tiempo',
        'ao=' + H['ao.pht'] + ' mit=' + H['mit.pht'] + ' tri=' + H['tri.thpVt'] +
        ' tdeM=' + H['mit.tde'] + ' tdeT=' + H['tri.tde'] + ' triv=' + H['mit.triv']]);
      /* (A2) la aortica NO se convierte: no tiene fila de TDE al lado */
      const cv2 = (typeof window._thpTdeDe === 'function') ? _thpTdeDe('ao.pht') : 'sin fn';
      ex.push(['(A2) la fila de la aortica NO entra en la conversion: no tiene TDE al lado',
        cv2 === null, 'thpTdeDe(ao.pht)=' + JSON.stringify(cv2)]);

      const d = await __t.l29Visor();
      ex.push(['DENOMINADOR: el visor abrio sobre un trazo espectral sintetico', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const P = d.pfx, cv = g(P + 'cine-med');
      if (!cv) { ex.push(['DENOMINADOR: el lienzo existe', false, 'no']); return { extra: ex }; }
      const ac = (x, y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x * (r.width / cv.width), clientY: r.top + y * (r.height / cv.height) }; };
      const clic = async (x, y) => { cv.dispatchEvent(new MouseEvent('click',
        Object.assign({ bubbles: true }, ac(x, y)))); await __t.l25Esp(200); };
      const pt = (v, t) => [100 + t / 3, 250 - v / 2];
      const filas = () => { const o = []; const c = g('dop-cajon');
        if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
          const td = tr.querySelector('td:first-child');
          o.push({ rot: lim(td ? td.textContent : ''), txt: lim(tr.textContent),
                   medir: tr.querySelectorAll('[data-dop-armar]').length,
                   borrar: tr.querySelectorAll('[data-dop-borrar]').length,
                   corr: tr.querySelectorAll('[data-dop-corr]').length,
                   circ: tr.querySelectorAll('[data-med-circ]').length }); });
        return o; };
      const filaDe = p => filas().filter(f => f.rot.indexOf(p) === 0)[0] || null;

      try { _vCon(_vistaA, () => medHerramienta('thp')); } catch (e) {}
      await __t.l25Esp(220);
      const m = await __t.l28AbrirDop(P, 'ao');
      ex.push(['DENOMINADOR: la aortica quedo abierta en el cajon Doppler', m === 'ao', 'modo=' + m]);
      const F0 = filas();
      ex.push(['DENOMINADOR: la tabla de la aortica tiene filas', F0.length > 4, 'n=' + F0.length]);
      /* (A3) UNA fila de THP y CERO de TDE */
      const nThp = F0.filter(f => f.rot.indexOf('THP IAo') === 0).length;
      const nTde = F0.filter(f => f.rot.indexOf('TDE') === 0).length;
      ex.push(['(A3) la aortica muestra UNA fila THP IAo y NINGUNA de TDE',
        nThp === 1 && nTde === 0, 'thp=' + nThp + ' tde=' + nTde]);

      /* (B) EL GESTO REAL: armar el destino con Medir y medir por pendiente */
      const arm = document.querySelector('[data-dop-armar="ao.pht"]');
      ex.push(['DENOMINADOR: la fila THP IAo ofrece Medir', !!arm, 'armar=' + !!arm]);
      if (arm) { arm.click(); await __t.l25Esp(300); }
      let hAct = null; try { hAct = _vCon(_vistaA, () => _medHerr); } catch (e) {}
      ex.push(['(B1) tocar Medir en esa fila deja elegida la herramienta THP, no Tiempo',
        hAct === 'thp', 'herr=' + hAct]);
      const p = pt(400, 0), q = pt(200, 150);
      await clic(p[0], p[1]); await clic(q[0], q[1]);
      await __t.l25Esp(320);
      let vAo = null; try { vAo = _dopEstado().ao.pht; } catch (e) {}
      ex.push(['(B2) los dos clics reales dejan el THP en el campo de la fila: 87,9 ms',
        vAo != null && Math.abs(Number(vAo) - 87.8679656) < 0.05, 'ao.pht=' + vAo]);
      const f1 = filaDe('THP IAo');
      ex.push(['(B3) y la fila lo publica con cero decimales, con su circulo, su Medir y su ✕',
        !!f1 && f1.txt.indexOf('88') > 0 && f1.circ === 1 && f1.medir === 1 &&
        f1.borrar === 1 && f1.rot.indexOf('calculada') < 0,
        f1 ? (f1.txt.slice(0, 60) + ' circ=' + f1.circ + ' medir=' + f1.medir + ' x=' + f1.borrar) : 'SIN FILA']);
      /* (B4) el circulo carga ia_pht, que es el campo del informe de esa fila */
      ex.push(['DENOMINADOR: ia_pht arranca vacio',
        String((g('ia_pht') || {}).value || '') === '', 'ia_pht=' + String((g('ia_pht') || {}).value || '')]);
      const bc = document.querySelector('[data-med-circ="ao.pht"]');
      ex.push(['DENOMINADOR: el circulo de la fila existe', !!bc, 'circ=' + !!bc]);
      if (bc) { bc.click(); await __t.l25Esp(420); }
      ex.push(['(B4) el CLIC REAL sobre el circulo deja los 88 ms en ia_pht',
        String((g('ia_pht') || {}).value || '') === '88',
        'ia_pht=' + String((g('ia_pht') || {}).value || '')]);
      /* (B5) y la severidad orientativa del visor sigue saliendo del MISMO dueno y sin moverse */
      let sev = null; try { sev = _dopSevPHT(88); } catch (e) {}
      ex.push(['(B5) CONTROL: con 88 ms la severidad orientativa sigue siendo Severa (<200 ms), sin cortes movidos',
        !!sev && sev.txt === 'Severa' &&
        (_dopSevPHT(501) || {}).txt === 'Leve' && (_dopSevPHT(300) || {}).txt === 'Moderada',
        '88=' + (sev ? sev.txt : null) + ' 501=' + ((_dopSevPHT(501) || {}).txt) +
        ' 300=' + ((_dopSevPHT(300) || {}).txt)]);
    } finally {
      window.toast = tOrig;
      try { cineDescartar(); } catch (e) {}
    }
    return { extra: ex };
  })();
"""))

# ══ TC-1163 — TAREA 3: la matriz de la mitral ═══════════════════════════════════════════════
CASOS.append(("TC-1163",
 "Lote 29 (TAREA 3): el THP y el TDE mitrales se completan entre si -- medir el THP publica el "
 "TDE calculado (THP/0,29), medir el TDE publica el THP calculado (0,29xTDE), escribir a mano "
 "cualquiera de las dos hace lo mismo, con las DOS cargadas ninguna se pisa y cada una queda "
 "como se cargo, y un derivado NO alimenta el AVM por THP ni escribe ningun campo del informe",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    const prOrig = window.prompt;
    try {
      const hay = (typeof window._thpTdeDe === 'function');
      ex.push(['DENOMINADOR: este arbol trae el dueno unico de la conversion', hay,
        hay ? 'si' : 'no existe _thpTdeDe']);
      if (!hay) return { extra: ex };
      const K = window.THP_TDE_K;
      ex.push(['DENOMINADOR: la constante de la conversion es 0,29 y tiene un solo dueno',
        K === 0.29, 'THP_TDE_K=' + K]);

      const d = await __t.l29Visor();
      ex.push(['DENOMINADOR: el visor abrio sobre un trazo espectral sintetico', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const P = d.pfx, cv = g(P + 'cine-med');
      if (!cv) { ex.push(['DENOMINADOR: el lienzo existe', false, 'no']); return { extra: ex }; }
      const ac = (x, y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x * (r.width / cv.width), clientY: r.top + y * (r.height / cv.height) }; };
      const clic = async (x, y) => { cv.dispatchEvent(new MouseEvent('click',
        Object.assign({ bubbles: true }, ac(x, y)))); await __t.l25Esp(200); };
      const pt = (v, t) => [100 + t / 3, 250 - v / 2];
      const herr = h => { try { _vCon(_vistaA, () => medHerramienta(h)); } catch (e) {} };
      const est = () => { try { return _dopEstado().mit; } catch (e) { return {}; } };
      const limpiar = () => { try { const E = _dopEstado();
        E.mit.pht = null; E.mit.tde = null; delete E.origen['mit.pht']; delete E.origen['mit.tde'];
        _vCon(_vistaA, () => { _medTiempos.length = 0; _medPuntos = []; });
        _dopRender(); } catch (e) {} };
      const filas = () => { const o = []; const c = g('dop-cajon');
        if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
          const td = tr.querySelector('td:first-child');
          o.push({ rot: lim(td ? td.textContent : ''), txt: lim(tr.textContent),
                   medir: tr.querySelectorAll('[data-dop-armar]').length,
                   borrar: tr.querySelectorAll('[data-dop-borrar]').length,
                   corr: tr.querySelectorAll('[data-dop-corr]').length,
                   circ: tr.querySelectorAll('[data-med-circ]').length,
                   cur: (tr.style.fontStyle === 'italic') }); });
        return o; };
      const filaDe = p => filas().filter(f => f.rot.indexOf(p) === 0)[0] || null;
      const cerca = (a, b, t) => (a != null && isFinite(a) && Math.abs(a - b) <= t);

      const m0 = await __t.l28AbrirDop(P, 'mit');
      ex.push(['DENOMINADOR: la mitral quedo abierta en el cajon Doppler', m0 === 'mit', 'modo=' + m0]);

      /* ══ (A) MEDIR EL THP CON LA HERRAMIENTA THP -> el TDE sale CALCULADO ═══════════════ */
      limpiar();
      herr('thp'); await __t.l25Esp(220);
      let arm = document.querySelector('[data-dop-armar="mit.pht"]');
      if (arm) { arm.click(); await __t.l25Esp(280); }
      let p = pt(400, 0), q = pt(200, 150);
      await clic(p[0], p[1]); await clic(q[0], q[1]);
      await __t.l25Esp(320);
      const E1 = est();
      const fT1 = filaDe('THP VM'), fD1 = filaDe('TDE');
      ex.push(['(A1) medir el THP deja 87,9 en su campo y el TDE VACIO en el estado',
        cerca(Number(E1.pht), 87.8679656, 0.05) && E1.tde == null,
        'pht=' + E1.pht + ' tde=' + E1.tde]);
      ex.push(['(A2) y la fila del TDE publica 303 ms CALCULADO (88 / 0,29), con su marca y sin Medir ni ✕',
        !!fD1 && fD1.rot.indexOf('calculada') > 0 && fD1.txt.indexOf('303') > 0 &&
        fD1.medir === 0 && fD1.borrar === 0 && fD1.circ === 1 && fD1.corr === 1 && fD1.cur === true,
        fD1 ? (fD1.rot + ' | ' + fD1.txt.slice(0, 50) + ' medir=' + fD1.medir + ' x=' + fD1.borrar +
               ' circ=' + fD1.circ + ' corr=' + fD1.corr + ' cursiva=' + fD1.cur) : 'SIN FILA']);
      ex.push(['(A3) CONTROL: la fila MEDIDA no lleva la marca y conserva su Medir y su ✕',
        !!fT1 && fT1.rot.indexOf('calculada') < 0 && fT1.medir === 1 && fT1.borrar === 1 &&
        fT1.cur === false,
        fT1 ? (fT1.rot + ' medir=' + fT1.medir + ' x=' + fT1.borrar + ' cursiva=' + fT1.cur) : 'SIN FILA']);
      /* (A4) un derivado NO alimenta el AVM por THP ni escribe el campo del informe */
      let avm = null; try { avm = _dopDerivados().avmPht; } catch (e) {}
      ex.push(['(A4) el AVM por THP sale del THP MEDIDO (220/87,87 = 2,50) y el TDE derivado no escribe nada',
        cerca(avm, 220 / 87.8679656, 0.01) &&
        String((g('tde') || {}).value || '') === '' && String((g('thp') || {}).value || '') === '',
        'avm=' + avm + ' tde=' + String((g('tde') || {}).value || '') +
        ' thp=' + String((g('thp') || {}).value || '')]);
      /* (A5) y el circulo del derivado SI lo carga, cuando se lo toca */
      const bcD = document.querySelector('[data-med-circ="mit.tde"]');
      ex.push(['DENOMINADOR: el circulo de la fila derivada existe', !!bcD, 'circ=' + !!bcD]);
      if (bcD) { bcD.click(); await __t.l25Esp(420); }
      ex.push(['(A5) tocar el circulo de la fila calculada SI carga los 303 ms en el campo tde',
        String((g('tde') || {}).value || '') === '303',
        'tde=' + String((g('tde') || {}).value || '')]);
      try { g('tde').value = ''; g('tde').dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}

      /* ══ (B) MEDIR EL TDE CON LA HERRAMIENTA TIEMPO -> el THP sale CALCULADO ════════════ */
      limpiar();
      herr('tiempo'); await __t.l25Esp(220);
      arm = document.querySelector('[data-dop-armar="mit.tde"]');
      ex.push(['DENOMINADOR: con las dos vacias la fila del TDE vuelve a ofrecer Medir', !!arm,
        'armar=' + !!arm]);
      if (arm) { arm.click(); await __t.l25Esp(280); }
      await clic(100, 120); await clic(200, 120);
      await __t.l25Esp(320);
      const E2 = est();
      const fT2 = filaDe('THP VM'), fD2 = filaDe('TDE');
      ex.push(['(B1) medir el TDE deja 300 ms en su campo y el THP VACIO en el estado',
        cerca(Number(E2.tde), 300, 0.05) && E2.pht == null, 'tde=' + E2.tde + ' pht=' + E2.pht]);
      ex.push(['(B2) y la fila del THP publica 87 ms CALCULADO (0,29 x 300), con su marca y sin Medir',
        !!fT2 && fT2.rot.indexOf('calculada') > 0 && fT2.txt.indexOf('87') > 0 &&
        fT2.medir === 0 && fT2.borrar === 0 && fT2.circ === 1,
        fT2 ? (fT2.rot + ' | ' + fT2.txt.slice(0, 50) + ' medir=' + fT2.medir) : 'SIN FILA']);
      ex.push(['(B3) CONTROL: ahora la MEDIDA es la del TDE, con su Medir y su ✕',
        !!fD2 && fD2.rot.indexOf('calculada') < 0 && fD2.medir === 1 && fD2.borrar === 1,
        fD2 ? (fD2.rot + ' medir=' + fD2.medir + ' x=' + fD2.borrar) : 'SIN FILA']);
      /* (B4) y el AVM por THP NO sale de un THP derivado */
      let avm2 = null; try { avm2 = _dopDerivados().avmPht; } catch (e) {}
      ex.push(['(B4) con el THP solo DERIVADO el AVM por THP no se calcula: un derivado no vota',
        avm2 == null, 'avm=' + avm2]);

      /* ══ (C) ESCRIBIR A MANO, LAS DOS DIRECCIONES ══════════════════════════════════════ */
      limpiar();
      window.prompt = () => '240';
      let tr = null; const trs = g('dop-cajon').querySelectorAll('table.med-tabla tbody tr');
      trs.forEach(x => { const td = x.querySelector('td:first-child');
        if (td && lim(td.textContent).indexOf('TDE') === 0) tr = x; });
      const bcorr = tr ? tr.querySelector('[data-dop-corr]') : null;
      ex.push(['DENOMINADOR: el numero de la fila del TDE es un boton', !!bcorr, 'corr=' + !!bcorr]);
      if (bcorr) { bcorr.click(); await __t.l25Esp(520); }
      const E3 = est(), fT3 = filaDe('THP VM');
      ex.push(['(C1) escribir el TDE a mano publica el THP calculado: 240 -> 70 ms',
        cerca(Number(E3.tde), 240, 1e-9) && E3.pht == null &&
        !!fT3 && fT3.rot.indexOf('calculada') > 0 && fT3.txt.indexOf('70') > 0,
        'tde=' + E3.tde + ' pht=' + E3.pht + ' filaTHP=' + (fT3 ? fT3.txt.slice(0, 40) : 'SIN')]);
      limpiar();
      window.prompt = () => '87';
      tr = null;
      g('dop-cajon').querySelectorAll('table.med-tabla tbody tr').forEach(x => {
        const td = x.querySelector('td:first-child');
        if (td && lim(td.textContent).indexOf('THP VM') === 0) tr = x; });
      const bcorr2 = tr ? tr.querySelector('[data-dop-corr]') : null;
      if (bcorr2) { bcorr2.click(); await __t.l25Esp(520); }
      const E4 = est(), fD4 = filaDe('TDE');
      ex.push(['(C2) y escribir el THP a mano publica el TDE calculado: 87 -> 300 ms',
        cerca(Number(E4.pht), 87, 1e-9) && E4.tde == null &&
        !!fD4 && fD4.rot.indexOf('calculada') > 0 && fD4.txt.indexOf('300') > 0,
        'pht=' + E4.pht + ' tde=' + E4.tde + ' filaTDE=' + (fD4 ? fD4.txt.slice(0, 40) : 'SIN')]);

      /* ══ (D) LAS DOS CARGADAS: NINGUNA SE PISA ═════════════════════════════════════════ */
      limpiar();
      try { const E = _dopEstado(); E.mit.pht = 95; E.mit.tde = 250; _dopRender(); } catch (e) {}
      await __t.l25Esp(260);
      const E5 = est(), fT5 = filaDe('THP VM'), fD5 = filaDe('TDE');
      ex.push(['(D1) con las DOS cargadas ninguna se pisa: cada una queda como se cargo',
        Number(E5.pht) === 95 && Number(E5.tde) === 250 &&
        !!fT5 && !!fD5 && fT5.rot.indexOf('calculada') < 0 && fD5.rot.indexOf('calculada') < 0 &&
        fT5.txt.indexOf('95') > 0 && fD5.txt.indexOf('250') > 0 &&
        fT5.medir === 1 && fD5.medir === 1,
        'pht=' + E5.pht + ' tde=' + E5.tde + ' marcaTHP=' + (fT5.rot.indexOf('calculada') > 0) +
        ' marcaTDE=' + (fD5.rot.indexOf('calculada') > 0)]);
      ex.push(['(D2) y 95 no es 0,29 x 250 ni 250 es 95/0,29: o sea que NO se convirtieron',
        Math.abs(95 - 0.29 * 250) > 15 && Math.abs(250 - 95 / 0.29) > 60,
        '0,29x250=' + (0.29 * 250) + ' 95/0,29=' + (95 / 0.29)]);

      /* (E1) CONTROL: con las dos VACIAS ninguna fila dice calculada */
      limpiar();
      await __t.l25Esp(200);
      const fT6 = filaDe('THP VM'), fD6 = filaDe('TDE');
      ex.push(['(E1) CONTROL: con las dos vacias ninguna dice calculada y las dos ofrecen Medir',
        !!fT6 && !!fD6 && fT6.rot.indexOf('calculada') < 0 && fD6.rot.indexOf('calculada') < 0 &&
        fT6.medir === 1 && fD6.medir === 1 && fT6.circ === 0 && fD6.circ === 0,
        'thp=' + fT6.rot + ' tde=' + fD6.rot + ' medir=' + fT6.medir + '/' + fD6.medir]);
    } finally {
      window.toast = tOrig; window.prompt = prOrig;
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
