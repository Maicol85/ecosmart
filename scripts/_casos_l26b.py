#!/usr/bin/env python3
"""Lote 26 - inserta TC-1145 a TC-1147. MISMO guardian que _casos_l26.py, y ademas chequea los
acentos graves en los COMENTARIOS del cuerpo -- la primera corrida los pago editando a mano."""
import io, sys

P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"
G = chr(96)
CASOS = []

# ══ TC-1145 - TAREA 4 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1145",
 "Lote 26 (TAREA 4): el colapso de la VCI del visor ESCRIBE en el informe -- el CLIC REAL sobre "
 "el selector pone vci_col, la PmAD y la PSAP se recalculan en el acto y la PSAP del visor es "
 "IGUAL a la del informe; tocar el mismo valor otra vez lo QUITA de los dos lados; sin diametro "
 "en el informe el colapso igual se escribe y la fila dice provisoria; el campo pmad sigue de "
 "solo lectura y con -no se visualiza VCI- el gesto no escribe",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
    const lim = x => { let o = '', sp = false; const t = String(x == null ? '' : x);
      for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i);
        if (c === 32 || c === 9 || c === 10 || c === 13 || c === 160) { if (!sp && o) { o += ' '; sp = true; } }
        else { o += t[i]; sp = false; } }
      return o; };
    const filaQue = re => { let o = null;
      document.querySelectorAll('#cine-ov table tbody tr').forEach(tr => {
        const t = lim(tr.textContent || ''); if (re.test(t)) o = t.slice(0, 56); });
      return o; };
    const tOrig = window.toast; let ult = null; window.toast = m => { ult = String(m || ''); };
    try {
      if (typeof window._dopVciColPoner !== 'function' || typeof window._dopVciCol !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el dueno unico del colapso de la VCI', false,
          'no existen _dopVciCol / _dopVciColPoner']] };
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) { window.toast = tOrig; return { extra: ex }; }
      /* el cajon Doppler en modo tricuspide. dopModo es un TOGGLE: se ASEGURA el modo. */
      try { _vCon(_vistaA, () => { if (_medGrupo !== 'dop') medGrupoToggle('dop'); }); } catch (e) {}
      await __t.l25Esp(240);
      try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'tri') dopModo('tri'); }); } catch (e) {}
      await __t.l25Esp(320);
      /* Vmax IT 3,5 m/s en los DOS lados: gradiente 49 mmHg exacto */
      try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; } catch (e) {}
      __t.set('vmax_it', '3.5');
      __t.set('vci_diam', '20');
      try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
      await __t.l25Esp(420);
      const bots = document.querySelectorAll('[data-dop-vcicol]');
      ex.push(['DENOMINADOR: el selector de colapso esta a la vista con sus DOS opciones',
        bots.length === 2, 'botones=' + bots.length]);
      if (bots.length !== 2) { window.toast = tOrig; return { extra: ex }; }
      const tocar = async w => { const b = Array.prototype.filter.call(
          document.querySelectorAll('[data-dop-vcicol]'), x => x.getAttribute('data-dop-vcicol') === w)[0];
        if (!b) return false; b.click(); await __t.l25Esp(520); return true; };
      const der = () => { try { return _dopDerivados(); } catch (e) { return {}; } };
      /* (A) EL GESTO REAL escribe el campo del informe */
      await tocar('>50');
      const D1 = der();
      ex.push(['(A1) el CLIC REAL pone el colapso en el campo vci_col del informe',
        vv('vci_col') === '>50', 'vci_col=' + vv('vci_col')]);
      ex.push(['(A2) y la PmAD del informe se recalcula en el acto: VCI 20 mm con >50 da 3 mmHg',
        vv('pmad') === '3', 'pmad=' + vv('pmad')]);
      ex.push(['(A3) la PSAP del visor es IGUAL a la del informe',
        D1.psap != null && vv('psap_calc') !== '' &&
        Math.abs(D1.psap - parseFloat(vv('psap_calc'))) < 0.5,
        'visor=' + D1.psap + ' informe=' + vv('psap_calc')]);
      ex.push(['(A4) con la PmAD del informe la fila NO dice provisoria',
        D1.padPsapFuente === 'app' && String(filaQue(/^PSAP/) || '').indexOf('provisoria') < 0,
        'fuente=' + D1.padPsapFuente + ' fila=' + filaQue(/^PSAP/)]);
      ex.push(['(A5) y el gesto avisa que tambien cambio el informe',
        ult != null && ult.indexOf('informe') >= 0, 'toast=' + ult]);
      /* (B) EL OTRO VALOR */
      await tocar('<50');
      const D2 = der();
      ex.push(['(B1) el otro valor da 8 mmHg y las dos PSAP siguen iguales',
        vv('vci_col') === '<50' && vv('pmad') === '8' &&
        D2.psap != null && Math.abs(D2.psap - parseFloat(vv('psap_calc'))) < 0.5,
        'col=' + vv('vci_col') + ' pmad=' + vv('pmad') + ' visor=' + D2.psap + ' informe=' + vv('psap_calc')]);
      /* (C) TOCAR EL MISMO VALOR OTRA VEZ LO QUITA, de los DOS lados */
      await tocar('<50');
      const D3 = der();
      ex.push(['(C1) tocar el mismo valor otra vez lo QUITA del informe y la PmAD se vacia',
        String(vv('vci_col') || '') === '' && String(vv('pmad') || '') === '',
        'col=' + vv('vci_col') + ' pmad=' + vv('pmad')]);
      ex.push(['(C2) y sin PmAD la fila de PSAP del visor NO se dibuja',
        D3.padPsap === null && filaQue(/^PSAP/) === null,
        'padPsap=' + D3.padPsap + ' fila=' + filaQue(/^PSAP/)]);
      /* (D) SIN DIAMETRO EN EL INFORME: el colapso IGUAL se escribe y la fila dice provisoria */
      __t.set('vci_diam', '');
      try { const E = _dopEstado(); E.tri.vciDiam = 20; } catch (e) {}
      await __t.l25Esp(260);
      await tocar('>50');
      const D4 = der();
      ex.push(['(D1) sin diametro en el informe el colapso IGUAL se escribe en vci_col',
        vv('vci_col') === '>50', 'vci_col=' + vv('vci_col')]);
      ex.push(['(D2) y la PmAD la calcula el visor con el MISMO criterio, marcada provisoria',
        D4.padPsapFuente === 'visor' && D4.padPsap === 3 &&
        String(filaQue(/^PSAP/) || '').indexOf('provisoria') >= 0,
        'fuente=' + D4.padPsapFuente + ' pmad=' + D4.padPsap + ' fila=' + filaQue(/^PSAP/)]);
      /* (E) EL CAMPO pmad SIGUE DE SOLO LECTURA */
      ex.push(['(E1) el campo pmad del informe sigue de solo lectura',
        (function () { const e = g('pmad'); return !!e && !!e.readOnly; })(),
        'readOnly=' + (function () { const e = g('pmad'); return e ? e.readOnly : 'sin campo'; })()]);
      /* (F) CONTROL NEGATIVO: con -no se visualiza VCI- el gesto NO escribe */
      __t.set('vci_diam', '20');
      await __t.l25Esp(220);
      if (_dopVciCol() !== '>50') await tocar('>50');
      try { vciNoVisGesto(); } catch (e) {}
      await __t.l25Esp(420);
      try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
      await __t.l25Esp(300);
      const desact = (function () { const e = g('vci_col'); return e ? !!e.disabled : null; })();
      ult = null;
      await tocar('<50');
      ex.push(['(F1) CONTROL: con -no se visualiza VCI- el campo esta desactivado y el gesto NO lo pone en <50',
        desact === true && vv('vci_col') !== '<50',
        'disabled=' + desact + ' vci_col=' + vv('vci_col') + ' toast=' + ult]);
      try { vciNoVisGesto(); } catch (e) {}
      await __t.l25Esp(300);
    } catch (e) { ex.push(['el caso corrio sin excepcion', false, String(e && e.message || e).slice(0, 130)]); }
    window.toast = tOrig;
    return { extra: ex };
  })();
"""))

# ══ TC-1146 - TAREA 5 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1146",
 "Lote 26 (TAREA 5): la fila del Simpson tambien dice que hay en la app -- con el informe en otro "
 "valor la fila publica -en la app: VFD X - VFS Y - FEVI Z- con los campos que difieren y nada "
 "mas, el formato sale del MISMO dueno que usan las otras cuatro familias, y con los campos "
 "VACIOS o IGUALES no dice nada",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => { let o = '', sp = false; const t = String(x == null ? '' : x);
      for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i);
        if (c === 32 || c === 9 || c === 10 || c === 13 || c === 160) { if (!sp && o) { o += ' '; sp = true; } }
        else { o += t[i]; sp = false; } }
      return o; };
    const tOrig = window.toast; window.toast = () => {};
    try {
      if (typeof window._simpCircNota !== 'function' || typeof window._medCircNotaHTML !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el dueno del formato y la nota del Simpson', false,
          'faltan _simpCircNota / _medCircNotaHTML']] };
      /* (A) EL DUENO DEL FORMATO es UNO: el texto y el estilo salen de ahi */
      const h1 = _medCircNotaHTML('VFD 99.0');
      ex.push(['(A1) el dueno del formato emite la linea con el texto que recibe',
        h1.indexOf('en la app:') >= 0 && h1.indexOf('VFD 99.0') >= 0, 'html=' + h1.slice(0, 80)]);
      ex.push(['(A2) y con texto vacio NO emite nada', _medCircNotaHTML('') === '' &&
        _medCircNotaHTML(null) === '', 'vacio=' + JSON.stringify(_medCircNotaHTML(''))]);
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) { window.toast = tOrig; return { extra: ex }; }
      const pA = d.pfx;
      try { _vCon(_vistaA, () => medSimpsonUniVentana('a4c')); } catch (e) {}
      await __t.l25Esp(200);
      await __t.l25Simpson(pA);
      const F = (function () { try { return _simpFilasVivas() || []; } catch (e) { return []; } })();
      ex.push(['DENOMINADOR: hay al menos una fila de Simpson con su terna medida',
        F.length > 0 && !!F[0].m, 'filas=' + F.length]);
      if (!F.length || !F[0].m) { window.toast = tOrig; return { extra: ex }; }
      /* (B) CON LOS CAMPOS VACIOS la nota NO sale: no hay nada que reemplazar */
      ex.push(['(B1) con los campos del informe VACIOS la nota no sale',
        _simpCircNota(F[0].m) === '', 'nota=' + JSON.stringify(_simpCircNota(F[0].m)).slice(0, 50)]);
      /* (C) CON OTRO VALOR CARGADO la nota sale y nombra los campos que difieren */
      __t.set('vdfvi', '99'); __t.set('vsfvi', '44'); __t.set('fevi', '61');
      await __t.l25Esp(320);
      try { _simpUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
      await __t.l25Esp(360);
      const n2 = _simpCircNota(F[0].m);
      ex.push(['(C1) con otro valor cargado la nota sale y nombra los TRES campos con su valor del informe',
        n2.indexOf('en la app:') >= 0 && n2.indexOf('VFD 99.0') >= 0 &&
        n2.indexOf('VFS 44.0') >= 0 && n2.indexOf('FEVI 61') >= 0, 'nota=' + n2.slice(0, 130)]);
      const tabla = lim((g('cine-simp-uni') || {}).textContent || '');
      ex.push(['(C2) y la tabla del Simpson la publica a la vista',
        tabla.indexOf('en la app:') >= 0, 'frag=' + tabla.slice(0, 110)]);
      /* (D) CONTROL NEGATIVO: con los campos IGUALES a lo medido la nota NO sale */
      const m0 = F[0].m;
      __t.set('vdfvi', m0.vfd.toFixed(1)); __t.set('vsfvi', m0.vfs.toFixed(1));
      __t.set('fevi', m0.fevi.toFixed(0));
      await __t.l25Esp(340);
      try { _simpUniPintar(); _vSlotSync(); } catch (e) {}
      await __t.l25Esp(320);
      ex.push(['(D1) CONTROL: con los campos IGUALES a lo medido la nota no sale',
        _simpCircNota(m0) === '', 'nota=' + JSON.stringify(_simpCircNota(m0)).slice(0, 60)]);
      const tabla2 = lim((g('cine-simp-uni') || {}).textContent || '');
      ex.push(['(D2) CONTROL: y la tabla tampoco la muestra',
        tabla2.indexOf('en la app:') < 0, 'frag=' + tabla2.slice(0, 90)]);
    } catch (e) { ex.push(['el caso corrio sin excepcion', false, String(e && e.message || e).slice(0, 130)]); }
    window.toast = tOrig;
    return { extra: ex };
  })();
"""))

# ══ TC-1147 - TAREA 8 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1147",
 "Lote 26 (TAREA 8): en modo M la Distancia mide SOLO la separacion vertical -- con una region de "
 "modo M (eje X en segundos, eje Y en cm) los MISMOS dos altos con 0, 50 y 200 px de corrimiento "
 "horizontal dan EXACTAMENTE el mismo valor en mm; un Spectral declarado nunca es modo M; el "
 "Doppler espectral y el cruce de dos zonas siguen bloqueados con su cartel; un contorno sobre "
 "modo M sigue rechazado; y el texto del panel dice la verdad",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => { let o = '', sp = false; const t = String(x == null ? '' : x);
      for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i);
        if (c === 32 || c === 9 || c === 10 || c === 13 || c === 160) { if (!sp && o) { o += ' '; sp = true; } }
        else { o += t[i]; sp = false; } }
      return o; };
    const tOrig = window.toast; window.toast = () => {};
    const avOrig = window.avisoProp; let cartel = null;
    try {
      if (typeof window._dcmImgRegionModoM !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el dueno unico del predicado de modo M', false,
          'no existe _dcmImgRegionModoM']] };
      /* (A) EL PREDICADO, contra los valores de DICOM PS3.3 C.8.5.5: cm=3, seconds=4, cm/s=7,
         y Region Spatial Format 2 = M-Mode, 3 = Spectral */
      const r2D = { fmt: 1, ux: 3, uy: 3, dx: 0.05, dy: 0.05 };
      const rM = { fmt: 2, ux: 4, uy: 3, dx: 0.004, dy: 0.03 };
      const rDop = { fmt: 3, ux: 4, uy: 7, dx: 0.004, dy: -1.25 };
      const rSpecMentiroso = { fmt: 3, ux: 4, uy: 3, dx: 0.004, dy: 0.03 };
      const rSinFmt = { ux: 4, uy: 3, dx: 0.004, dy: 0.03 };
      ex.push(['(A1) la region de modo M lo es, y la 2D y la espectral NO',
        _dcmImgRegionModoM(rM) === true && _dcmImgRegionModoM(r2D) === false &&
        _dcmImgRegionModoM(rDop) === false,
        'M=' + _dcmImgRegionModoM(rM) + ' 2D=' + _dcmImgRegionModoM(r2D) + ' dop=' + _dcmImgRegionModoM(rDop)]);
      ex.push(['(A2) un Spectral DECLARADO nunca es modo M, aunque sus unidades confundan',
        _dcmImgRegionModoM(rSpecMentiroso) === false, String(_dcmImgRegionModoM(rSpecMentiroso))]);
      ex.push(['(A3) y sin el atributo declarado manda la firma de las unidades',
        _dcmImgRegionModoM(rSinFmt) === true, String(_dcmImgRegionModoM(rSinFmt))]);
      ex.push(['(A4) CONTROL: una region sin escala vertical no es medible como modo M',
        _dcmImgRegionModoM({ fmt: 2, ux: 4, uy: 3, dx: 0.004, dy: 0 }) === false,
        String(_dcmImgRegionModoM({ fmt: 2, ux: 4, uy: 3, dx: 0.004, dy: 0 }))]);
      /* (B) UNA IMAGEN con las TRES zonas */
      const jpg = new Uint8Array([255, 216, 255, 217]);
      const REG = [
        { fmt: 1, tipo: 1, ux: 3, uy: 3, dx: 0.05, dy: 0.05, x0: 0, y0: 0, x1: 600, y1: 200 },
        { fmt: 2, tipo: 1, ux: 4, uy: 3, dx: 0.004, dy: 0.03, x0: 0, y0: 210, x1: 600, y1: 360 },
        { fmt: 3, tipo: 3, ux: 4, uy: 7, dx: 0.004, dy: -1.25, x0: 0, y0: 370, x1: 600, y1: 500,
          rx0: 0, ry0: 60 }
      ];
      try { limpiarCampos(true); } catch (e) {}
      try { imgVaciar(); } catch (e) {}
      try { cineCerrar(); } catch (e) {}
      await __t.l25Esp(260);
      try { const o = g('cine-ov');
        if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
      __t.set('peso', '70'); __t.set('talla', '170');
      await __t.l25Esp(140);
      _cineAbrir([{ nombre: 'MODOM-fix', cuadros: 1,
        d: { frags: [jpg], cols: 600, filas: 500, msCuadro: 40, regiones: REG } }]);
      await __t.l25Esp(460);
      const pA = (typeof _vistaA !== 'undefined' && _vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
      try { if (!_medOn) g(pA + 'cine-medir').click(); } catch (e) {}
      await __t.l25Esp(340);
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida y el canvas puesto',
        !!(_medOn && g(pA + 'cine-med')), 'medOn=' + _medOn]);
      if (!(_medOn && g(pA + 'cine-med'))) { window.toast = tOrig; return { extra: ex }; }
      /* (C) LA ESCALA en cada zona */
      const esc = (x, y) => { try { return _medEscalaEn({ x: x, y: y }); } catch (e) { return { ok: false }; } };
      const eM = esc(300, 285), e2D = esc(300, 100), eD = esc(300, 440);
      ex.push(['(C1) sobre el modo M hay escala y es SOLO vertical, sin escala horizontal',
        eM.ok === true && eM.soloVertical === true && eM.mmPorPx === null &&
        Math.abs(eM.mmPorPxY - 0.3) < 1e-9,
        'ok=' + eM.ok + ' soloVert=' + eM.soloVertical + ' mmPorPx=' + eM.mmPorPx + ' Y=' + eM.mmPorPxY]);
      ex.push(['(C2) CONTROL: sobre el 2D sigue habiendo las DOS escalas y NO es soloVertical',
        e2D.ok === true && !e2D.soloVertical && e2D.mmPorPx != null,
        'ok=' + e2D.ok + ' soloVert=' + e2D.soloVertical + ' mmPorPx=' + e2D.mmPorPx]);
      ex.push(['(C3) CONTROL: sobre el Doppler espectral sigue sin poder medirse',
        eD.ok === false, 'ok=' + eD.ok + ' motivo=' + String(eD.motivo || '').slice(0, 60)]);
      /* (D) EL GESTO REAL: los MISMOS altos con tres corrimientos horizontales */
      __t.l25Herr(pA, 'dist');
      await __t.l25Esp(340);
      const clicEn = (x, y) => { const cv = g(pA + 'cine-med'); if (!cv) return false;
        const rc = cv.getBoundingClientRect();
        cv.dispatchEvent(new MouseEvent('click', { bubbles: true,
          clientX: rc.left + x * (rc.width / cv.width), clientY: rc.top + y * (rc.height / cv.height) }));
        return true; };
      const medir = async (x1, y1, x2, y2) => {
        try { if (_medLineas) _medLineas.length = 0; } catch (e) {}
        try { _medPuntos.length = 0; } catch (e) {}
        clicEn(x1, y1); await __t.l25Esp(240); clicEn(x2, y2); await __t.l25Esp(440);
        const L = _medLineas || []; const l = L[L.length - 1];
        return { entro: L.length > 0, mm: (l && l.mm != null) ? Number(l.mm.toFixed(6)) : null,
                 soloVertical: !!(l && l.soloVertical) };
      };
      const r0 = await medir(200, 240, 200, 290);
      const r50 = await medir(200, 240, 250, 290);
      const r200 = await medir(200, 240, 400, 290);
      ex.push(['(D1) los tres gestos entraron y los tres quedaron marcados como soloVertical',
        r0.entro && r50.entro && r200.entro && r0.soloVertical && r50.soloVertical && r200.soloVertical,
        'dx0=' + JSON.stringify(r0) + ' dx50=' + JSON.stringify(r50) + ' dx200=' + JSON.stringify(r200)]);
      ex.push(['(D2) con 0, 50 y 200 px de corrimiento horizontal el valor es EXACTAMENTE el mismo -- una tangente no lo aumenta',
        r0.mm != null && r50.mm != null && r200.mm != null &&
        Math.abs(r0.mm - r50.mm) < 1e-9 && Math.abs(r0.mm - r200.mm) < 1e-9,
        'mm=' + r0.mm + ' / ' + r50.mm + ' / ' + r200.mm]);
      ex.push(['(D3) y el valor es la altura por la escala vertical, no la diagonal',
        (function () { const cv = g(pA + 'cine-med'); if (!cv || r0.mm == null) return false;
          /* la diagonal de 200 px de ancho seria MUY mayor que la vertical */
          return r0.mm > 10 && r0.mm < 20; })(),
        'mm=' + r0.mm + ' esperado ~15 (50 px x 0.3 mm/px)']);
      /* (E) EL DOPPLER y el CRUCE siguen bloqueados, con su cartel */
      window.avisoProp = function (t, m) { cartel = { tit: String(t), msg: String(m).slice(0, 150) }; };
      cartel = null;
      const rDop2 = await medir(200, 420, 300, 460);
      ex.push(['(E1) CONTROL: sobre el Doppler espectral sigue bloqueado y sale su cartel',
        !rDop2.entro && !!cartel && cartel.tit.indexOf('No se pudo medir') >= 0,
        'entro=' + rDop2.entro + ' cartel=' + JSON.stringify(cartel)]);
      cartel = null;
      const rCru = await medir(200, 100, 200, 285);
      ex.push(['(E2) CONTROL: el cruce de dos zonas sigue bloqueado y el cartel lo nombra',
        !rCru.entro && !!cartel && cartel.msg.indexOf('modo M') >= 0,
        'entro=' + rCru.entro + ' cartel=' + JSON.stringify(cartel)]);
      window.avisoProp = avOrig;
      /* (F) UN CONTORNO sobre modo M sigue rechazado */
      const pts = [];
      for (let k = 0; k < 14; k++)
        pts.push({ x: 250 + 20 * Math.cos(k / 14 * 6.2832), y: 285 + 20 * Math.sin(k / 14 * 6.2832) });
      const va = (function () { try { return _medAreaValidar(pts); } catch (e) { return { ok: null }; } })();
      ex.push(['(F1) CONTROL: un contorno sobre modo M sigue rechazado y el motivo lo nombra',
        va.ok === false && String(va.motivo || '').indexOf('modo M') >= 0,
        'ok=' + va.ok + ' motivo=' + String(va.motivo || '').slice(0, 90)]);
      /* (G) EL TEXTO DEL PANEL dice la verdad */
      __t.l25Herr(pA, 'dist');
      await __t.l25Esp(400);
      const b = lim((g(pA + 'cine-med-barra') || {}).textContent || '');
      ex.push(['(G1) el panel dice que en modo M la distancia cuenta solo la separacion vertical',
        b.indexOf('En modo M, la distancia cuenta') >= 0, 'frag=' + b.slice(0, 150)]);
      ex.push(['(G2) y YA NO dice la frase que quedo falsa -- las zonas de Doppler no se pueden medir',
        b.indexOf('Las zonas de Doppler no se pueden medir') < 0 &&
        b.indexOf('Doppler espectral no se pueden medir') >= 0, 'frag=' + b.slice(0, 220)]);
    } catch (e) { ex.push(['el caso corrio sin excepcion', false, String(e && e.message || e).slice(0, 130)]); }
    window.toast = tOrig; window.avisoProp = avOrig;
    return { extra: ex };
  })();
"""))

TXT = io.open(P, encoding='utf-8').read()
for n, t, c in CASOS:
    if G in c: print('ABORTA: acento grave en el CUERPO de', n); sys.exit(1)
    if G in t: print('ABORTA: acento grave en el TITULO de', n); sys.exit(1)
    if ("caso('" + n + "'") in TXT: print('ABORTA:', n, 'ya esta'); sys.exit(1)
assert TXT.count(ANCLA) == 1
bl = ''
for n, t, c in CASOS:
    bl += "caso('" + n + "', '" + t.replace("'", "\\'") + "', " + G + c + G + ");\n\n"
io.open(P, 'w', encoding='utf-8').write(TXT.replace(ANCLA, bl + ANCLA, 1))
print('INSERTADOS:', ', '.join(n for n, _, _ in CASOS))
