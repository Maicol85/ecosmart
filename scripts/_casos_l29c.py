#!/usr/bin/env python3
"""Lote 29 (tercera parte) - la tricuspide, la forma de una fila derivada, los textos y los
consumidores. MISMO GUARDIAN."""
import io, sys

P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"
CASOS = []

# ══ TC-1164 — TAREA 3: la tricuspide ════════════════════════════════════════════════════════
CASOS.append(("TC-1164",
 "Lote 29 (TAREA 3): la tricuspide gana su fila de TDE, que antes no existia en el visor -- su "
 "par en el informe es dt_tde (TDE tricuspideo, ms, verificado por su rotulo), el GESTO REAL de "
 "la herramienta Tiempo la carga, el THP sale calculado, el circulo lo lleva al campo del "
 "informe, y ese campo NO esta en el Excel del Laboratorio",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    try {
      /* (A1) el par y su unidad, leida del rotulo del campo en el formulario */
      const par = (typeof _medAppCampo === 'function') ? _medAppCampo('tri.tde') : null;
      const lbl = (function () { const e = g('dt_tde');
        const fg = e ? e.closest('.fg') : null; const l = fg ? fg.querySelector('label') : null;
        return lim(l ? l.textContent : ''); })();
      ex.push(['(A1) el par de la fila es dt_tde y su rotulo en el formulario dice TDE tricuspideo en ms',
        par === 'dt_tde' && lbl.indexOf('TDE') >= 0 && lbl.indexOf('ms') > 0,
        'par=' + par + ' label=' + lbl]);
      /* (A2) y ese campo NO esta en el Excel, que es lo que su propio comentario declara */
      const enXls = (function () { try {
        return (typeof LAB_XLS_MAP !== 'undefined') ? (Object.keys(LAB_XLS_MAP).indexOf('dt_tde') >= 0) : 'sin mapa';
      } catch (e) { return 'sin mapa'; } })();
      const nXls = (function () { try {
        return (typeof LAB_XLS_MAP !== 'undefined') ? Object.keys(LAB_XLS_MAP).length : -1;
      } catch (e) { return -1; } })();
      ex.push(['(A2) dt_tde NO es columna del Excel del Laboratorio, y el mapa sigue en 381 claves',
        enXls === false && nXls === 381, 'enXls=' + enXls + ' claves=' + nXls]);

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
      const filas = () => { const o = []; const c = g('dop-cajon');
        if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
          const td = tr.querySelector('td:first-child');
          o.push({ rot: lim(td ? td.textContent : ''), txt: lim(tr.textContent),
                   medir: tr.querySelectorAll('[data-dop-armar]').length,
                   borrar: tr.querySelectorAll('[data-dop-borrar]').length,
                   circ: tr.querySelectorAll('[data-med-circ]').length }); });
        return o; };
      const filaDe = p => filas().filter(f => f.rot.indexOf(p) === 0)[0] || null;
      const limpiar = () => { try { const E = _dopEstado();
        E.tri.thpVt = null; E.tri.tde = null;
        delete E.origen['tri.thpVt']; delete E.origen['tri.tde'];
        _vCon(_vistaA, () => { _medTiempos.length = 0; _medPuntos = []; });
        _dopRender(); } catch (e) {} };
      const cerca = (a, b, t) => (a != null && isFinite(a) && Math.abs(a - b) <= t);

      const m0 = await __t.l28AbrirDop(P, 'tri');
      ex.push(['DENOMINADOR: la tricuspide quedo abierta en el cajon Doppler', m0 === 'tri', 'modo=' + m0]);
      limpiar(); await __t.l25Esp(220);
      /* (A3) LA FILA NUEVA EXISTE, con su formato de siempre */
      const f0 = filaDe('TDE');
      ex.push(['(A3) la tabla de la tricuspide tiene su fila TDE, con Medir y sin circulo mientras este vacia',
        !!f0 && f0.medir === 1 && f0.borrar === 0 && f0.circ === 0,
        f0 ? (f0.rot + ' medir=' + f0.medir + ' x=' + f0.borrar + ' circ=' + f0.circ) : 'SIN FILA']);
      /* (B) EL GESTO REAL: Tiempo, armar y dos clics -> 300 ms */
      herr('tiempo'); await __t.l25Esp(220);
      const arm = document.querySelector('[data-dop-armar="tri.tde"]');
      ex.push(['DENOMINADOR: la fila ofrece Medir y su destino se puede armar', !!arm, 'armar=' + !!arm]);
      if (arm) { arm.click(); await __t.l25Esp(280); }
      await clic(100, 120); await clic(200, 120);
      await __t.l25Esp(320);
      let E1 = {}; try { E1 = _dopEstado().tri; } catch (e) {}
      ex.push(['(B1) los dos clics reales dejan 300 ms en el TDE tricuspideo',
        cerca(Number(E1.tde), 300, 0.05), 'tde=' + E1.tde]);
      const fThp = filaDe('THP tricusp');
      ex.push(['(B2) y el THP tricuspideo sale CALCULADO: 87 ms, sin Medir y con su marca',
        !!fThp && fThp.rot.indexOf('calculada') > 0 && fThp.txt.indexOf('87') > 0 &&
        fThp.medir === 0 && fThp.circ === 1,
        fThp ? (fThp.rot + ' | ' + fThp.txt.slice(0, 50)) : 'SIN FILA']);
      /* (B3) el circulo de la fila MEDIDA carga dt_tde */
      ex.push(['DENOMINADOR: dt_tde arranca vacio',
        String((g('dt_tde') || {}).value || '') === '', 'dt_tde=' + String((g('dt_tde') || {}).value || '')]);
      const bc = document.querySelector('[data-med-circ="tri.tde"]');
      ex.push(['DENOMINADOR: el circulo de la fila del TDE existe', !!bc, 'circ=' + !!bc]);
      if (bc) { bc.click(); await __t.l25Esp(420); }
      ex.push(['(B3) el CLIC REAL sobre su circulo deja los 300 ms en dt_tde',
        String((g('dt_tde') || {}).value || '') === '300',
        'dt_tde=' + String((g('dt_tde') || {}).value || '')]);
      /* (B4) y el circulo del THP derivado carga et_thp, que es SU campo */
      const bc2 = document.querySelector('[data-med-circ="tri.thpVt"]');
      if (bc2) { bc2.click(); await __t.l25Esp(420); }
      ex.push(['(B4) y el circulo del THP calculado lo lleva a et_thp: 87 ms',
        String((g('et_thp') || {}).value || '') === '87',
        'et_thp=' + String((g('et_thp') || {}).value || '')]);
      /* (C1) CONTROL: medir el THP por pendiente deja el TDE calculado, al reves */
      limpiar();
      try { g('dt_tde').value = ''; g('dt_tde').dispatchEvent(new Event('input', { bubbles: true }));
            g('et_thp').value = ''; g('et_thp').dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
      herr('thp'); await __t.l25Esp(220);
      const arm2 = document.querySelector('[data-dop-armar="tri.thpVt"]');
      if (arm2) { arm2.click(); await __t.l25Esp(280); }
      const p = pt(400, 0), q = pt(200, 150);
      await clic(p[0], p[1]); await clic(q[0], q[1]);
      await __t.l25Esp(320);
      let E2 = {}; try { E2 = _dopEstado().tri; } catch (e) {}
      const fTde2 = filaDe('TDE');
      ex.push(['(C1) CONTROL: al reves tambien -- medir el THP por pendiente publica el TDE calculado',
        cerca(Number(E2.thpVt), 87.8679656, 0.05) && E2.tde == null &&
        !!fTde2 && fTde2.rot.indexOf('calculada') > 0 && fTde2.txt.indexOf('303') > 0,
        'thpVt=' + E2.thpVt + ' tde=' + E2.tde + ' fila=' + (fTde2 ? fTde2.txt.slice(0, 40) : 'SIN')]);
      /* (C2) CONTROL: el corte de 190 ms de la estenosis tricuspidea no se movio */
      ex.push(['(C2) CONTROL: el corte de la estenosis tricuspidea sigue en 190 ms',
        (typeof ET_THP_SIGNIF !== 'undefined') && ET_THP_SIGNIF === 190,
        'ET_THP_SIGNIF=' + (typeof ET_THP_SIGNIF !== 'undefined' ? ET_THP_SIGNIF : '?')]);
    } finally {
      window.toast = tOrig;
      try { cineDescartar(); } catch (e) {}
    }
    return { extra: ex };
  })();
"""))

# ══ TC-1165 — TAREA 3/4: la forma de una fila derivada y lo que viaja en la imagen ══════════
CASOS.append(("TC-1165",
 "Lote 29 (TAREAS 3 y 4): una fila derivada se distingue de una medida en las TRES superficies "
 "-- en pantalla por su marca, su cursiva y la frase de su celda; en la IMAGEN que se guarda en "
 "la biblioteca porque la marca va en el ROTULO, que es lo unico que ese renderizador dibuja; y "
 "el circulo sigue cargando al informe solo cuando se lo toca",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    try {
      const d = await __t.l29Visor();
      ex.push(['DENOMINADOR: el visor abrio', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const P = d.pfx;
      const m0 = await __t.l28AbrirDop(P, 'mit');
      ex.push(['DENOMINADOR: la mitral quedo abierta', m0 === 'mit', 'modo=' + m0]);
      /* se siembra SOLO el THP: el TDE queda derivado */
      try { const E = _dopEstado(); E.mit.pht = 88; E.mit.tde = null;
        E.origen['mit.pht'] = 'mano'; delete E.origen['mit.tde']; _dopRender(); } catch (e) {}
      await __t.l25Esp(280);
      const trDe = (p) => { let tr = null;
        const c = g('dop-cajon'); if (!c) return null;
        c.querySelectorAll('table.med-tabla tbody tr').forEach(x => {
          const td = x.querySelector('td:first-child');
          if (td && lim(td.textContent).indexOf(p) === 0) tr = x; });
        return tr; };
      const trT = trDe('TDE');
      ex.push(['DENOMINADOR: la fila del TDE esta en la tabla', !!trT, 'fila=' + !!trT]);
      if (!trT) return { extra: ex };
      const rot = lim((trT.querySelector('td:first-child') || {}).textContent || '');
      /* (A1) EN PANTALLA: la marca, la cursiva y la frase de la celda */
      const acc = lim(trT.textContent);
      ex.push(['(A1) en pantalla: el rotulo lleva la marca, la fila va en cursiva y la celda dice de que salio',
        rot.indexOf('calculada') > 0 && trT.style.fontStyle === 'italic' &&
        acc.indexOf('calculada del THP VM') > 0,
        'rot=' + rot + ' cursiva=' + trT.style.fontStyle + ' celda=' + acc.slice(0, 90)]);
      /* (A2) sin Medir y sin ✕, con circulo y con el numero tocable */
      ex.push(['(A2) y no ofrece Medir ni ✕, pero si el circulo y el numero para escribirlo a mano',
        trT.querySelectorAll('[data-dop-armar]').length === 0 &&
        trT.querySelectorAll('[data-dop-borrar]').length === 0 &&
        trT.querySelectorAll('[data-med-circ]').length === 1 &&
        trT.querySelectorAll('[data-dop-corr]').length === 1,
        'medir=' + trT.querySelectorAll('[data-dop-armar]').length +
        ' x=' + trT.querySelectorAll('[data-dop-borrar]').length +
        ' circ=' + trT.querySelectorAll('[data-med-circ]').length +
        ' corr=' + trT.querySelectorAll('[data-dop-corr]').length]);
      /* (B1) EN LA IMAGEN QUE SE GUARDA: la marca viaja en el rotulo */
      const sec = (function () { try { return _dopSeccionesGuardado(); } catch (e) { return []; } })();
      const smit = sec.filter(s => s.m === 'mit')[0] || null;
      const rots = smit ? smit.filas.map(f => lim(String(f[0]))) : [];
      ex.push(['(B1) la seccion que se guarda trae la fila derivada con su marca EN EL ROTULO',
        rots.filter(r => r.indexOf('TDE') === 0 && r.indexOf('calculada') > 0).length === 1,
        'rotulos=' + JSON.stringify(rots).slice(0, 200)]);
      /* (B2) y el renderizador de la imagen dibuja el rotulo, que es por donde entra la marca */
      const png = (function () { try { const c = _dopCanvas();
        return { w: c ? c.width : 0, h: c ? c.height : 0 }; } catch (e) { return { ERR: String(e).slice(0, 60) }; } })();
      ex.push(['(B2) la imagen de la tabla se genera sin error con la fila derivada adentro',
        png.w > 0 && png.h > 0, JSON.stringify(png)]);
      /* (B3) y el DATO adjunto -meta- publica la fila con su valor */
      const meta = (function () { try { return _dopMetaGuardado(); } catch (e) { return null; } })();
      const vals = (function () { try {
        const s = (meta.secciones || []).filter(x => x.valvula === 'mit')[0];
        return s ? s.valores : {}; } catch (e) { return {}; } })();
      ex.push(['(B3) y el dato adjunto publica el TDE con su valor en ms',
        String(vals['TDE'] || '').indexOf('303') === 0, 'TDE=' + vals['TDE']]);
      /* (C1) EL CIRCULO: nada va al informe solo */
      ex.push(['(C1) con la fila derivada a la vista el campo del informe sigue VACIO: nada va solo',
        String((g('tde') || {}).value || '') === '', 'tde=' + String((g('tde') || {}).value || '')]);
      const bc = trDe('TDE') ? trDe('TDE').querySelector('[data-med-circ]') : null;
      if (bc) { bc.click(); await __t.l25Esp(420); }
      ex.push(['(C2) y solo al tocarlo carga los 303 ms',
        String((g('tde') || {}).value || '') === '303', 'tde=' + String((g('tde') || {}).value || '')]);
      try { g('tde').value = ''; g('tde').dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
      /* (D1) CONTROL: con su propio valor la fila vuelve a ser una fila comun */
      try { const E = _dopEstado(); E.mit.tde = 250; _dopRender(); } catch (e) {}
      await __t.l25Esp(280);
      const trT2 = trDe('TDE');
      const rot2 = lim((trT2.querySelector('td:first-child') || {}).textContent || '');
      ex.push(['(D1) CONTROL: con su propio valor la fila pierde la marca y recupera Medir y la ✕',
        rot2.indexOf('calculada') < 0 && trT2.style.fontStyle !== 'italic' &&
        trT2.querySelectorAll('[data-dop-armar]').length === 1 &&
        trT2.querySelectorAll('[data-dop-borrar]').length === 1,
        'rot=' + rot2 + ' cursiva=' + trT2.style.fontStyle +
        ' medir=' + trT2.querySelectorAll('[data-dop-armar]').length]);
    } finally {
      window.toast = tOrig;
      try { cineDescartar(); } catch (e) {}
    }
    return { extra: ex };
  })();
"""))

# ══ TC-1166 — TAREA 4: los textos ═══════════════════════════════════════════════════════════
CASOS.append(("TC-1166",
 "Lote 29 (TAREA 4): las dos frases y la de la conversion salen por el canal que llega a las "
 "tres superficies -- estan en los descargos de la mitral y de la tricuspide, la aortica lleva "
 "solo la del THP porque no tiene TDE, cada una se dispara por la fila que la justifica, el "
 "panel del visor dice la frase del pedido, y ninguna de las tres nombra una guia ni recomienda "
 "conducta",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    try {
      const D = (typeof _DOP_DISC !== 'undefined') ? _DOP_DISC : {};
      const txts = m => (D[m] || []).map(x => String(x.txt));
      const hay = (arr, s) => arr.filter(t => t.indexOf(s) >= 0).length;
      const TM = txts('mit'), TT = txts('tri'), TA = txts('ao');
      /* (A1) las dos frases del pedido, palabra por palabra */
      ex.push(['(A1) la frase del THP esta, con las palabras del pedido',
        hay(TM, 'se marcan el pico y un punto de la pendiente') === 1 &&
        hay(TM, 'cae a Vmax/') === 1 && hay(TT, 'se marcan el pico y un punto de la pendiente') === 1 &&
        hay(TA, 'se marcan el pico y un punto de la pendiente') === 1,
        'mit=' + hay(TM, 'se marcan el pico y un punto de la pendiente') +
        ' tri=' + hay(TT, 'se marcan el pico y un punto de la pendiente') +
        ' ao=' + hay(TA, 'se marcan el pico y un punto de la pendiente')]);
      ex.push(['(A2) la frase del TDE esta en la mitral y en la tricuspide',
        hay(TM, 'del pico hasta donde la pendiente llega a la línea de base') === 1 &&
        hay(TT, 'del pico hasta donde la pendiente llega a la línea de base') === 1,
        'mit=' + hay(TM, 'del pico hasta donde la pendiente llega a la línea de base') +
        ' tri=' + hay(TT, 'del pico hasta donde la pendiente llega a la línea de base')]);
      ex.push(['(A3) y la de la conversion, que nombra la constante y dice que no va al informe solo',
        hay(TM, '0,29') === 1 && hay(TM, 'círculo') === 1 && hay(TT, '0,29') === 1,
        'mit029=' + hay(TM, '0,29') + ' triC=' + hay(TT, '0,29')]);
      /* (B1) CONTROL: la aortica NO lleva la del TDE ni la de la conversion -- no tiene TDE */
      ex.push(['(B1) CONTROL: la aortica NO lleva la frase del TDE ni la de la conversion',
        hay(TA, 'llega a la línea de base') === 0 && hay(TA, '0,29') === 0,
        'tde=' + hay(TA, 'llega a la línea de base') + ' conv=' + hay(TA, '0,29')]);
      /* (B2) NINGUNA nombra guia, sociedad, clase, nivel ni conducta */
      const nuevas = TM.concat(TT).concat(TA).filter(t =>
        t.indexOf('pendiente') >= 0 || t.indexOf('línea de base') >= 0 || t.indexOf('0,29') >= 0);
      const malas = ['ASE', 'EACVI', 'ESC', 'AHA', 'ACC', 'BSE', 'Clase ', 'Nivel ',
                     'se recomienda', 'indicada', 'considerar', 'Tabla', 'guía'];
      const sucias = nuevas.filter(t => malas.filter(w => t.indexOf(w) >= 0).length > 0);
      ex.push(['(B2) las tres frases nuevas no nombran guia, sociedad, clase, nivel ni conducta',
        nuevas.length === 8 && sucias.length === 0,
        'nuevas=' + nuevas.length + ' sucias=' + JSON.stringify(sucias).slice(0, 140)]);

      const d = await __t.l29Visor();
      ex.push(['DENOMINADOR: el visor abrio', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const P = d.pfx;
      /* (C1) el panel del visor dice la frase del pedido con la herramienta THP elegida */
      try { _vCon(_vistaA, () => medHerramienta('thp')); } catch (e) {}
      await __t.l25Esp(320);
      const pan = lim((g(P + 'cine-med-barra') || {}).textContent || '');
      ex.push(['(C1) el panel de la herramienta THP dice la frase del pedido y las DOS escalas',
        pan.indexOf('pico y un punto de la pendiente') > 0 &&
        pan.indexOf('Vmax/') > 0 && pan.indexOf('velocidad') > 0 && pan.indexOf('tiempo') > 0,
        'panel=' + pan.slice(0, 220)]);
      /* (C2) CONTROL: con la herramienta Tiempo el panel NO dice eso */
      try { _vCon(_vistaA, () => medHerramienta('tiempo')); } catch (e) {}
      await __t.l25Esp(320);
      const pan2 = lim((g(P + 'cine-med-barra') || {}).textContent || '');
      ex.push(['(C2) CONTROL: con la herramienta Tiempo el panel sigue hablando del intervalo y no de la pendiente',
        pan2.indexOf('pico y un punto de la pendiente') < 0 && pan2.indexOf('tiempo') > 0,
        'panel=' + pan2.slice(0, 160)]);
      /* (D1) el descargo se dispara por la fila: con la mitral SIN THP ni TDE no sale */
      const m0 = await __t.l28AbrirDop(P, 'mit');
      try { const E = _dopEstado(); E.mit.pht = null; E.mit.tde = null;
        E.mit.vmaxIm = 4; E.origen['mit.vmaxIm'] = 'mano'; _dopRender(); } catch (e) {}
      await __t.l25Esp(260);
      const sin = (function () { try { return _dopDiscDe(_dopSeccionesGuardado()); } catch (e) { return []; } })();
      ex.push(['(D1) con la mitral sin THP ni TDE la imagen NO lleva esas frases',
        m0 === 'mit' && sin.filter(t => t.indexOf('pendiente') >= 0).length === 0,
        'n=' + sin.filter(t => t.indexOf('pendiente') >= 0).length + ' total=' + sin.length]);
      try { const E = _dopEstado(); E.mit.pht = 88; E.origen['mit.pht'] = 'mano'; _dopRender(); } catch (e) {}
      await __t.l25Esp(260);
      const con = (function () { try { return _dopDiscDe(_dopSeccionesGuardado()); } catch (e) { return []; } })();
      ex.push(['(D2) y con el THP cargado SI, con la del THP y la de la conversion',
        con.filter(t => t.indexOf('pico y un punto de la pendiente') >= 0).length === 1 &&
        con.filter(t => t.indexOf('0,29') >= 0).length === 1,
        'thp=' + con.filter(t => t.indexOf('pico y un punto de la pendiente') >= 0).length +
        ' conv=' + con.filter(t => t.indexOf('0,29') >= 0).length]);
    } finally {
      window.toast = tOrig;
      try { cineDescartar(); } catch (e) {}
    }
    return { extra: ex };
  })();
"""))

# ══ TC-1167 — TAREA 5: los consumidores ═════════════════════════════════════════════════════
CASOS.append(("TC-1167",
 "Lote 29 (TAREA 5): con el MISMO valor de THP todo lo que lo consume da LO MISMO y ningun "
 "corte clinico se movio -- AVM por THP (220/THP), el voto de la estenosis mitral, la severidad "
 "de IAo del visor y del informe (>500 / 200-500 / <200 ms), el corte de 190 ms de la estenosis "
 "tricuspidea, la banda de la obstruccion protesica, el PDF y el Excel",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    const set = (id, v) => { const e = g(id); if (!e) return false;
      e.value = String(v); e.dispatchEvent(new Event('input', { bubbles: true }));
      e.dispatchEvent(new Event('change', { bubbles: true })); return true; };
    try {
      try { limpiarCampos(true); } catch (e) {}
      await __t.l25Esp(260);
      const cerca = (a, b, t) => (a != null && isFinite(a) && Math.abs(a - b) <= t);
      /* (A1) la formula del AVM por THP: un solo dueno y 220/THP */
      ex.push(['(A1) el AVM por THP sigue siendo 220/THP, con un solo dueno',
        cerca(_avmPorPHT(88), 2.5, 1e-9) && cerca(_avmPorPHT(220), 1, 1e-9) &&
        _avmPorPHT(0) === null && _avmPorPHT(-5) === null,
        '88=' + _avmPorPHT(88) + ' 220=' + _avmPorPHT(220) + ' 0=' + _avmPorPHT(0)]);
      /* (A2) la severidad de IAo del VISOR: los tres tramos y la segunda capa */
      const s1 = _dopSevPHT(501), s2 = _dopSevPHT(500), s3 = _dopSevPHT(300),
            s4 = _dopSevPHT(200), s5 = _dopSevPHT(199), s6 = _dopSevPHT(8);
      ex.push(['(A2) la severidad de IAo del visor: >500 Leve, 200-500 Moderada, <200 Severa, y fuera de banda NADA',
        s1.txt === 'Leve' && s2.txt === 'Moderada' && s3.txt === 'Moderada' &&
        s4.txt === 'Moderada' && s5.txt === 'Severa' && s6 === null,
        '501=' + s1.txt + ' 500=' + s2.txt + ' 300=' + s3.txt + ' 200=' + s4.txt +
        ' 199=' + s5.txt + ' 8=' + s6]);
      /* (A3) la severidad de IAo del INFORME, por su propio dueno */
      const tres = {};
      ['501', '300', '150'].forEach(v => { set('ia_pht', v);
        tres[v] = lim((g('ia-pht-interp') || {}).textContent || ''); });
      ex.push(['(A3) y la del informe da los MISMOS tres tramos, con los mismos cortes escritos',
        tres['501'].indexOf('Leve') >= 0 && tres['501'].indexOf('500') > 0 &&
        tres['300'].indexOf('Moderada') >= 0 && tres['300'].indexOf('200') > 0 &&
        tres['150'].indexOf('Severa') >= 0 && tres['150'].indexOf('200') > 0,
        JSON.stringify(tres)]);
      set('ia_pht', '');
      /* (A4) el voto de la estenosis mitral: el AVM por THP del informe */
      set('thp', '88');
      await __t.l25Esp(300);
      const emTxt = lim((g('em-avm-thp') || g('avm-thp') || { textContent: '' }).textContent || '');
      let avmInf = null;
      try { avmInf = _avmPorPHT(Number(g('thp').value)); } catch (e) {}
      ex.push(['(A4) con thp = 88 en el informe el AVM por THP da 2,50 por el MISMO dueno',
        cerca(avmInf, 2.5, 1e-9) && String(g('thp').value) === '88',
        'avm=' + avmInf + ' thp=' + g('thp').value + ' pantalla=' + emTxt.slice(0, 40)]);
      /* (A5) la banda de plausibilidad del THP mitral no se movio */
      const b = (typeof EM_BANDA_PLAUS !== 'undefined') ? EM_BANDA_PLAUS.thp : null;
      ex.push(['(A5) la banda de plausibilidad del THP mitral sigue en 20-600 ms',
        !!b && Number(b[0]) === 20 && Number(b[1]) === 600, 'banda=' + JSON.stringify(b)]);
      set('thp', '');
      /* (A6) el corte de 190 ms de la estenosis tricuspidea y su banda */
      const bt = (typeof ET_CRIT !== 'undefined') ? ET_CRIT.thp : null;
      ex.push(['(A6) el corte de la estenosis tricuspidea sigue en 190 ms, con su operador y su banda 50-400',
        (typeof ET_THP_SIGNIF !== 'undefined') && ET_THP_SIGNIF === 190 &&
        !!bt && bt.op === '>=' && Number(bt.banda[0]) === 50 && Number(bt.banda[1]) === 400,
        'signif=' + (typeof ET_THP_SIGNIF !== 'undefined' ? ET_THP_SIGNIF : '?') +
        ' op=' + (bt ? bt.op : '?') + ' banda=' + (bt ? JSON.stringify(bt.banda) : '?')]);
      /* (A7) la banda de la obstruccion protesica y el orden de sus criterios */
      const vo = (typeof VT_PROT_ORDEN !== 'undefined') ? VT_PROT_ORDEN.slice(0) : null;
      ex.push(['(A7) el THP sigue entre los criterios de obstruccion protesica, en su lugar',
        !!vo && vo.indexOf('thp') === 2 && vo.length === 5,
        'orden=' + JSON.stringify(vo)]);
      /* (A8) el PDF: el THP sigue siendo un campo que el papel imprime */
      const enPdf = (function () { try {
        set('thp', '150');
        const s = (typeof vPdf === 'function') ? String(vPdf('thp', ' ms')) : 'sin vPdf';
        set('thp', '');
        return s; } catch (e) { return 'ERR ' + String(e).slice(0, 50); } })();
      ex.push(['(A8) el PDF sigue imprimiendo el THP por su dueno, con su unidad',
        enPdf.indexOf('150') >= 0 && enPdf.indexOf('ms') > 0, 'vPdf=' + enPdf]);
      /* (A9) el Excel: las columnas del THP tricuspideo siguen ahi y el mapa no cambio */
      const nXls = (function () { try {
        return (typeof LAB_XLS_MAP !== 'undefined') ? Object.keys(LAB_XLS_MAP).length : -1;
      } catch (e) { return -1; } })();
      const xlsThp = (function () { try {
        const k = Object.keys(LAB_XLS_MAP);
        return { thp: k.indexOf('thp') >= 0, et: k.indexOf('et_thp') >= 0,
                 tde: k.indexOf('tde') >= 0, dtde: k.indexOf('dt_tde') >= 0 };
      } catch (e) { return { ERR: 1 }; } })();
      ex.push(['(A9) el Excel sigue en 381 claves, con thp, et_thp y tde, y sin dt_tde',
        nXls === 381 && xlsThp.thp === true && xlsThp.et === true && xlsThp.tde === true &&
        xlsThp.dtde === false,
        'claves=' + nXls + ' ' + JSON.stringify(xlsThp)]);
      /* (B1) CONTROL: la constante de la conversion NO es la del factor exacto, y son dos duenos */
      ex.push(['(B1) CONTROL: la constante de la conversion (0,29) y el factor de la pendiente (0,2929) son DOS, cada uno con su dueno',
        window.THP_TDE_K === 0.29 &&
        Math.abs(window.THP_FACTOR - 0.2928932188134524) < 1e-12 &&
        window.THP_TDE_K !== window.THP_FACTOR,
        'K=' + window.THP_TDE_K + ' FACTOR=' + window.THP_FACTOR]);
    } finally {
      window.toast = tOrig;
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
