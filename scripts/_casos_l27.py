#!/usr/bin/env python3
"""Lote 27 - inserta TC-1148 a TC-1150 y PARCHEA los tres casos adaptados.

GUARDIAN: aborta ANTES de escribir si algun cuerpo o parche trae un acento grave. El cuerpo de
un caso es un template literal, asi que un backtick cierra la cadena y el archivo deja de
parsear con un SyntaxError que apunta decenas de lineas ANTES del culpable. Es la trampa que
esta casa paga desde cuarenta y seis tandas, y L26-h dejo la regla escrita: TODO lo que entra al
cuerpo de un caso pasa por aca, los parches de una linea incluidos.
Tambien aborta si un cuerpo trae una barra invertida: no sobrevive a la escritura y una regex
'\\s+' llega como 's+' y reemplaza las ESES -la PSAP salia 'provi oria'-.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"

CASOS = []

# ══ TC-1148 - TAREA 1 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1148",
 "Lote 27 (TAREA 1): la PmAD y la PSAP del visor se calculan con la VCI DEL VISOR -- con el "
 "informe en 10 mm y el visor midiendo 22 mm con colapso <50 la fila publica 15 mmHg y no 8, "
 "las dos filas dicen -provisoria- y la del informe debajo, el CLIC REAL sobre el circulo de la "
 "VCI deja los dos lados en 15 sin aviso, y sin VCI en el visor la del informe sigue mandando",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    try {
      /* (!) EL DENOMINADOR NO CORTA: asi este caso REPRODUCE el defecto contra el arbol viejo
         en vez de anunciar que le falta un campo. Todo lo que mide pasa por _dopDerivados y por
         el CLIC REAL, que existen en los dos arboles. */
      const hayProv = (function () { try { const D = _dopDerivados();
        return Object.prototype.hasOwnProperty.call(D, 'padPsapProv'); } catch (e) { return false; } })();
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const pA = d.pfx;
      /* el cajon Doppler en modo tricuspide. dopModo es un TOGGLE: se ASEGURA el modo. */
      try { _vCon(_vistaA, () => { if (_medGrupo !== 'dop') medGrupoToggle('dop'); }); } catch (e) {}
      await __t.l25Esp(240);
      try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'tri') dopModo('tri'); }); } catch (e) {}
      await __t.l25Esp(300);
      ex.push(['DENOMINADOR: el cajon esta en tricuspide con su selector de colapso',
        (function () { try { return _dopEstado().modo === 'tri'; } catch (e) { return false; } })() &&
        document.querySelectorAll('[data-dop-vcicol]').length === 2,
        'modo=' + (function () { try { return _dopEstado().modo; } catch (e) { return 'ERR'; } })() +
        ' sel=' + document.querySelectorAll('[data-dop-vcicol]').length]);
      const filaTR = re => { let o = null;
        document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
          if (re.test(lim(tr.textContent))) o = tr; });
        return o; };
      const rotDe = tr => { if (!tr) return null; const td = tr.querySelector('td'); return td ? lim(td.textContent) : null; };
      const notaDe = tr => { if (!tr) return null; let n = null;
        tr.querySelectorAll('div').forEach(x => { const t = lim(x.textContent);
          if (t.indexOf('en la app:') === 0) n = t; }); return n; };
      const foto = () => { let D = null; try { D = _dopDerivados(); } catch (e) {}
        const tP = filaTR(/^PSAP/), tM = filaTR(/^PmAD/);
        return { pad: D ? D.padPsap : 'ERR', fuente: D ? D.padPsapFuente : 'ERR',
          psap: D ? (D.psap == null ? null : Math.round(D.psap)) : 'ERR',
          grad: D ? D.gradIt : 'ERR',
          rotP: rotDe(tP), notaP: notaDe(tP), rotM: rotDe(tM), notaM: notaDe(tM),
          pmadApp: vv('pmad'), psapApp: vv('psap_calc'), vciApp: vv('vci_diam') }; };
      /* ══ LA ESCENA DEL MEDICO (07/12/2026) ══ informe 10 mm, visor 22 mm, colapso <50 ══ */
      __t.set('vmax_it', '3.5');
      __t.set('vci_diam', '10');
      __t.l26VciCol('<50');
      await __t.l25Esp(340);
      try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; E.tri.vciDiam = 22; } catch (e) {}
      try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
      await __t.l25Esp(360);
      const F1 = foto();
      /* el valor esperado sale del dueno UNICO y no de un literal */
      const esperado = (function () { try { const r = pmadEstimar(22, '<50'); return r ? r.pmad : null; } catch (e) { return 'ERR'; } })();
      ex.push(['DENOMINADOR: hay gradiente IT para sumar y la regla da 15 con 22 mm y <50',
        F1.grad != null && esperado === 15, 'gradIt=' + F1.grad + ' regla=' + esperado]);
      ex.push(['(A1) la PmAD del visor sale de la VCI DEL VISOR: 15 mmHg, y no los 8 del informe',
        F1.pad === esperado && F1.fuente === 'visor' && F1.pmadApp === '8',
        'visor=' + F1.pad + ' fuente=' + F1.fuente + ' informe=' + F1.pmadApp]);
      ex.push(['(A2) y la PSAP del visor es su suma exacta: gradiente + 15',
        F1.psap != null && F1.grad != null && F1.psap === Math.round(F1.grad + esperado),
        'psap=' + F1.psap + ' grad=' + F1.grad + ' + ' + esperado]);
      ex.push(['(A3) los DOS rotulos dicen -provisoria-, porque ese numero no es el del informe',
        String(F1.rotP || '').indexOf('PSAP (PmAD 15 provisoria)') === 0 &&
        String(F1.rotM || '').indexOf('PmAD (VCI) provisoria') === 0,
        'rotP=' + F1.rotP + ' · rotM=' + F1.rotM]);
      ex.push(['(A4) y cada fila dice ABAJO lo que el informe tiene: 57 y 8',
        F1.notaP === 'en la app: 57' && F1.notaM === 'en la app: 8',
        'notaP=' + F1.notaP + ' · notaM=' + F1.notaM]);
      ex.push(['(A5) el texto -en la app- sale del dueno unico y no de una copia',
        typeof window._medCircNotaHTML === 'function' &&
        String(_medCircNotaHTML('9')).indexOf('en la app: 9') > 0,
        'hay=' + (typeof window._medCircNotaHTML)]);
      /* ══ (B) EL GESTO REAL: el circulo de la VCI ══ el caso -difiere- PREGUNTA ══ */
      const cir = () => Array.prototype.filter.call(
        document.querySelectorAll('#cine-ov [data-med-circ]'),
        b => b.getAttribute('data-med-circ') === 'tri.vciDiam')[0] || null;
      ex.push(['DENOMINADOR: la fila de la VCI trae su circulo', !!cir(), String(!!cir())]);
      let cartel = null;
      const c0 = cir();
      if (c0) {
        c0.click(); await __t.l25Esp(360);
        /* por su marca PROPIA -data-borr-conf- y no como -el primer role=dialog visible- */
        const ovs = Array.prototype.filter.call(document.querySelectorAll('[data-borr-conf]'),
          n => __t.l25Vis(n));
        const ov = ovs[ovs.length - 1];
        cartel = ov ? lim(ov.textContent) : null;
        const si = ov ? Array.prototype.filter.call(ov.querySelectorAll('button'),
          b => /sustituir/i.test(String(b.textContent || '')))[0] : null;
        if (si) { si.click(); await __t.l25Esp(700); }
        else if (ov) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      }
      const F2 = foto();
      ex.push(['(B1) el clic pregunta antes de sustituir, con el cartel PROPIO',
        cartel != null && cartel.indexOf('Sustituir el valor del informe') >= 0, 'cartel=' + cartel]);
      ex.push(['(B2) el informe recibe el diametro y RECALCULA su PmAD y su PSAP',
        F2.vciApp === '22.0' && F2.pmadApp === '15' && F2.psapApp === '64',
        'vci=' + F2.vciApp + ' pmad=' + F2.pmadApp + ' psap=' + F2.psapApp]);
      ex.push(['(B3) y las dos filas DEJAN de avisar: sin -provisoria- y sin nota',
        F2.rotP === 'PSAP (PmAD 15)' && F2.rotM === 'PmAD (VCI)' &&
        F2.notaP === null && F2.notaM === null,
        'rotP=' + F2.rotP + ' rotM=' + F2.rotM + ' notaP=' + F2.notaP + ' notaM=' + F2.notaM]);
      ex.push(['(B4) visor e informe publican el MISMO numero',
        F2.psap != null && F2.psapApp !== '' && F2.psap === parseFloat(F2.psapApp) &&
        F2.pad === parseFloat(F2.pmadApp),
        'visor ' + F2.pad + '/' + F2.psap + ' informe ' + F2.pmadApp + '/' + F2.psapApp]);
      /* ══ (C) CONTROL NEGATIVO: sin VCI en el visor la del INFORME sigue mandando ══ */
      try { const E = _dopEstado(); E.tri.vciDiam = null; } catch (e) {}
      __t.set('vci_diam', '10');
      await __t.l25Esp(300);
      try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
      await __t.l25Esp(340);
      const F3 = foto();
      ex.push(['(C1) sin VCI en el visor manda la del informe, sin -provisoria- y sin nota',
        F3.pad === 8 && F3.fuente === 'app' && F3.rotP === 'PSAP (PmAD 8)' &&
        F3.notaP === null && F3.notaM === null,
        'pad=' + F3.pad + ' fuente=' + F3.fuente + ' rotP=' + F3.rotP + ' notaP=' + F3.notaP]);
      /* ══ (D) CONTROL NEGATIVO 2: sin colapso no se dibuja ninguna de las dos filas ══ */
      try { const E = _dopEstado(); E.tri.vciDiam = 22; } catch (e) {}
      __t.l26VciCol(null);
      await __t.l25Esp(320);
      try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
      await __t.l25Esp(340);
      const F4 = foto();
      ex.push(['(D1) sin colapso no hay PmAD y ninguna de las dos filas se dibuja',
        F4.pad === null && F4.rotP === null && F4.rotM === null,
        'pad=' + F4.pad + ' rotP=' + F4.rotP + ' rotM=' + F4.rotM]);
      /* ══ (E) el campo pmad sigue de SOLO LECTURA y nada escribio la VCI sola ══ */
      ex.push(['(E1) el campo pmad del informe sigue de solo lectura',
        (function () { const e = g('pmad'); return !!e && !!e.readOnly; })(),
        'readOnly=' + (function () { const e = g('pmad'); return e ? e.readOnly : 'sin campo'; })()]);
      ex.push(['(E2) y este arbol trae el dato que dice si lo que se muestra es el del informe',
        hayProv, 'padPsapProv=' + hayProv]);
    } catch (e) { ex.push(['sin excepciones', false, String(e && e.message || e).slice(0, 150)]); }
    finally { window.toast = tOrig; try { cineCerrar(); } catch (e) {} }
    return { extra: ex };
  })();
"""))

# ══ TC-1149 - TAREA 2 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1149",
 "Lote 27 (TAREA 2): el pie de la herramienta Area no nombra la A4C ni las dos auriculas donde "
 "la vista es A2C -- con la ventana sin declarar o declarada A4C sale el texto de siempre, con "
 "A2C la oracion SALE y el resto del pie queda, con las dos ventanas declaradas en una sola "
 "vista no se afirma, y con DOS vistas cada columna dice lo suyo",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    try {
      const hayDueno = (typeof window._medVentDeVista === 'function');
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const pA = d.pfx;
      /* un area de la AI trazada: sin una fila la tabla no se dibuja y su pie tampoco -- es el
         denominador que el lote 25 (TAREA 2) dejo. */
      await __t.l25Area(pA, 'ai', 150, 190);
      await __t.l25Esp(360);
      const pieDe = pfx => { const b = g(pfx + 'cine-med-barra'); if (!b) return null;
        let o = null;
        b.querySelectorAll('div').forEach(x => { const t = lim(x.textContent);
          if (t.indexOf('Medir no escribe nada en el informe') >= 0) o = t; });
        return o; };
      const ventDe = V => { try { return _vCon(V, () => (typeof _medVentDeVista === 'function')
        ? _medVentDeVista() : 'NOFN'); } catch (e) { return 'ERR'; } };
      const repintar = V => { try { _vCon(V, () => { if (_medHerr !== 'area') medHerramienta('area');
        _medEstado(); }); } catch (e) {} };
      repintar(_vistaA); await __t.l25Esp(380);
      const LA_ORACION = 'Las dos auriculas se miden en la misma imagen';
      /* se compara SIN tildes para no depender de como se escriban en este parche */
      const tieneOracion = s => String(s || '')
        .replace(String.fromCharCode(237), 'i').indexOf(LA_ORACION) >= 0;
      const p0 = pieDe(pA);
      ex.push(['DENOMINADOR: la tabla de areas y su pie se dibujaron',
        p0 != null && (function () { try { return _vCon(_vistaA, () => _medAreas.length) > 0; }
          catch (e) { return false; } })(), 'pie=' + p0]);
      ex.push(['(A1) con la ventana SIN declarar sale el texto de siempre',
        ventDe(_vistaA) === null && tieneOracion(p0), 'vent=' + ventDe(_vistaA) + ' pie=' + p0]);
      /* ── declarada A4C ── */
      _vCon(_vistaA, () => { try { _simpIniciar(); _simp.nombres[0] = 'a4c'; } catch (e) {} });
      repintar(_vistaA); await __t.l25Esp(360);
      const p1 = pieDe(pA);
      ex.push(['(B1) declarada A4C sale el texto de siempre',
        ventDe(_vistaA) === 'a4c' && tieneOracion(p1), 'vent=' + ventDe(_vistaA) + ' pie=' + p1]);
      /* ── declarada A2C: la oracion SALE ── */
      _vCon(_vistaA, () => { try { _simp.nombres[0] = 'a2c'; } catch (e) {} });
      repintar(_vistaA); await __t.l25Esp(360);
      const p2 = pieDe(pA);
      ex.push(['(C1) declarada A2C la oracion de la A4C SALE del pie',
        ventDe(_vistaA) === 'a2c' && p2 != null && !tieneOracion(p2),
        'vent=' + ventDe(_vistaA) + ' pie=' + p2]);
      ex.push(['(C2) y el resto del pie QUEDA: lo del circulo sigue dicho',
        String(p2 || '').indexOf('el circulo de cada fila es el que lo carga') > 0 ||
        String(p2 || '').replace(String.fromCharCode(237), 'i')
          .indexOf('el circulo de cada fila es el que lo carga') > 0, 'pie=' + p2]);
      ex.push(['(C3) y el pie no nombra la A4C en ninguna forma',
        String(p2 || '').indexOf('A4C') < 0, 'pie=' + p2]);
      /* ── CONTROL NEGATIVO: las DOS ventanas declaradas en la misma vista ── */
      _vCon(_vistaA, () => { try { _simp.nombres[0] = 'a4c'; _simp.nombres[1] = 'a2c'; } catch (e) {} });
      repintar(_vistaA); await __t.l25Esp(360);
      const p3 = pieDe(pA);
      ex.push(['(D1) con las DOS ventanas declaradas no se afirma y sale el texto de siempre',
        ventDe(_vistaA) === null && tieneOracion(p3), 'vent=' + ventDe(_vistaA) + ' pie=' + p3]);
      /* ── CONTROL NEGATIVO 2: el valor por omision del volumen de la AI NO declara nada ── */
      _vCon(_vistaA, () => { try { _simp = null; _aivIniciar(); } catch (e) {} });
      repintar(_vistaA); await __t.l25Esp(360);
      ex.push(['(D2) el valor por omision del volumen de la AI no declara ninguna ventana',
        ventDe(_vistaA) === null,
        'vent=' + ventDe(_vistaA) + ' aiv.vent=' + (function () { try {
          return _vCon(_vistaA, () => (_aiv ? _aiv.vent : 'sin')); } catch (e) { return 'ERR'; } })()]);
      /* ── DOS VISTAS: la A en A4C y la B en A2C ── */
      _vCon(_vistaA, () => { try { _simpIniciar(); _simp.nombres[0] = 'a4c'; } catch (e) {} });
      try { if (!_vistaB && typeof _vNueva === 'function') {
        const cont = g('cine-vistas') || g('cine-ov');
        const VB = _vNueva('b-', 'B'); _vMontarPanel(cont, 'b-'); _vistaB = VB; _vCablear(VB);
        VB.datos = _vistaA.datos; _vActivarMedicion(VB);
      } } catch (e) {}
      await __t.l25Esp(560);
      ex.push(['DENOMINADOR: la segunda vista abrio', !!_vistaB, 'hayB=' + !!_vistaB]);
      if (_vistaB) {
        const pB = _vistaB.pfx || '';
        _vCon(_vistaB, () => { try { if (!_medOn) { const m = g(pB + 'cine-medir'); if (m) m.click(); } } catch (e) {} });
        await __t.l25Esp(300);
        _vCon(_vistaB, () => { try { if (_medHerr !== 'area') medHerramienta('area');
          _medCalib = { mmPorPx: 0.5, mmPorPxY: 0.5 };
          _medAreas.push(_medSello({ est: 'ai', pts: [{x:10,y:10},{x:90,y:10},{x:90,y:90},{x:10,y:90}],
            cm2: 20.25, clave: (typeof _medCuadroClave !== 'undefined') ? _medCuadroClave : null }));
          _simpIniciar(); _simp.nombres[0] = 'a2c'; } catch (e) {} });
        repintar(_vistaB); repintar(_vistaA);
        await __t.l25Esp(460);
        const pa = pieDe(pA), pb = pieDe(pB);
        ex.push(['(E1) con DOS vistas, la columna de la A4C dice la oracion',
          ventDe(_vistaA) === 'a4c' && tieneOracion(pa), 'vent=' + ventDe(_vistaA) + ' pie=' + pa]);
        ex.push(['(E2) y la columna de la A2C no la dice',
          ventDe(_vistaB) === 'a2c' && pb != null && !tieneOracion(pb),
          'vent=' + ventDe(_vistaB) + ' pie=' + pb]);
      }
      ex.push(['(F1) y el dueno unico de la ventana de una vista existe', hayDueno,
        'hay=' + (typeof window._medVentDeVista)]);
    } catch (e) { ex.push(['sin excepciones', false, String(e && e.message || e).slice(0, 150)]); }
    finally { window.toast = tOrig; try { cineCerrar(); } catch (e) {} }
    return { extra: ex };
  })();
"""))

# ══ TC-1150 - TAREA 3 (cierra L26-g) ════════════════════════════════════════════════════════
CASOS.append(("TC-1150",
 "Lote 27 (TAREA 3, cierra L26-g): los DOS cocientes del visor que faltaban coinciden con el "
 "campo de la app con las mismas entradas -- E/A y E/e- en cuatro escenas, con el anillo "
 "declarado en el rotulo; sin onda A ninguno de los dos publica E/A; y en BSE 2024 con un solo "
 "anillo la app no publica la celda y el visor si, con su anillo dicho, que es la diferencia "
 "que esa funcion declara a proposito",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const lim = x => __t.l25Lim(x);
    const tOrig = window.toast; window.toast = () => {};
    try {
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const pA = d.pfx;
      try { _vCon(_vistaA, () => { if (_medGrupo !== 'dop') medGrupoToggle('dop'); }); } catch (e) {}
      await __t.l25Esp(240);
      try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'mit') dopModo('mit'); }); } catch (e) {}
      await __t.l25Esp(300);
      ex.push(['DENOMINADOR: las tres celdas de la app existen',
        !!g('ea-val') && !!g('eprom-val') && !!g('ee-val'),
        'ea=' + !!g('ea-val') + ' eprom=' + !!g('eprom-val') + ' ee=' + !!g('ee-val')]);
      const caso1 = async (E, A, sep, lat) => {
        try { const S = _dopEstado(); S.mit.ondaE = E; S.mit.ondaA = A;
          S.mit.ePrimaSept = sep; S.mit.ePrimaLat = lat; } catch (e) {}
        try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
        __t.set('onda_e', E == null ? '' : String(E));
        __t.set('onda_a', A == null ? '' : String(A));
        __t.set('e_sep', sep == null ? '' : String(sep));
        __t.set('e_lat', lat == null ? '' : String(lat));
        try { if (typeof calcDiastol === 'function') calcDiastol(); } catch (e) {}
        await __t.l25Esp(360);
        let D = null; try { D = _dopDerivados(); } catch (e) {}
        return { visEA: (D && D.ea != null) ? D.ea.toFixed(2) : null,
          visEE: (D && D.ee != null) ? D.ee.toFixed(1) : null,
          cual: D ? D.epromCual : 'ERR',
          appEA: lim((g('ea-val') || {}).textContent) || null,
          appEE: lim((g('ee-val') || {}).textContent) || null,
          appEprom: lim((g('eprom-val') || {}).textContent) || null };
      };
      /* la escena de L26-g, textual: E 86, A 54, e- septal 6 / lateral 8 */
      const c1 = await caso1(86, 54, 6, 8);
      ex.push(['(A1) E/A y E/e- del visor COINCIDEN con el campo de la app: 1.59 y 12.3',
        c1.visEA === c1.appEA && c1.visEE === c1.appEE && c1.visEA === '1.59' && c1.visEE === '12.3',
        'visor ' + c1.visEA + '/' + c1.visEE + ' app ' + c1.appEA + '/' + c1.appEE]);
      const c2 = await caso1(86, 54, 6, null);
      ex.push(['(A2) con UN solo anillo septal coinciden en 14.3 y el visor declara cual uso',
        c2.visEE === c2.appEE && c2.visEE === '14.3' && c2.cual === 'sept',
        'visor ' + c2.visEE + ' app ' + c2.appEE + ' cual=' + c2.cual]);
      const c3 = await caso1(86, 54, null, 8);
      ex.push(['(A3) con UN solo anillo lateral coinciden en 10.8 y lo declara',
        c3.visEE === c3.appEE && c3.visEE === '10.8' && c3.cual === 'lat',
        'visor ' + c3.visEE + ' app ' + c3.appEE + ' cual=' + c3.cual]);
      const c4 = await caso1(93.7, 61.3, 5.9, 9.4);
      ex.push(['(A4) y con numeros que no dan redondo tambien: 1.53 y 12.2',
        c4.visEA === c4.appEA && c4.visEE === c4.appEE && c4.visEA === '1.53' && c4.visEE === '12.2',
        'visor ' + c4.visEA + '/' + c4.visEE + ' app ' + c4.appEA + '/' + c4.appEE]);
      /* CONTROL NEGATIVO: sin onda A no hay E/A en ninguno de los dos lados */
      const c5 = await caso1(86, null, 6, 8);
      ex.push(['(B1) CONTROL: sin onda A ninguno de los dos publica E/A',
        c5.visEA === null && (c5.appEA === null || c5.appEA.indexOf('1.') < 0),
        'visor=' + c5.visEA + ' app=' + c5.appEA]);
      /* LA DIFERENCIA DECLARADA: BSE 2024 publica la celda SOLO con los dos anillos */
      const alg = g('diast_algoritmo');
      ex.push(['DENOMINADOR: el selector de algoritmo de la diastolica existe', !!alg,
        'hay=' + !!alg]);
      if (alg) {
        alg.value = 'bse2024'; alg.dispatchEvent(new Event('change', { bubbles: true }));
        await __t.l25Esp(320);
        const b1 = await caso1(86, 54, 6, 8);
        ex.push(['(C1) en BSE 2024 con los DOS anillos los dos lados publican 12.3',
          b1.visEE === b1.appEE && b1.visEE === '12.3',
          'visor=' + b1.visEE + ' app=' + b1.appEE]);
        const b2 = await caso1(86, 54, 6, null);
        ex.push(['(C2) y con UN anillo la app no publica la celda y el visor si, con su anillo dicho',
          b2.visEE === '14.3' && b2.cual === 'sept' &&
          (b2.appEE === null || b2.appEE.indexOf('14') < 0),
          'visor=' + b2.visEE + ' (' + b2.cual + ') app=' + b2.appEE]);
        alg.value = 'ase2025'; alg.dispatchEvent(new Event('change', { bubbles: true }));
        await __t.l25Esp(260);
      }
    } catch (e) { ex.push(['sin excepciones', false, String(e && e.message || e).slice(0, 150)]); }
    finally { window.toast = tOrig; try { cineCerrar(); } catch (e) {} }
    return { extra: ex };
  })();
"""))

# ══════════════════════════════════════════════════════════════════════════════════════════
# PARCHES de los TRES casos adaptados
# ══════════════════════════════════════════════════════════════════════════════════════════
PARCHES = []

# TC-262
PARCHES.append((
"""        ['y la PmAD del FORMULARIO manda sobre la del visor, sin la palabra provisoria',
          psapApp.pad === 8 && psapApp.fuente === 'app' && psapApp.rotulo === 'PSAP (PmAD 8)' &&
          psapApp.pmadFila === 'PmAD (VCI)',
          'pad=' + psapApp.pad + ' rot=' + psapApp.rotulo + ' pmadFila=' + psapApp.pmadFila],""",
"""        /* ADAPTADO 2026-12-07 (lote 27, TAREA 1): LA CONDICION SE INVIERTE Y QUEDA MAS FUERTE.
           Decia que la PmAD del FORMULARIO manda sobre la del visor, y desde la decision del
           medico del 07/12 es al revés: con una VCI medida en el visor manda ESA, y si el informe
           tiene otra la fila lo dice abajo. Antes bastaba con que el visor repitiera el numero del
           formulario -que es justo el defecto reportado: el visor mostraba 22 mm y publicaba la
           presion de los 10 mm del informe-; ahora se exige que la cuenta salga de la VCI DEL
           VISOR, que el rotulo lo diga y que la del informe quede dicha, sin perderla. */
        ['la VCI DEL VISOR manda sobre la PmAD del formulario, y la fila dice la del informe',
          psapApp.pad === 15 && psapApp.fuente === 'visor' &&
          psapApp.rotulo === 'PSAP (PmAD 15 provisoria)' &&
          psapApp.pmadFila === 'PmAD (VCI) provisoria' &&
          psapApp.enApp === 8 && psapApp.difiere === true,
          'pad=' + psapApp.pad + ' rot=' + psapApp.rotulo + ' pmadFila=' + psapApp.pmadFila +
          ' enApp=' + psapApp.enApp + ' difiere=' + psapApp.difiere],"""))

PARCHES.append((
"""        return { fila: rot != null, rotulo: rot, pmadFila: pf,
                 pad: D.padPsap, fuente: D.padPsapFuente, psap: D.psap, estim: estim,
                 gradMas: (D.gradIt != null && D.padPsap != null) ? (D.gradIt + D.padPsap) : null };""",
"""        return { fila: rot != null, rotulo: rot, pmadFila: pf,
                 pad: D.padPsap, fuente: D.padPsapFuente, psap: D.psap, estim: estim,
                 /* LOTE 27: lo que el informe tiene, y si lo que se muestra es ese mismo numero */
                 enApp: D.padPsapApp, difiere: D.padPsapDifiere, prov: D.padPsapProv,
                 gradMas: (D.gradIt != null && D.padPsap != null) ? (D.gradIt + D.padPsap) : null };"""))

# TC-250
PARCHES.append((
"""      R.filaDicePmad = cajon.textContent.indexOf('PSAP (PmAD 15 provisoria)') > -1;
      __t.set('pmad', '9'); _dopRender(); await esperar(140);
      R.filaDiceApp = cajon.textContent.indexOf('PSAP (PmAD 9)') > -1 &&
                      cajon.textContent.indexOf('PSAP (PmAD 9 provisoria)') < 0;
      R.appManda = _dopDerivados().padPsap === 9 && _dopDerivados().padPsapFuente === 'app';""",
"""      R.filaDicePmad = cajon.textContent.indexOf('PSAP (PmAD 15 provisoria)') > -1;
      /* ADAPTADO 2026-12-07 (lote 27, TAREA 1): LAS DOS CONDICIONES SE INVIERTEN Y QUEDAN MAS
         FUERTES. Con la VCI del visor en 25 mm y colapso <50 la regla da 15, asi que una PmAD de
         9 en el formulario YA NO manda: el visor publica SU numero y la fila dice el del informe
         debajo. Antes esto exigia que el visor repitiera el 9 -el defecto que el medico reporto-;
         ahora exige que publique 15, que lo marque provisoria y que el 9 quede dicho y no
         perdido. */
      __t.set('pmad', '9'); _dopRender(); await esperar(140);
      R.filaDiceApp = cajon.textContent.indexOf('PSAP (PmAD 15 provisoria)') > -1 &&
                      cajon.textContent.indexOf('PSAP (PmAD 9)') < 0;
      R.filaDiceElDelInforme = cajon.textContent.indexOf('en la app: 9') > -1;
      R.appManda = _dopDerivados().padPsap === 15 && _dopDerivados().padPsapFuente === 'visor' &&
                   _dopDerivados().padPsapApp === 9 && _dopDerivados().padPsapDifiere === true;"""))

PARCHES.append((
"""      ['con la PmAD del formulario manda esa y no dice provisoria',
        R.filaDiceApp && R.appManda, 'fila=' + R.filaDiceApp + ' manda=' + R.appManda],""",
"""      ['la VCI del visor manda sobre la PmAD del formulario, y la del informe queda DICHA',
        R.filaDiceApp && R.appManda && R.filaDiceElDelInforme,
        'fila=' + R.filaDiceApp + ' manda=' + R.appManda + ' dice=' + R.filaDiceElDelInforme],"""))

# TC-1140
PARCHES.append((
"""      ex.push(['(E1) con la VCI en el formulario manda el informe, aunque el visor tenga otra',
        D2.padPsap === 15 && D2.padPsapFuente === 'app',
        'padPsap=' + D2.padPsap + ' fuente=' + D2.padPsapFuente]);
      ex.push(['(E2) y la fila deja de decir provisoria',
        !/provisoria/.test(__t.l25FilaPSAP() || ''), __t.l25FilaPSAP()]);""",
"""      /* ADAPTADO 2026-12-07 (lote 27, TAREA 1): (E1) y (E2) SE INVIERTEN. Decian que con la VCI
         en el formulario manda el informe «aunque el visor tenga otra», y eso es exactamente el
         defecto que el medico reporto el 07/12: el visor mide 19,4 mm y publicaba la presion de
         los 25 mm del formulario. Desde su decision manda la VCI del visor -8 mmHg con 19,4 mm y
         >50- y la del informe se DICE en la fila. Quedan mas fuertes: antes alcanzaba con que el
         visor repitiera el numero ajeno, ahora se exige que publique el propio, que lo marque y
         que el del informe no se pierda. */
      ex.push(['(E1) con otra VCI en el formulario manda la DEL VISOR, con la funcion de la app',
        D2.padPsap === 8 && D2.padPsapFuente === 'visor' && D2.padPsapApp === 15,
        'padPsap=' + D2.padPsap + ' fuente=' + D2.padPsapFuente + ' enApp=' + D2.padPsapApp]);
      ex.push(['(E2) y la fila sigue diciendo provisoria, porque ese no es el numero del informe',
        /provisoria/.test(__t.l25FilaPSAP() || '') && D2.padPsapProv === true,
        __t.l25FilaPSAP()]);
      ex.push(['(E3) y la fila de la PmAD dice ABAJO la del informe, sin perderla',
        String(__t.l25Celda('PmAD (VCI)') || '').indexOf('en la app: 15') > 0,
        __t.l25Celda('PmAD (VCI)')]);"""))

PARCHES.append((
"""      ex.push(['(F1) la fila de la PmAD y la de la PSAP publican el MISMO numero',
        ps.length >= 2 && ps.every(x => x.indexOf('15') >= 0), JSON.stringify(ps)]);""",
"""      /* ADAPTADO 2026-12-07 (lote 27): la condicion comparaba el TEXTO CRUDO de las dos filas
         buscando el mismo numero, y desde la TAREA 1 la fila de la PmAD lleva ademas la nota
         «en la app: 15» -- o sea que el texto trae DOS numeros y la comparacion de cadenas se
         rompia sobre un producto correcto. Queda MAS FUERTE: se compara el valor que cada fila
         PUBLICA, que es lo que esta condicion siempre quiso medir -que haya una sola PmAD en el
         visor- y ya no depende de que la fila no diga nada mas. */
      const unaPmad = (function () {
        const D9 = _dopDerivados();
        const rotP = ps.filter(x => x.indexOf('PSAP') === 0)[0] || '';
        const rotM = ps.filter(x => x.indexOf('PmAD') === 0)[0] || '';
        return ps.length >= 2 && D9.padPsap != null &&
               rotP.indexOf('PmAD ' + D9.padPsap + ' ') >= 0 &&
               rotM.indexOf('PmAD (VCI)') === 0 &&
               rotM.indexOf(String(D9.padPsap) + 'mmHg') > 0;
      })();
      ex.push(['(F1) la fila de la PmAD y la de la PSAP publican el MISMO numero',
        unaPmad, JSON.stringify(ps)]);"""))

PARCHES.append((
"""      ex.push(['(G1) la PSAP del visor es IGUAL a la del informe',
        visR != null && campo !== '' && Math.abs(Number(visR) - parseFloat(campo)) < 0.51,
        'visor=' + visR + ' informe=' + campo]);""",
"""      /* ADAPTADO 2026-12-07 (lote 27, TAREA 1): LA CONDICION PEDIA IGUALDAD SIEMPRE, incluso
         sobre insumos DISTINTOS -- la escena deja 19,4 mm en el visor y 25 en el formulario, y
         exigir que las dos PSAP coincidan ahi es exigir que el visor publique la presion de una
         VCI que no es la que se ve, que es el defecto reportado. Se parte en DOS y queda mas
         fuerte: con las dos VCI IGUALES las PSAP tienen que coincidir -lo que la condicion vieja
         queria garantizar- y con VCI distintas la fila tiene que DECIRLO en vez de callarse. */
      ex.push(['(G1) con VCI distintas la PSAP del visor es la SUYA y la fila lo dice',
        visR != null && campo !== '' && Math.abs(Number(visR) - parseFloat(campo)) > 0.5 &&
        /provisoria/.test(__t.l25FilaPSAP() || '') &&
        String(__t.l25FilaPSAP() || '').indexOf('en la app: ' + campo) > 0,
        'visor=' + visR + ' informe=' + campo + ' fila=' + __t.l25FilaPSAP()]);
      /* y con la MISMA VCI en los dos lados, iguales: es la mitad que importaba */
      __t.set('vci_diam', '19.4');
      await esp(420);
      try { _dopRender(); } catch (e) {}
      await esp(320);
      const D4b = _dopDerivados();
      const campo2 = String((g('psap_calc') || {}).value || '');
      const visR2 = (D4b.psap == null) ? null : Number(D4b.psap).toFixed(0);
      ex.push(['(G2) y con la MISMA VCI en los dos lados las dos PSAP son IGUALES, sin aviso',
        visR2 != null && campo2 !== '' && Math.abs(Number(visR2) - parseFloat(campo2)) < 0.51 &&
        !/provisoria/.test(__t.l25FilaPSAP() || '') && D4b.padPsapDifiere === false,
        'visor=' + visR2 + ' informe=' + campo2 + ' fila=' + __t.l25FilaPSAP()]);"""))


def guardia(nom, txt):
    mal = []
    if chr(96) in txt: mal.append('ACENTO GRAVE')
    if chr(92) in txt: mal.append('BARRA INVERTIDA')
    if mal:
        print('ABORTA - ' + nom + ': ' + ', '.join(mal))
        for i, l in enumerate(txt.split(chr(10)), 1):
            if chr(96) in l or chr(92) in l: print('   linea %d: %s' % (i, l[:110]))
        return False
    return True

ok = True
for nom, desc, cuerpo in CASOS:
    if not guardia(nom, cuerpo): ok = False
    if not guardia(nom + ' (desc)', desc): ok = False
for i, (a, b) in enumerate(PARCHES):
    if not guardia('parche %d (viejo)' % i, a): ok = False
    if not guardia('parche %d (nuevo)' % i, b): ok = False
if not ok:
    sys.exit('GUARDIAN: no se escribio nada.')

s = io.open(P, encoding='utf-8').read()

# 1) los parches
for i, (a, b) in enumerate(PARCHES):
    if a not in s:
        sys.exit('PARCHE %d: no se encontro el texto viejo. No se escribio nada.' % i)
    if s.count(a) != 1:
        sys.exit('PARCHE %d: aparece %d veces. No se escribio nada.' % (i, s.count(a)))
    s = s.replace(a, b, 1)

# 2) los casos nuevos, antes del ancla
if ANCLA not in s: sys.exit('ANCLA no encontrada. No se escribio nada.')
bloque = ''
B = chr(96)
for nom, desc, cuerpo in CASOS:
    bloque += "caso('" + nom + "', '" + desc.replace("'", "\\'") + "', " + B + cuerpo + B + ");\n\n"
s = s.replace(ANCLA, bloque + ANCLA, 1)

io.open(P, 'w', encoding='utf-8').write(s)
print('escritos %d casos nuevos y %d parches' % (len(CASOS), len(PARCHES)))
