#!/usr/bin/env python3
"""Lote 26 - inserta los SEIS casos nuevos (TC-1142 a TC-1147) en scripts/test_clinico.mjs.

GUARDIAN: aborta ANTES de escribir si algun cuerpo trae un acento grave -- el cuerpo de un caso
es un template literal, asi que un backtick cierra la cadena y el archivo deja de parsear con un
SyntaxError que apunta decenas de lineas ANTES del culpable. Es la trampa que esta casa paga
desde cuarenta y cinco tandas.
"""
import io, re, sys

P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"

CASOS = []

# ══ TC-1142 - TAREA 1 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1142",
 "Lote 26 (TAREA 1): el circulo del area de la AI CARGA el valor al informe -- con el volumen de "
 "la AI medido y sin area trazada a mano, la fila muestra el area del trazo de la A4C y el CLIC "
 "REAL sobre su circulo deja el campo ai_area con el numero mostrado y el circulo VERDE; el "
 "valor sale del MISMO dueno que dibuja la fila; abrir el visor NO mueve el grado de la IM y el "
 "area trazada a mano GANA sobre el aporte",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
    const tOrig = window.toast; window.toast = () => {};
    try {
      if (typeof window._medAreaDeEst !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el dueno unico del area por estructura', false, 'no existe _medAreaDeEst']] };
      /* una insuficiencia mitral sembrada: es el denominador del voto jet/AI */
      __t.set('im_jet_area', '7.5');
      await __t.l25Esp(200);
      const imAntes = vv('im_grado');
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const pA = d.pfx;
      /* (A) ABRIR EL VISOR NO MUEVE EL VOTO DE LA IM -- control: el area no se escribe sola */
      ex.push(['(A1) abrir el visor no mueve el grado de la IM ni escribe ai_area',
        vv('im_grado') === imAntes && String(vv('ai_area') || '') === '',
        'grado ' + imAntes + ' -> ' + vv('im_grado') + ' · ai_area=' + vv('ai_area')]);
      /* el volumen de la AI, ventana A4C */
      __t.l25Herr(pA, 'aivol'); await __t.l25Esp(300);
      try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
      await __t.l25Esp(180);
      await __t.l25Trazar(pA, __t.l25Tri(175, 200));
      try { _vCon(_vistaA, () => medAivConfirmar()); } catch (e) {}
      await __t.l25Esp(320);
      const aporte = (typeof _aivAreaDeA4C === 'function') ? _aivAreaDeA4C() : null;
      ex.push(['DENOMINADOR: el trazo de la A4C quedo y aporta un area',
        aporte != null && aporte > 0, 'aporte=' + aporte]);
      if (aporte == null) { window.toast = tOrig; return { extra: ex }; }
      /* (B) UN SOLO DUENO: lo que la fila muestra y lo que el circulo lee son el MISMO numero */
      __t.l25Herr(pA, 'area'); await __t.l25Esp(380);
      const delDueno = _medAreaDeEst('ai');
      const delCirculo = (typeof _medCircValDe === 'function') ? _medCircValDe('area.ai') : null;
      ex.push(['(B1) el circulo lee el MISMO valor que el dueno de la fila',
        delCirculo != null && delDueno != null && Math.abs(delCirculo - delDueno) < 1e-9,
        'dueno=' + delDueno + ' circulo=' + delCirculo]);
      const est = (typeof _medCircEstado === 'function') ? _medCircEstado('area.ai', delCirculo) : null;
      ex.push(['(B2) el estado del circulo es «cargar» y no «vacio»',
        !!est && est.caso === 'cargar', 'caso=' + (est ? est.caso : 'null')]);
      /* (C) EL GESTO REAL */
      const b = document.querySelector('[data-med-circ="area.ai"]');
      ex.push(['DENOMINADOR: la fila del area de la AI tiene su circulo', !!b,
        b ? 'aria=' + b.getAttribute('aria-pressed') : 'sin boton']);
      if (!b) { window.toast = tOrig; return { extra: ex }; }
      ex.push(['(C1) el circulo nace ROJO', b.getAttribute('aria-pressed') === 'false',
        'aria=' + b.getAttribute('aria-pressed')]);
      b.click(); await __t.l25Esp(520);
      const campo = vv('ai_area');
      const b2 = document.querySelector('[data-med-circ="area.ai"]');
      ex.push(['(C2) el CLIC REAL carga el area al campo ai_area del informe',
        campo != null && campo !== '' && Math.abs(parseFloat(campo) - delDueno) < 0.02,
        'ai_area=' + campo + ' esperado~' + (delDueno != null ? delDueno.toFixed(2) : '?')]);
      ex.push(['(C3) y el circulo queda VERDE',
        !!b2 && b2.getAttribute('aria-pressed') === 'true',
        'aria=' + (b2 ? b2.getAttribute('aria-pressed') : 'sin boton')]);
      ex.push(['(C4) el grado de la IM cambia SOLO al cargar el area, no antes',
        vv('im_grado') !== imAntes, 'grado ' + imAntes + ' -> ' + vv('im_grado')]);
      /* (D) CONTROL NEGATIVO: un area TRAZADA a mano gana sobre el aporte */
      try { _vCon(_vistaA, () => medAreaEstructura('ai')); } catch (e) {}
      await __t.l25Esp(200);
      await __t.l25Trazar(pA, __t.l25Tri(120, 140));
      await __t.l25Esp(360);
      const trazada = (function () { let v = null;
        (_medAreas || []).forEach(a => { if (a && a.est === 'ai' && a.cm2 != null) v = a.cm2; });
        return v; })();
      const publicado = _medAreaDeEst('ai');
      ex.push(['(D1) CONTROL: el area trazada a mano GANA sobre el aporte del trazo del volumen',
        trazada != null && publicado != null && Math.abs(publicado - trazada) < 1e-9 &&
        Math.abs(publicado - aporte) > 0.01,
        'trazada=' + trazada + ' publicado=' + publicado + ' aporte=' + aporte]);
    } catch (e) { ex.push(['el caso corrio sin excepcion', false, String(e && e.message || e).slice(0, 130)]); }
    window.toast = tOrig;
    return { extra: ex };
  })();
"""))

# ══ TC-1143 - TAREA 2 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1143",
 "Lote 26 (TAREA 2): una tabla a la vez por grupo -- el dueno _medResHerrDeVista contesta por "
 "la herramienta de SU vista, el biplano usa el MISMO dueno que su panel hermano, y con dos "
 "vistas montadas la fila del Simpson sale en la columna de la vista que esta en Simpson y NO en "
 "la que esta en Distancia; los datos se conservan al cambiar de herramienta y volver",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
      const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const tOrig = window.toast; window.toast = () => {};
    try {
      if (typeof window._medResHerrDeVista !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el dueno de la compuerta por vista', false, 'no existe _medResHerrDeVista']] };
      /* (A) EL DUENO, con vistas construidas: contesta por la herramienta de SU vista */
      const VS = { medHerr: 'simpson', simp: null }, VA = { medHerr: 'area', simp: null };
      const VD2 = { medHerr: 'dist', simp: null }, VP = { medHerr: 'dist', simp: { pendiente: 1 } };
      ex.push(['(A1) la fila del Simpson sale con Simpson en SU vista y no con otra herramienta',
        _medResHerrDeVista('cine-simp-fila', VS) === true &&
        _medResHerrDeVista('cine-simp-fila', VA) === false &&
        _medResHerrDeVista('cine-simp-fila', VD2) === false,
        'simpson=' + _medResHerrDeVista('cine-simp-fila', VS) + ' area=' +
        _medResHerrDeVista('cine-simp-fila', VA) + ' dist=' + _medResHerrDeVista('cine-simp-fila', VD2)]);
      ex.push(['(A2) un trazado PENDIENTE cuenta como Simpson',
        _medResHerrDeVista('cine-simp-fila', VP) === true, String(_medResHerrDeVista('cine-simp-fila', VP))]);
      ex.push(['(A3) la fila del volumen de la AI, lo mismo con su propia herramienta',
        _medResHerrDeVista('cine-aiv-fila', { medHerr: 'aivol' }) === true &&
        _medResHerrDeVista('cine-aiv-fila', VS) === false,
        'aivol=' + _medResHerrDeVista('cine-aiv-fila', { medHerr: 'aivol' })]);
      ex.push(['(A4) CONTROL: un nodo que no esta en el registro NO se bloquea',
        _medResHerrDeVista('cine-cualquier-otro', VD2) === true, 'otro=' +
        _medResHerrDeVista('cine-cualquier-otro', VD2)]);
      ex.push(['(A5) y sin vista la respuesta es NO -- falla cerrado',
        _medResHerrDeVista('cine-simp-fila', null) === false, String(_medResHerrDeVista('cine-simp-fila', null))]);
      /* (B) EL BIPLANO usa el MISMO dueno que su panel hermano */
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) { window.toast = tOrig; return { extra: ex }; }
      const pA = d.pfx;
      const s = await __t.l25Simpson(pA, 'a4c', [[150, 190], [110, 170]]);
      ex.push(['DENOMINADOR: el Simpson quedo medido en la vista A', !!(s && s.ok !== false),
        'simp=' + JSON.stringify(s).slice(0, 70)]);
      __t.l25Herr(pA, 'simpson'); await __t.l25Esp(420);
      try { _simpUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
      await __t.l25Esp(320);
      const panelConSimpson = vis(g('cine-simp-uni'));
      const filasConSimpson = (g('cine-simp-uni') || {}).textContent || '';
      ex.push(['(B1) con Simpson elegido su panel se ve', panelConSimpson, 'vis=' + panelConSimpson]);
      /* se cambia a Area: el panel del Simpson se esconde */
      __t.l25Herr(pA, 'area'); await __t.l25Esp(420);
      try { _simpUniPintar(); _vBiplanoPintar(); _aivUniPintar(); _vSlotSync(); } catch (e) {}
      await __t.l25Esp(320);
      ex.push(['(B2) con Area elegida NO se ve el panel del Simpson ni el biplano ni el de la AI',
        !vis(g('cine-simp-uni')) && !vis(g('cine-biplano')) && !vis(g('cine-aiv-uni')),
        'simp=' + vis(g('cine-simp-uni')) + ' bip=' + vis(g('cine-biplano')) +
        ' aiv=' + vis(g('cine-aiv-uni'))]);
      /* (C) LOS DATOS SE CONSERVAN: se vuelve a Simpson y la tabla reaparece IGUAL */
      __t.l25Herr(pA, 'simpson'); await __t.l25Esp(420);
      try { _simpUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
      await __t.l25Esp(320);
      const filasVuelta = (g('cine-simp-uni') || {}).textContent || '';
      ex.push(['(C1) al volver a Simpson la tabla reaparece con los MISMOS datos',
        vis(g('cine-simp-uni')) && filasVuelta === filasConSimpson && filasVuelta.length > 10,
        'largo=' + filasVuelta.length + ' iguales=' + (filasVuelta === filasConSimpson)]);
      /* (D) DOS VISTAS montadas a mano: cada columna segun SU herramienta */
      const cont = g('cine-paneles');
      if (!_vistaB && cont && typeof _vNueva === 'function') {
        try { const VB = _vNueva('b-', 'B'); _vMontarPanel(cont, 'b-'); _vistaB = VB; _vCablear(VB); } catch (e) {}
      }
      await __t.l25Esp(300);
      ex.push(['DENOMINADOR: la vista B se monto', !!_vistaB, 'vistaB=' + !!_vistaB]);
      if (_vistaB) {
        const pB = _vistaB.pfx;
        try { const c = g('cine-paneles');
          if (c) { c.style.setProperty('flex-direction', 'row', 'important');
            Array.prototype.forEach.call(c.children, x => x.style.setProperty('display', 'flex', 'important')); } } catch (e) {}
        __t.l25Herr(pA, 'simpson'); __t.l25Herr(pB, 'dist');
        await __t.l25Esp(460);
        try { _simpUniPintar(); _vBiplanoPintar(); _vSlotSync(); } catch (e) {}
        await __t.l25Esp(360);
        const unica = (typeof _medResVistaUnica === 'function') ? _medResVistaUnica() : null;
        const fA = g(pA + 'cine-simp-fila'), fB = g(pB + 'cine-simp-fila');
        ex.push(['(D1) con la A en Simpson y la B en Distancia, la fila sale SOLO en la columna de la A',
          !unica ? (!!fA && !fB) : true,
          'unica=' + !!unica + ' filaA=' + !!fA + ' filaB=' + !!fB]);
      }
    } catch (e) { ex.push(['el caso corrio sin excepcion', false, String(e && e.message || e).slice(0, 130)]); }
    window.toast = tOrig;
    return { extra: ex };
  })();
"""))

# ══ TC-1144 - TAREA 3 ═══════════════════════════════════════════════════════════════════════
CASOS.append(("TC-1144",
 "Lote 26 (TAREA 3): el area de la AI vive en la columna de SU vista -- el dueno del valor acota "
 "el APORTE con el prefijo de la vista y devuelve null para la otra, mientras el CIRCULO -que lo "
 "llama sin prefijo- sigue encontrandolo; con una sola vista la fila y el texto salen igual que "
 "antes, y un area trazada a mano en otra vista NO se mezcla",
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
      if (typeof window._medAreaDeEst !== 'function' || _medAreaDeEst.length < 2)
        return { extra: [['DENOMINADOR: el dueno del area acepta el prefijo de la vista', false,
          'aridad=' + (typeof _medAreaDeEst === 'function' ? _medAreaDeEst.length : 'sin funcion')]] };
      const d = await __t.l25Visor();
      ex.push(['DENOMINADOR: el visor abrio con la medicion prendida', d.ok, d.diag]);
      if (!d.ok) { window.toast = tOrig; return { extra: ex }; }
      const pA = d.pfx;
      __t.l25Herr(pA, 'aivol'); await __t.l25Esp(300);
      try { _vCon(_vistaA, () => medAivVentana('a4c')); } catch (e) {}
      await __t.l25Esp(180);
      await __t.l25Trazar(pA, __t.l25Tri(175, 200));
      try { _vCon(_vistaA, () => medAivConfirmar()); } catch (e) {}
      await __t.l25Esp(340);
      const u = (typeof _aivUbicar === 'function') ? _aivUbicar('a4c') : null;
      ex.push(['DENOMINADOR: el trazo de la A4C quedo, y en la vista A',
        !!u && !!u.V && (u.V.pfx === pA), 'vista=' + (u && u.V ? u.V.pfx : 'sin trazo')]);
      if (!u) { window.toast = tOrig; return { extra: ex }; }
      /* (A) EL APORTE SE ACOTA POR PREFIJO */
      const conA = _medAreaDeEst('ai', pA);
      const conOtro = _medAreaDeEst('ai', 'z-');
      const sinPfx = _medAreaDeEst('ai');
      ex.push(['(A1) con el prefijo de la vista del trazo el dueno publica el aporte',
        conA != null && conA > 0, 'conA=' + conA]);
      ex.push(['(A2) con el prefijo de OTRA vista devuelve null -- la fila no sale ahi',
        conOtro === null, 'conOtro=' + conOtro]);
      ex.push(['(A3) y SIN prefijo lo sigue encontrando: el circulo no depende de la columna',
        sinPfx != null && conA != null && Math.abs(sinPfx - conA) < 1e-9,
        'sinPfx=' + sinPfx]);
      ex.push(['(A4) el CIRCULO lo lee por ese camino',
        (function () { const v = _medCircValDe('area.ai');
          return v != null && Math.abs(v - sinPfx) < 1e-9; })(),
        'circulo=' + _medCircValDe('area.ai')]);
      /* (B) CON UNA SOLA VISTA la fila y el texto salen IGUAL que antes */
      const bAiv = lim((g(pA + 'cine-med-barra') || {}).textContent || '');
      ex.push(['(B1) el texto «El mismo trazo de la A4C» sale en la columna de su vista',
        bAiv.indexOf('El mismo trazo') >= 0, 'frag=' + bAiv.slice(0, 60)]);
      ex.push(['(B2) y sale UNA sola vez en todo el visor',
        (function () { let n = 0;
          document.querySelectorAll('[id$="cine-med-barra"]').forEach(x => {
            if (lim(x.textContent || '').indexOf('El mismo trazo') >= 0) n++; });
          return n === 1; })(),
        'cuantas=' + (function () { let n = 0;
          document.querySelectorAll('[id$="cine-med-barra"]').forEach(x => {
            if (lim(x.textContent || '').indexOf('El mismo trazo') >= 0) n++; }); return n; })()]);
      __t.l25Herr(pA, 'area'); await __t.l25Esp(400);
      const bArea = lim((g(pA + 'cine-med-barra') || {}).textContent || '');
      ex.push(['(B3) la fila «Area de AI» sale en la columna de su vista',
        bArea.indexOf('rea de AI') >= 0, 'frag=' + bArea.slice(0, 80)]);
      /* (C) CONTROL NEGATIVO: con un area TRAZADA a mano el texto del aporte NO sale */
      try { _vCon(_vistaA, () => medAreaEstructura('ai')); } catch (e) {}
      await __t.l25Esp(200);
      await __t.l25Trazar(pA, __t.l25Tri(120, 140));
      await __t.l25Esp(320);
      __t.l25Herr(pA, 'aivol'); await __t.l25Esp(420);
      const bAiv2 = lim((g(pA + 'cine-med-barra') || {}).textContent || '');
      ex.push(['(C1) CONTROL: con un area trazada a mano el texto del aporte YA NO sale -- la fila publica la trazada',
        bAiv2.indexOf('El mismo trazo') < 0, 'frag=' + bAiv2.slice(0, 70)]);
    } catch (e) { ex.push(['el caso corrio sin excepcion', false, String(e && e.message || e).slice(0, 130)]); }
    window.toast = tOrig;
    return { extra: ex };
  })();
"""))

TXT = io.open(P, encoding='utf-8').read()

# ── GUARDIAN: dos por caso, y aborta ANTES de escribir ────────────────────────────────────
GRAVE = chr(96)
malos = [n for n, _, c in CASOS if GRAVE in c]
if malos:
    print('ABORTA: acento grave en el cuerpo de', malos); sys.exit(1)
for n, t, c in CASOS:
    if GRAVE in t:
        print('ABORTA: acento grave en el titulo de', n); sys.exit(1)
    if ('TC-' + n.split('-')[1]) and ("caso('" + n + "'") in TXT:
        print('ABORTA: el caso', n, 'ya esta en el archivo'); sys.exit(1)

assert TXT.count(ANCLA) == 1, 'ancla no unica'
bloque = ''
for n, t, c in CASOS:
    bloque += "caso('" + n + "', '" + t.replace("'", "\\'") + "', " + GRAVE + c + GRAVE + ");\n\n"
TXT = TXT.replace(ANCLA, bloque + ANCLA, 1)
io.open(P, 'w', encoding='utf-8').write(TXT)
print('INSERTADOS:', ', '.join(n for n, _, _ in CASOS))
