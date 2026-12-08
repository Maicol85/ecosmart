#!/usr/bin/env python3
"""Lote 28 - inserta TC-1153 a TC-1158 (TAREAS 4, 5, 6, 7, 9+12 y 11). Mismo guardian."""
import io, sys
P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"
CASOS = []

CABEZA = r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast, pOrig = window.prompt, cOrig = window.confirm;
    window.toast = () => {};
    try {
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const P = d.pfx;
      const toc = async (id) => { const b = g(P + id); if (b) b.click();
        await __t.l25Esp(300); return !!b; };
      const barra = () => g(P + 'cine-med-barra');
      const filaDe = (nom) => { const b = barra(); if (!b) return null; let o = null;
        b.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
          if (String(tr.textContent || '').indexOf(nom) >= 0) o = tr; });
        return o; };
      const leerFila = (nom) => { const tr = filaDe(nom); if (!tr) return null;
        return { txt: lim(tr.textContent),
          circ: tr.querySelectorAll('[data-med-circ]').length,
          corr: tr.querySelectorAll('[data-areas-corr]').length,
          borrar: tr.querySelectorAll('[data-areas-borrar]').length,
          medir: Array.prototype.filter.call(tr.querySelectorAll('button'),
            x => /Medir/.test(x.textContent || '')).length }; };
      const pie = () => { const b = barra(); if (!b) return null; let o = null;
        b.querySelectorAll('div').forEach(x => { const t = lim(x.textContent);
          if (t.indexOf('Medir no escribe nada') >= 0) o = t; });
        return o; };
"""

PIE = r"""
    } finally {
      window.toast = tOrig; window.prompt = pOrig; window.confirm = cOrig;
      try { cineDescartar(); } catch (e) {}
    }
    return { extra: ex };
  })();
"""

# ══ TC-1153 - TAREA 4 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1153",
 "Lote 28 (TAREA 4): las filas de Area siguen el formato de todas -- la fila aparece al TOCAR su "
 "boton sin esperar a medir y SIN circulo mientras este vacia, tocar el guion abre la escritura a "
 "mano con el cartel propio y la banda de la app, tras medir aparecen el circulo y la ✕, y la ✕ "
 "pregunta antes de borrar el contorno",
 CABEZA + r"""
      await toc('cine-med-area');
      ex.push(['DENOMINADOR: sin estructura elegida no hay ninguna fila (la tabla vacia del lote 25 no volvio)',
        !filaDe('Área de AI') && !filaDe('Área de AD'), 'ai=' + !!filaDe('Área de AI')]);
      /* (A) la fila aparece al tocar el boton */
      await toc('cine-est-area-ai');
      const f1 = leerFila('Área de AI');
      ex.push(['(A1) la fila de Area de AI aparece al tocar su boton, con el guion',
        !!f1 && f1.txt.indexOf('Área de AI') === 0 && f1.txt.indexOf('—') > 0,
        f1 ? f1.txt : 'SIN FILA']);
      ex.push(['(A2) y SIN circulo mientras este vacia: un verde al lado de un guion borraria el campo',
        !!f1 && f1.circ === 0, f1 ? ('circ=' + f1.circ) : 'SIN FILA']);
      ex.push(['(A3) sin Medir y sin ✕, y el guion SI se puede tocar para escribir a mano',
        !!f1 && f1.medir === 0 && f1.borrar === 0 && f1.corr === 1,
        f1 ? ('medir=' + f1.medir + ' x=' + f1.borrar + ' corr=' + f1.corr) : 'SIN FILA']);
      ex.push(['(A4) CONTROL: la de AD no aparece sola, solo la elegida',
        !filaDe('Área de AD'), 'ad=' + !!filaDe('Área de AD')]);
      /* (B) EL GESTO REAL de escribir a mano: se toca el guion */
      let pedido = null;
      window.prompt = (m, ini) => { pedido = String(m || '') + ' | ini=' + String(ini); return '18,40'; };
      const bc = filaDe('Área de AI').querySelector('[data-areas-corr]');
      ex.push(['DENOMINADOR: el guion es un boton', !!bc, 'hay=' + !!bc]);
      if (bc) { bc.click(); await __t.l25Esp(520); }
      const f2 = leerFila('Área de AI');
      ex.push(['(B1) el cuadro que se abre nombra la fila y publica la banda de la app (3-60 cm2)',
        String(pedido || '').indexOf('Área de AI') > 0 &&
        String(pedido || '').indexOf('3') > 0 && String(pedido || '').indexOf('60') > 0,
        'pedido=' + pedido]);
      ex.push(['(B2) el valor queda en la fila -- con la coma aceptada -- y aparecen el circulo y la ✕',
        !!f2 && f2.txt.indexOf('18.40') > 0 && f2.circ === 1 && f2.borrar === 1,
        f2 ? (f2.txt + ' circ=' + f2.circ + ' x=' + f2.borrar) : 'SIN FILA']);
      ex.push(['(B3) y NO escribio el campo del informe: el unico camino sigue siendo el circulo',
        String((g('ai_area') || {}).value || '') === '',
        'ai_area=' + String((g('ai_area') || {}).value || '')]);
      /* (C) fuera de banda: no se guarda y lo dice */
      let avisado = null;
      window.toast = m => { avisado = String(m || ''); };
      window.prompt = () => '999';
      const bc2 = filaDe('Área de AI').querySelector('[data-areas-corr]');
      if (bc2) { bc2.click(); await __t.l25Esp(520); }
      const f3 = leerFila('Área de AI');
      ex.push(['(C1) CONTROL: un valor fuera de banda NO se guarda y la pantalla dice por que',
        !!f3 && f3.txt.indexOf('18.40') > 0 && String(avisado || '').indexOf('999') >= 0 &&
        String(avisado || '').indexOf('60') > 0,
        'fila=' + (f3 ? f3.txt : 'SIN') + ' aviso=' + avisado]);
      window.toast = () => {};
      /* (D) la ✕ PREGUNTA y borra */
      let preguntado = null;
      window.confirm = m => { preguntado = String(m || ''); return false; };
      const bx = filaDe('Área de AI').querySelector('[data-areas-borrar]');
      ex.push(['DENOMINADOR: la fila tiene su ✕', !!bx, 'hay=' + !!bx]);
      if (bx) { bx.click(); await __t.l25Esp(520); }
      const f4 = leerFila('Área de AI');
      ex.push(['(D1) la ✕ PREGUNTA nombrando la estructura y su valor, y con NO no borra nada',
        String(preguntado || '').indexOf('Área de AI') > 0 &&
        String(preguntado || '').indexOf('18.40') > 0 && !!f4 && f4.txt.indexOf('18.40') > 0,
        'pregunta=' + preguntado + ' fila=' + (f4 ? f4.txt : 'SIN')]);
      window.confirm = () => true;
      const bx2 = filaDe('Área de AI').querySelector('[data-areas-borrar]');
      if (bx2) { bx2.click(); await __t.l25Esp(560); }
      const f5 = leerFila('Área de AI');
      ex.push(['(D2) con SI borra el valor y la fila vuelve al guion, sin circulo',
        !!f5 && f5.txt.indexOf('—') > 0 && f5.circ === 0 && f5.borrar === 0,
        f5 ? (f5.txt + ' circ=' + f5.circ) : 'SIN FILA']);
""" + PIE))

# ══ TC-1154 - TAREA 5 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1154",
 "Lote 28 (TAREA 5): un boton con una sola medida posible queda ARMADO al tocarlo -- Distancia "
 "VCI y Distancia AI (DAP) arman su unica fila sin tocar Medir y el aviso -Midiendo para- lo "
 "dice, los grupos de varias filas NO se arman solos, la herramienta Area tambien avisa, y la "
 "lista sale del dueno de las filas y no de una lista escrita a mano",
 CABEZA + r"""
      await toc('cine-med-dist');
      const dest = async (m) => { for (let i = 0; i < 3; i++) {
          let a = null; try { a = _d2Estado().modo; } catch (e) {}
          if (a === m) break; await toc('cine-est-' + m); }
        let x = null; try { x = _d2Estado().destino; } catch (e) {}
        return x; };
      const dVci = await dest('vci');
      const avisoD2 = () => { const c = g('d2-cajon'); if (!c) return null; let o = null;
        c.querySelectorAll('div').forEach(x => { const t = lim(x.textContent);
          if (t.indexOf('Midiendo para') === 0) o = t; }); return o; };
      const av1 = avisoD2();
      const dAi = await dest('ai');
      const dAo = await dest('ao');
      const dVi = await dest('vi');
      ex.push(['(A1) Distancia->VCI queda armada en su unica fila sin tocar Medir',
        dVci === 'vci.vci', 'destino=' + dVci]);
      ex.push(['(A2) y el aviso -Midiendo para- lo dice', String(av1 || '').indexOf('VCI') > 0,
        'aviso=' + av1]);
      ex.push(['(A3) Distancia->AI (DAP) tambien, que es la otra de una sola fila',
        dAi === 'ai.dap', 'destino=' + dAi]);
      ex.push(['(B1) CONTROL: Aorta y VI NO se arman solas -- tienen varias filas y piden Medir',
        dAo === null && dVi === null, 'ao=' + dAo + ' vi=' + dVi]);
      ex.push(['(B2) y la lista sale del dueno de las filas, no de una lista a mano',
        typeof window._d2UnicaFilaDe === 'function' &&
        _d2UnicaFilaDe('vci') === 'vci.vci' && _d2UnicaFilaDe('ai') === 'ai.dap' &&
        _d2UnicaFilaDe('ao') === null && _d2UnicaFilaDe('vd') === null,
        'vci=' + _d2UnicaFilaDe('vci') + ' ao=' + _d2UnicaFilaDe('ao')]);
      /* el gesto de Area tambien avisa que esta armado */
      await toc('cine-med-area');
      await toc('cine-est-area-ad');
      const avA = (function () { const b = barra(); if (!b) return null; let o = null;
        b.querySelectorAll('div').forEach(x => { const t = lim(x.textContent);
          if (t.indexOf('Midiendo para') === 0) o = t; }); return o; })();
      ex.push(['(C1) la herramienta Area tambien avisa para que estructura esta midiendo',
        String(avA || '').indexOf('Área de AD') > 0, 'aviso=' + avA]);
      /* y cerrar el grupo suelta el destino */
      await toc('cine-med-dist');
      await dest('vci');
      await toc('cine-est-vci');
      let dCerrado = 'ERR'; try { dCerrado = _d2Estado().destino; } catch (e) {}
      ex.push(['(C2) CONTROL: cerrar el grupo suelta el destino, no lo deja armado a ciegas',
        dCerrado === null, 'destino=' + dCerrado]);
""" + PIE))

# ══ TC-1155 - TAREA 6 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1155",
 "Lote 28 (TAREA 6): un solo icono de borrado por fila en todo el visor y es la ✕ -- la del "
 "volumen de la AI dejo de ser un tacho y conserva su pregunta, las filas de Area tienen la "
 "suya, y no queda ningun otro glifo de borrado en una fila del visor",
 CABEZA + r"""
      /* las dos ventanas del volumen de la AI, con el gesto real */
      await __t.l25Aiv(P, 'a4c', 175, 200);
      await __t.l25Aiv(P, 'a2c', 150, 180);
      const tachos = Array.prototype.slice.call(
        document.querySelectorAll('#cine-ov [data-aiv-borrar]'));
      ex.push(['DENOMINADOR: hay un control de borrado por ventana medida', tachos.length === 2,
        'n=' + tachos.length]);
      ex.push(['(A1) el control del volumen de la AI es una ✕ y ya no un tacho',
        tachos.length === 2 && tachos.every(b => String(b.textContent || '').trim() === '✕'),
        JSON.stringify(tachos.map(b => String(b.textContent || '').trim()))]);
      ex.push(['(A2) y se ve igual que la ✕ de las otras tablas: misma clase',
        tachos.every(b => b.className.indexOf('med-fbot') >= 0 &&
          b.className.indexOf('btn-ghost') >= 0),
        JSON.stringify(tachos.map(b => b.className))]);
      /* sigue preguntando: lo que se va es un contorno */
      let preg = null;
      window.confirm = m => { preg = String(m || ''); return false; };
      tachos[0].click(); await __t.l25Esp(480);
      ex.push(['(A3) y sigue PREGUNTANDO antes de borrar el contorno',
        String(preg || '').length > 0 && !!_aivUbicar('a4c'),
        'pregunta=' + String(preg || '').slice(0, 70)]);
      window.confirm = () => true;
      /* la ✕ de una fila de Area */
      await toc('cine-med-area');
      await toc('cine-est-area-ai');
      await __t.l25Trazar(P, __t.l25Tri(150, 190));
      await __t.l25Esp(360);
      const fa = filaDe('Área de AI');
      const bxa = fa ? fa.querySelector('[data-areas-borrar]') : null;
      ex.push(['(B1) la fila de Area tiene su ✕, con el mismo glifo',
        !!bxa && String(bxa.textContent || '').trim() === '✕',
        bxa ? String(bxa.textContent || '').trim() : 'SIN BOTON']);
      /* el barrido: ningun otro glifo de borrado en una fila del visor */
      const otros = [];
      document.querySelectorAll('#cine-ov table tbody tr button').forEach(b => {
        const t = String(b.textContent || '').trim();
        if (t === '🗑' || t === '🗑️') otros.push(t); });
      ex.push(['(B2) CONTROL: ningun tacho quedo en una fila de ninguna tabla del visor',
        otros.length === 0, JSON.stringify(otros)]);
""" + PIE))

# ══ TC-1156 - TAREA 7 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1156",
 "Lote 28 (TAREA 7): el FAC del VD es una fila CALCULADA que aparece solo con las dos areas -- "
 "con una sola no se dibuja, con las dos sale sin Medir, sin ✕ y sin circulo, y el numero es el "
 "de la cuenta que la app ya tiene (_medFacVD), no una formula nueva",
 CABEZA + r"""
      await toc('cine-med-area');
      await toc('cine-est-area-vdd');
      await __t.l25Trazar(P, __t.l25Tri(160, 200));
      await __t.l25Esp(360);
      const aD = (function () { try { return _medAreaDeEst('vdd'); } catch (e) { return null; } })();
      ex.push(['DENOMINADOR: el area telediastolica quedo medida', aD != null, 'vdd=' + aD]);
      ex.push(['(A1) con UNA sola area el FAC no se dibuja: un FAC de una area no existe',
        !filaDe('FAC VD'), 'fila=' + !!filaDe('FAC VD')]);
      await toc('cine-est-area-vds');
      await __t.l25Trazar(P, __t.l25Tri(120, 150));
      await __t.l25Esp(380);
      const aS = (function () { try { return _medAreaDeEst('vds'); } catch (e) { return null; } })();
      const fF = leerFila('FAC VD');
      ex.push(['DENOMINADOR: la telesistolica tambien, y es MENOR que la diastolica',
        aS != null && aD != null && aS < aD, 'vdd=' + aD + ' vds=' + aS]);
      ex.push(['(A2) con las DOS aparece la fila del FAC',
        !!fF && fF.txt.indexOf('FAC VD') === 0, fF ? fF.txt : 'SIN FILA']);
      ex.push(['(A3) y es CALCULADA: sin Medir, sin ✕ y sin circulo',
        !!fF && fF.medir === 0 && fF.borrar === 0 && fF.circ === 0 &&
        fF.txt.indexOf('calculada') > 0,
        fF ? ('medir=' + fF.medir + ' x=' + fF.borrar + ' circ=' + fF.circ) : 'SIN FILA']);
      const esp0 = (function () { try { const f = _medFacVD(aD, aS);
        return f ? f.fac.toFixed(0) : null; } catch (e) { return 'ERR'; } })();
      ex.push(['(A4) el numero es el de la cuenta que la app ya tiene, sin formula nueva',
        esp0 != null && !!fF && fF.txt.indexOf(esp0) > 0, 'esperado=' + esp0 +
        ' fila=' + (fF ? fF.txt : 'SIN')]);
      /* CONTROL: borrando una de las dos el FAC se va */
      window.confirm = () => true;
      const fv = filaDe('Área VD telesistólica');
      const bxv = fv ? fv.querySelector('[data-areas-borrar]') : null;
      if (bxv) { bxv.click(); await __t.l25Esp(560); }
      ex.push(['(B1) CONTROL: al borrar una de las dos areas el FAC desaparece',
        !filaDe('FAC VD'), 'fila=' + !!filaDe('FAC VD')]);
""" + PIE))

# ══ TC-1157 - TAREAS 9 y 12 ═════════════════════════════════════════════════════════════════
CASOS.append(("TC-1157",
 "Lote 28 (TAREAS 9 y 12, cierra L27-h): la letra chica de las auriculas sale solo en Area AI y "
 "Area AD -- no en las dos fases del VD -- mientras la frase de que Medir no escribe nada vale "
 "para todas; y elegir la AD en una vista declarada A2C AVISA, con la AI no y en A4C tampoco",
 CABEZA + r"""
      await toc('cine-med-area');
      const avisoAD = () => { const b = barra(); if (!b) return null; let o = null;
        b.querySelectorAll('div').forEach(x => { const t = lim(x.textContent);
          if (t.indexOf('no se ve en una apical de dos') >= 0) o = t; });
        return o; };
      const AUR = 'Las dos aurículas se miden en la misma imagen';
      const MED = 'Medir no escribe nada en el informe';
      await toc('cine-est-area-ai');
      const pAi = pie();
      await toc('cine-est-area-ad');
      const pAd = pie();
      await toc('cine-est-area-vdd');
      const pVdd = pie();
      await toc('cine-est-area-vds');
      const pVds = pie();
      ex.push(['(A1) con Area AI y con Area AD la oracion de las auriculas SALE',
        String(pAi || '').indexOf(AUR) >= 0 && String(pAd || '').indexOf(AUR) >= 0,
        'ai=' + pAi + ' | ad=' + pAd]);
      ex.push(['(A2) y en las dos fases del VD NO sale',
        String(pVdd || '').indexOf(AUR) < 0 && String(pVds || '').indexOf(AUR) < 0,
        'vdd=' + pVdd + ' | vds=' + pVds]);
      ex.push(['(A3) la frase de que Medir no escribe nada vale para las CUATRO',
        [pAi, pAd, pVdd, pVds].every(t => String(t || '').indexOf(MED) >= 0),
        JSON.stringify([pAi, pAd, pVdd, pVds].map(t => String(t || '').indexOf(MED) >= 0))]);
      /* (B) la ventana declarada A2C */
      try { _vCon(_vistaA, () => { _simpIniciar(); _simp.nombres[0] = 'a2c'; }); } catch (e) {}
      await toc('cine-med-area');
      let avisado = null;
      window.toast = m => { avisado = String(m || ''); };
      await toc('cine-est-area-ad');
      const vA2 = (function () { try { return _medVentDeVista(); } catch (e) { return 'ERR'; } })();
      ex.push(['DENOMINADOR: la vista quedo declarada A2C', vA2 === 'a2c', 'vent=' + vA2]);
      ex.push(['(B1) elegir la AD en una A2C AVISA en el momento y lo repite en el pie',
        String(avisado || '').indexOf('A2C') > 0 && (avisoAD() || '').indexOf('A2C') > 0,
        'toast=' + avisado + ' | pie=' + avisoAD()]);
      ex.push(['(B2) y ahi la oracion de las auriculas NO sale, porque seria falsa',
        String(pie() || '').indexOf(AUR) < 0, 'pie=' + pie()]);
      avisado = null;
      await toc('cine-est-area-ai');
      ex.push(['(C1) CONTROL: con la AI en la misma A2C no avisa: la AI si se ve ahi',
        !avisado && !avisoAD(), 'toast=' + avisado + ' pie=' + avisoAD()]);
      window.toast = () => {};
      try { _vCon(_vistaA, () => { _simp.nombres[0] = 'a4c'; }); } catch (e) {}
      await toc('cine-med-area');
      avisado = null;
      window.toast = m => { avisado = String(m || ''); };
      await toc('cine-est-area-ad');
      ex.push(['(C2) CONTROL: con la vista declarada A4C la AD no avisa y la oracion vuelve',
        !avisado && !avisoAD() && String(pie() || '').indexOf(AUR) >= 0,
        'toast=' + avisado + ' pie=' + pie()]);
      window.toast = () => {};
""" + PIE))

# ══ TC-1158 - TAREA 11 ══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1158",
 "Lote 28 (TAREA 11): la velocidad de aliasing no se mide -- su fila no ofrece Medir, queda como "
 "el Radio de PISA y la Vena contracta (el numero se toca y tiene su ✕) y su destino SALIO del "
 "mapa de herramientas, asi que no se puede armar desde ningun camino",
 CABEZA + r"""
      __t.l25Herr(P, 'vel');
      await __t.l25Esp(300);
      try { _vCon(_vistaA, () => { if (_dopEstado().modo !== 'mit') dopModo('mit'); }); } catch (e) {}
      try { _dopRender(); } catch (e) {}
      await __t.l25Esp(380);
      const fila = k => (_dopFilas('mit') || []).filter(f => String(f[3]) === k)[0] || null;
      const fA = fila('mit.vmaxAlias'), fP = fila('mit.pisa'), fV = fila('mit.vc');
      ex.push(['DENOMINADOR: las tres filas existen en la tabla mitral',
        !!fA && !!fP && !!fV, 'alias=' + !!fA + ' pisa=' + !!fP + ' vc=' + !!fV]);
      ex.push(['(A1) la fila de Vmax aliasing NO es armable: no ofrece Medir',
        !!fA && fA[4] === false, 'armable=' + (fA ? fA[4] : 'SIN FILA')]);
      ex.push(['(A2) y queda igual que el Radio de PISA y la Vena contracta, que es el modelo',
        !!fP && !!fV && fP[4] === false && fV[4] === false,
        'pisa=' + (fP ? fP[4] : '?') + ' vc=' + (fV ? fV[4] : '?')]);
      ex.push(['(A3) su destino SALIO del mapa de herramientas: no se puede armar desde ningun camino',
        (typeof _DOP_HERR === 'object') && !_DOP_HERR['mit.vmaxAlias'],
        'herr=' + ((typeof _DOP_HERR === 'object') ? String(_DOP_HERR['mit.vmaxAlias']) : 'ERR')]);
      /* el boton no esta en la pantalla, y el numero SI se toca */
      const tr = (function () { let o = null;
        document.querySelectorAll('#dop-cajon table.med-tabla tbody tr').forEach(x => {
          if (String(x.textContent || '').indexOf('Vmax aliasing') >= 0) o = x; });
        return o; })();
      ex.push(['DENOMINADOR: su fila se dibuja en la tabla', !!tr, 'hay=' + !!tr]);
      ex.push(['(B1) en la pantalla su celda no tiene Medir y el numero es un boton',
        !!tr && Array.prototype.filter.call(tr.querySelectorAll('button'),
          x => /Medir/.test(x.textContent || '')).length === 0 &&
        tr.querySelectorAll('[data-dop-corr]').length === 1,
        tr ? lim(tr.textContent) : 'SIN FILA']);
      /* con valor aparece su ✕, igual que las otras dos */
      try { const E = _dopEstado(); E.mit.vmaxAlias = 38; } catch (e) {}
      try { _dopRender(); } catch (e) {}
      await __t.l25Esp(340);
      const tr2 = (function () { let o = null;
        document.querySelectorAll('#dop-cajon table.med-tabla tbody tr').forEach(x => {
          if (String(x.textContent || '').indexOf('Vmax aliasing') >= 0) o = x; });
        return o; })();
      ex.push(['(B2) con valor aparece su ✕ y sigue sin Medir',
        !!tr2 && tr2.querySelectorAll('[data-dop-borrar]').length === 1 &&
        Array.prototype.filter.call(tr2.querySelectorAll('button'),
          x => /Medir/.test(x.textContent || '')).length === 0,
        tr2 ? lim(tr2.textContent) : 'SIN FILA']);
      /* CONTROL: una fila que SI se mide sigue ofreciendo Medir */
      const fE = fila('mit.ondaE');
      ex.push(['(C1) CONTROL: la onda E, que SI se mide, sigue siendo armable',
        !!fE && fE[4] === true, 'ondaE=' + (fE ? fE[4] : 'SIN FILA')]);
""" + PIE))


def main():
    # Con un id como argumento inserta SOLO ese caso: asi cada TAREA se commitea por separado.
    solo = sys.argv[1] if len(sys.argv) > 1 else None
    global CASOS
    if solo:
        CASOS = [c for c in CASOS if c[0] == solo]
        if not CASOS:
            sys.stderr.write('no hay caso %s\n' % solo); return 1
    s = io.open(P, encoding='utf-8').read()
    if s.count(ANCLA) != 1:
        sys.stderr.write('ANCLA x%d\n' % s.count(ANCLA)); return 1
    for cid, nom, cuerpo in CASOS:
        for mal, como in (('`', 'acento grave'),):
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
