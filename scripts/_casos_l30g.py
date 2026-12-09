#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Lote 30 - inserta los casos nuevos (TC-1170 a TC-1174). MISMO GUARDIAN.

Aborta ANTES de escribir si algun cuerpo trae un acento grave o una barra invertida: el cuerpo
de un caso es un template literal, asi que un backtick cierra la cadena y el archivo deja de
parsear con un SyntaxError que apunta decenas de lineas ANTES del culpable, y una barra
invertida no sobrevive a la escritura. L26-h lo dejo como regla: todo lo que entra al cuerpo de
un caso pasa por aca.
"""
import io, sys, subprocess

P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1160',"
CASOS = []


def C(cid, nom, cuerpo):
    CASOS.append((cid, nom, cuerpo))


# ══════════════════════════════════════════════════════════════════════════════════════════
C('TC-1170',
  'Lote 30 (TAREA 2): las SIETE filas nuevas de la tricuspide con el GESTO REAL -- la matriz '
  'herramienta x estructura x (medir / escribir a mano / x / Limpiar / cambiar de boton y '
  'volver), la conversion a cm-por-s en el borde, el par de cada fila con su campo del informe '
  'y el circulo que lo carga',
  r"""
  return (async () => {
  const ex = [];
  const EL = (id) => document.getElementById(id) || null;
  const lim = (x) => __t.l25Lim(x);
  const esp = (ms) => __t.l25Esp(ms);
  const NUEVAS = ['tri.ondaE', 'tri.ondaA', 'tri.ePrimaLat', 'tri.vtiIt',
                  'tri.vc', 'tri.pisa', 'tri.vmaxAlias'];
  const ESPERA = {
    'tri.ondaE':      { rot: 'Onda E tricuspídea',             campo: 'dt_onda_e',   uni: 'cm/s', herr: 'vel', dec: 1 },
    'tri.ondaA':      { rot: 'Onda A tricuspídea',             campo: 'dt_onda_a',   uni: 'cm/s', herr: 'vel', dec: 1 },
    'tri.ePrimaLat':  { rot: 'anular lateral tricuspídeo',     campo: 'dt_eprime_lat', uni: 'cm/s', herr: 'vel', dec: 1 },
    'tri.vtiIt':      { rot: 'VTI IT',                         campo: 'it_vti',      uni: 'cm',   herr: 'vti', dec: 1 },
    'tri.vc':         { rot: 'Vena contracta',                 campo: 'it_vc',       uni: 'mm',   herr: null,  dec: 1 },
    'tri.pisa':       { rot: 'Radio PISA IT',                  campo: 'it_pisa_r',   uni: 'mm',   herr: null,  dec: 1 },
    'tri.vmaxAlias':  { rot: 'Valiasing IT',                   campo: 'it_pisa_val', uni: 'cm/s', herr: null,  dec: 0 }
  };
  const pOrig = window.prompt;
  try {
  /* ── (D) DENOMINADOR: sin el visor abierto y calibrado esto no prueba nada ── */
  const V = await __t.l29Visor();
  ex.push(['(D1) DENOMINADOR: el visor abre con un trazo espectral declarado y calibrado',
    !!V && V.ok === true, JSON.stringify(V)]);
  if (!V || !V.ok) return { extra: ex };
  const pfx = V.pfx;
  __t.l25Herr(pfx, 'vel');
  await esp(260);
  const modo = await __t.l28AbrirDop(pfx, 'tri');
  ex.push(['(D2) DENOMINADOR: la tricuspide queda abierta por el gesto de sus botones',
    modo === 'tri', 'modo=' + modo]);

  const filas = () => {
    const c = EL('dop-cajon'); if (!c) return [];
    const o = [];
    c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
      const td = tr.querySelectorAll('td');
      if (td.length < 3) return;
      const rot = lim(td[0].textContent); if (!rot) return;
      o.push({ rot: rot, val: lim(td[1].textContent),
               medir: !!tr.querySelector('[data-dop-armar]'),
               equis: !!tr.querySelector('[data-dop-borrar]'),
               corr: !!tr.querySelector('[data-dop-corr]'),
               circ: !!tr.querySelector('[data-med-circ]') });
    });
    return o;
  };
  const filaDe = (k) => {
    const pat = ESPERA[k].rot;
    return filas().filter(f => f.rot.indexOf(pat) >= 0)[0] || null;
  };
  const trDe = (k) => {
    const c = EL('dop-cajon'); if (!c) return null;
    let r = null;
    c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
      if (lim(tr.textContent).indexOf(ESPERA[k].rot) >= 0 && !r) r = tr; });
    return r;
  };

  /* ── (A) LAS SIETE EXISTEN, CON SU ROTULO, SU UNIDAD Y SU CAMPO ── */
  const faltan = NUEVAS.filter(k => !filaDe(k));
  ex.push(['(A1) las SIETE filas nuevas estan en la tabla de la tricuspide',
    faltan.length === 0, 'faltan: ' + (faltan.join(', ') || 'ninguna')]);
  const malRot = NUEVAS.filter(k => { const f = filaDe(k);
    return !f || f.rot.indexOf(ESPERA[k].rot) < 0; });
  ex.push(['(A2) cada rotulo es el del campo del informe, palabra por palabra',
    malRot.length === 0, 'mal: ' + (malRot.join(', ') || 'ninguno') + ' · ' +
      NUEVAS.map(k => (filaDe(k) || {}).rot).join(' | ')]);
  /* (!) LA UNIDAD SE COMPARA, Y ESTE HUECO LO ENCONTRO EL BARRIDO: la mutacion que cambia la
     unidad de la vena contracta tricuspidea de mm a cm SOBREVIVIO, porque este caso tenia la
     unidad esperada escrita en su tabla y no la miraba. La unidad es lo que le dice al medico que
     esta escribiendo en un campo clinico: con cm en la fila y mm en el campo, el circulo manda un
     numero diez veces mas chico y nada lo declara. */
  /* (!) LA UNIDAD SE LEE DEL DUEÑO Y NO DE LA CELDA: la celda del valor la dibuja junto al
     numero, asi que con la fila vacia dice solo el guion y la comparacion no tendria con que.
     En el array de la fila la unidad es f[2] y esta SIEMPRE, con valor o sin el. */
  const uniDe = (k) => { const F = _dopFilas('tri').filter(f => f[3] === k)[0];
    return F ? String(F[2]) : null; };
  const malUni = NUEVAS.filter(k => uniDe(k) !== ESPERA[k].uni);
  ex.push(['(A2b) cada fila publica SU unidad, la del campo del informe con el que se empareja',
    malUni.length === 0,
    'mal: ' + (malUni.join(', ') || 'ninguno') + ' · ' +
      NUEVAS.map(k => k + '=' + String(uniDe(k)) + ' esperaba ' + ESPERA[k].uni).join(' | ')]);
  const malCampo = NUEVAS.filter(k => _medAppCampo(k) !== ESPERA[k].campo || !EL(ESPERA[k].campo));
  ex.push(['(A3) las siete se emparejan con un campo del informe que EXISTE, por el dueño unico _medAppCampo',
    malCampo.length === 0,
    'mal: ' + (malCampo.join(', ') || 'ninguno') + ' · ' +
      NUEVAS.map(k => k + '->' + _medAppCampo(k)).join(' ')]);
  /* (!) EL ALIASING TRICUSPIDEO NO PUEDE APUNTAR AL CAMPO DE LA MITRAL: son dos velocidades de
     Nyquist distintas, una por valvula, y cruzarlas manda el numero de un jet al campo del otro. */
  ex.push(['(A4) el Valiasing tricuspideo apunta a it_pisa_val y el mitral sigue en pisa_val',
    _medAppCampo('tri.vmaxAlias') === 'it_pisa_val' && _medAppCampo('mit.vmaxAlias') === 'pisa_val',
    'tri=' + _medAppCampo('tri.vmaxAlias') + ' mit=' + _medAppCampo('mit.vmaxAlias')]);
  /* ── (A5) «Medir» SOLO en las cuatro armables, igual que en la mitral ── */
  const conMedir = NUEVAS.filter(k => (filaDe(k) || {}).medir === true);
  const debenMedir = NUEVAS.filter(k => ESPERA[k].herr !== null);
  ex.push(['(A5) «Medir» sale en las CUATRO armables y en ninguna de las tres que se escriben a mano',
    conMedir.join(',') === debenMedir.join(','),
    'con Medir: ' + conMedir.join(',') + ' · deben: ' + debenMedir.join(',')]);
  ex.push(['(A6) las tres sin «Medir» tampoco estan en _DOP_HERR -- un destino armable sin boton es un camino que nadie puede recorrer',
    ['tri.vc', 'tri.pisa', 'tri.vmaxAlias'].every(k => !_DOP_HERR[k]) &&
    ['tri.ondaE', 'tri.ondaA', 'tri.ePrimaLat'].every(k => _DOP_HERR[k] === 'vel') &&
    _DOP_HERR['tri.vtiIt'] === 'vti',
    NUEVAS.map(k => k + '=' + String(_DOP_HERR[k])).join(' ')]);
  /* ── (A7) CONTROL NEGATIVO: ninguna banda nueva. Las de plausibilidad estan FUERA del lote. ── */
  ex.push(['(A7) CONTROL NEGATIVO: a ninguna de las siete se le invento una banda en el visor',
    NUEVAS.every(k => _dopBanda(k) === null),
    NUEVAS.map(k => k + '=' + JSON.stringify(_dopBanda(k))).join(' ')]);

  /* ── (B) MEDIR DE VERDAD: el boton «Medir» de la fila, y la captura por el borde ── */
  const medir = (k, tipo, dato) => {
    const tr = trDe(k); if (!tr) return 'SIN FILA';
    const b = tr.querySelector('[data-dop-armar]'); if (!b) return 'SIN BOTON';
    b.click();
    const dest = _dopEstado().destino;
    _dopCapturar(tipo, dato);
    return { destino: dest, estado: _dopEstado().tri[k.split('.')[1]] };
  };
  const mE = medir('tri.ondaE', 'vel', { ms: 0.86, mmHg: 2.96 });
  const mA = medir('tri.ondaA', 'vel', { ms: 0.54, mmHg: 1.17 });
  const mL = medir('tri.ePrimaLat', 'vel', { ms: -0.112, mmHg: 0.05 });
  const mV = medir('tri.vtiIt', 'vti', { cm: 118.4, gradMedio: 33.1 });
  await esp(300);
  ex.push(['(B1) el boton «Medir» de la fila arma SU destino, no otro',
    mE.destino === 'tri.ondaE' && mA.destino === 'tri.ondaA' &&
    mL.destino === 'tri.ePrimaLat' && mV.destino === 'tri.vtiIt',
    [mE, mA, mL, mV].map(x => String(x.destino)).join(' | ')]);
  /* (!) LA HERRAMIENTA ENTREGA m/s Y EL CAMPO DEL INFORME GUARDA cm/s: la conversion va en el
     borde de captura, que es el UNICO por donde entra un numero medido. Y el signo se normaliza:
     en apical el anillo se ALEJA del transductor en diastole, asi que la e-prima se mide por
     debajo de la linea de base y llega NEGATIVA. */
  ex.push(['(B2) las tres velocidades entran convertidas a cm/s y en MODULO: 0,86 m/s da 86 y -0,112 da 11,2',
    mE.estado === 86 && mA.estado === 54 && Math.abs(mL.estado - 11.2) < 1e-9,
    'E=' + mE.estado + ' A=' + mA.estado + " e'=" + mL.estado]);
  ex.push(['(B3) el VTI del jet entra en cm SIN convertir -- no esta en _DOP_VEL_CMS',
    mV.estado === 118.4 && !_DOP_VEL_CMS['tri.vtiIt'],
    'vtiIt=' + mV.estado + ' cms=' + String(_DOP_VEL_CMS['tri.vtiIt'])]);

  /* ── (C) ESCRIBIR A MANO las tres sin «Medir», apretando SU boton ── */
  const aMano = {};
  for (const par of [['tri.pisa', '7,5', 7.5], ['tri.vc', '6,2', 6.2], ['tri.vmaxAlias', '41', 41]]) {
    const tr = trDe(par[0]);
    const b = tr ? tr.querySelector('[data-dop-corr]') : null;
    if (!b) { aMano[par[0]] = 'SIN BOTON'; continue; }
    let pedido = null;
    window.prompt = (m, ini) => { pedido = String(m || '') + ' | ini=' + String(ini); return par[1]; };
    b.click();
    await esp(300);
    aMano[par[0]] = { pedido: pedido, estado: _dopEstado().tri[par[0].split('.')[1]], esperado: par[2] };
  }
  window.prompt = pOrig;
  ex.push(['(C1) el numero de las tres filas sin «Medir» se toca y se escribe a mano, por el cuadro propio de la app',
    ['tri.pisa', 'tri.vc', 'tri.vmaxAlias'].every(k => aMano[k] && aMano[k].estado === aMano[k].esperado),
    JSON.stringify(aMano)]);
  ex.push(['(C2) y el cuadro nombra la fila con el rotulo del visor',
    !!aMano['tri.pisa'] && String(aMano['tri.pisa'].pedido || '').indexOf('Radio PISA IT') >= 0,
    String((aMano['tri.pisa'] || {}).pedido).slice(0, 80)]);

  /* ── (C3) LOS DECIMALES: lo que el circulo escribe es lo que la fila MUESTRA ── */
  const malDec = NUEVAS.filter(k => _medDecDe(k) !== ESPERA[k].dec);
  ex.push(['(C3) los decimales de cada fila son los de su hermana mitral: uno en seis y CERO en el aliasing',
    malDec.length === 0,
    'mal: ' + (malDec.join(',') || 'ninguno') + ' · ' + NUEVAS.map(k => k + '=' + _medDecDe(k)).join(' ')]);

  /* ── (C4) EL CIRCULO carga el informe y queda VERDE ── */
  const circ = {};
  for (const k of NUEVAS) {
    const tr = trDe(k);
    const b = tr ? tr.querySelector('[data-med-circ]') : null;
    if (!b) { circ[k] = 'SIN CIRCULO'; continue; }
    b.click();
    await esp(300);
    const tr2 = trDe(k);
    const b2 = tr2 ? tr2.querySelector('[data-med-circ]') : null;
    circ[k] = { campo: (EL(ESPERA[k].campo) || {}).value,
                pressed: b2 ? b2.getAttribute('aria-pressed') : 'NOBOTON' };
  }
  ex.push(['(C4) el circulo de cada una de las siete carga SU campo del informe y queda VERDE',
    NUEVAS.every(k => circ[k] && circ[k].pressed === 'true' && circ[k].campo !== ''),
    JSON.stringify(circ)]);
  ex.push(['(C4b) y lo que el campo recibe es EXACTAMENTE lo que la fila muestra',
    circ['tri.ondaE'].campo === '86.0' && circ['tri.ondaA'].campo === '54.0' &&
    circ['tri.ePrimaLat'].campo === '11.2' && circ['tri.vtiIt'].campo === '118.4' &&
    circ['tri.vmaxAlias'].campo === '41',
    NUEVAS.map(k => k + '=' + circ[k].campo).join(' ')]);

  /* ── (E) CAMBIAR DE BOTON Y VOLVER: esconder no es limpiar ── */
  await __t.l28AbrirDop(pfx, 'mit');
  const enMitral = filas().filter(f => /tricusp|VTI IT|Radio PISA IT|Valiasing IT/.test(f.rot)).map(f => f.rot);
  ex.push(['(E1) CONTROL NEGATIVO: ninguna fila nueva de la tricuspide aparece en la MITRAL',
    enMitral.length === 0, enMitral.join(' | ') || 'ninguna']);
  await __t.l28AbrirDop(pfx, 'tri');
  await esp(240);
  ex.push(['(E2) al volver a la tricuspide los siete valores siguen ahi -- esconder no es limpiar',
    NUEVAS.every(k => _dopEstado().tri[k.split('.')[1]] != null) &&
    (filaDe('tri.ondaE') || {}).val !== '—',
    NUEVAS.map(k => k + '=' + _dopEstado().tri[k.split('.')[1]]).join(' ')]);

  /* ── (F) LA X BORRA SOLO SU FILA ── */
  const antes = _dopEstado().tri.pisa;
  const trVc = trDe('tri.vc');
  const bx = trVc ? trVc.querySelector('[data-dop-borrar]') : null;
  if (bx) bx.click();
  await esp(260);
  ex.push(['(F1) la x de la Vena contracta la borra y no toca al Radio PISA de al lado',
    !!bx && _dopEstado().tri.vc === null && _dopEstado().tri.pisa === antes,
    'boton=' + !!bx + ' vc=' + String(_dopEstado().tri.vc) +
    ' pisa ' + antes + '->' + String(_dopEstado().tri.pisa)]);

  /* ── (G) «Limpiar» vacia el grupo entero ── */
  try { _dopLimpiarGrupo('tri'); } catch (e) { ex.push(['(G0) _dopLimpiarGrupo existe', false, String(e.message)]); }
  await esp(260);
  ex.push(['(G1) «Limpiar» de la tricuspide vacia las siete, y las de la MITRAL no se tocan',
    NUEVAS.every(k => _dopEstado().tri[k.split('.')[1]] == null) &&
    _medAppCampo('mit.vmaxAlias') === 'pisa_val',
    NUEVAS.map(k => k + '=' + String(_dopEstado().tri[k.split('.')[1]])).join(' ')]);
  } catch (e) {
    ex.push(['EXCEPCION', false, String(e && e.message || e).slice(0, 220)]);
  } finally {
    window.prompt = pOrig;
    try { cineCerrar(); } catch (e) {}
    try { __t.limpiar(); } catch (e) {}
  }
  return { extra: ex };
  })();
""")

# ══════════════════════════════════════════════════════════════════════════════════════════
C('TC-1171',
  'Lote 30 (TAREA 3): la fila del diametro del anillo mitral -- la ULTIMA de la tabla, sin '
  '«Medir» porque no hay boton de Distancia que la mida, con su x y su circulo, y el consumidor '
  'que enciende: el volumen mitral por latido de calcContIM',
  r"""
  return (async () => {
  const ex = [];
  const EL = (id) => document.getElementById(id) || null;
  const lim = (x) => __t.l25Lim(x);
  const esp = (ms) => __t.l25Esp(ms);
  const pOrig = window.prompt;
  try {
  const V = await __t.l29Visor();
  ex.push(['(D1) DENOMINADOR: el visor abre con un trazo espectral declarado y calibrado',
    !!V && V.ok === true, JSON.stringify(V)]);
  if (!V || !V.ok) return { extra: ex };
  const pfx = V.pfx;
  __t.l25Herr(pfx, 'vel');
  await esp(240);
  const modo = await __t.l28AbrirDop(pfx, 'mit');
  ex.push(['(D2) DENOMINADOR: la mitral queda abierta por el gesto de sus botones',
    modo === 'mit', 'modo=' + modo]);

  const filas = () => {
    const c = EL('dop-cajon'); if (!c) return [];
    const o = [];
    c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
      const td = tr.querySelectorAll('td');
      if (td.length < 3) return;
      const rot = lim(td[0].textContent); if (!rot) return;
      o.push({ rot: rot, val: lim(td[1].textContent),
               medir: !!tr.querySelector('[data-dop-armar]'),
               equis: !!tr.querySelector('[data-dop-borrar]'),
               corr: !!tr.querySelector('[data-dop-corr]'),
               circ: !!tr.querySelector('[data-med-circ]') });
    });
    return o;
  };
  const trAnillo = () => {
    const c = EL('dop-cajon'); if (!c) return null;
    let r = null;
    c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
      if (lim(tr.textContent).indexOf('anillo mitral') >= 0 && !r) r = tr; });
    return r;
  };
  const fa = () => filas().filter(f => f.rot.indexOf('anillo mitral') >= 0)[0] || null;

  /* ── (A) EL LUGAR: la ULTIMA de las filas de pantalla, que es la orden literal ── */
  const rots = filas().map(f => f.rot);
  ex.push(['(A1) la fila existe, con el rotulo del campo del informe',
    !!fa() && fa().rot.indexOf('anillo mitral') >= 0,
    fa() ? fa().rot : 'SIN FILA']);
  /* (!) QUE APAREZCA UNA SOLA VEZ, Y ESTE HUECO LO ENCONTRO EL BARRIDO: la mutacion que emite
     la fila ANTES del Radio PISA sin quitar la del final SOBREVIVIO, porque «es la ultima» seguia
     siendo cierto -- la copia nueva iba arriba y la original se quedaba abajo. Una fila duplicada
     es dos numeros tocables del mismo campo en la misma tabla, con dos circulos que se pisan. */
  ex.push(['(A1b) y aparece UNA sola vez en la tabla',
    filas().filter(f => f.rot.indexOf('anillo mitral') >= 0).length === 1,
    'veces=' + filas().filter(f => f.rot.indexOf('anillo mitral') >= 0).length]);
  ex.push(['(A2) y es LA ULTIMA de la tabla de la mitral -- las cuatro calculadas que la siguen en la emision las filtra _dopFilasPantalla',
    rots.length > 0 && rots[rots.length - 1].indexOf('anillo mitral') >= 0,
    'ultima=' + (rots[rots.length - 1] || 'NINGUNA') + ' · de ' + rots.length + ' filas']);
  ex.push(['(A2b) y tambien es la ultima que emite el dueño, no solo la ultima que se dibuja',
    (function () { const F = _dopFilasPantalla('mit');
      return F.length > 0 && String(F[F.length - 1][0]).indexOf('anillo mitral') >= 0; })(),
    (function () { const F = _dopFilasPantalla('mit');
      return F.length ? String(F[F.length - 1][0]) : 'VACIA'; })()]);
  /* (!) SIN «Medir» PORQUE NO HAY BOTON QUE LA MIDA: es una distancia sobre 2D y el cajon de
     Distancia no tiene grupo mitral. Queda como el Radio PISA y la Vena contracta. */
  ex.push(['(A3) va SIN «Medir» y con su numero tocable y su circulo, como el Radio PISA y la Vena contracta',
    !!fa() && fa().medir === false && fa().corr === true && fa().circ === true &&
    !_DOP_HERR['mit.diamAnillo'],
    fa() ? ('medir=' + fa().medir + ' corr=' + fa().corr + ' circ=' + fa().circ +
            ' herr=' + String(_DOP_HERR['mit.diamAnillo'])) : 'SIN FILA']);
  ex.push(['(A4) CONTROL NEGATIVO: el cajon de Distancia NO tiene grupo mitral, asi que no hay boton que la mida',
    typeof _D2_GRUPOS_DATO !== 'undefined' && _D2_GRUPOS_DATO.indexOf('mit') < 0,
    'grupos 2D: ' + (typeof _D2_GRUPOS_DATO !== 'undefined' ? _D2_GRUPOS_DATO.join(',') : 'NO EXISTE')]);
  ex.push(['(A5) el par resuelve a diam_mit, que EXISTE en el formulario, y la unidad de la fila es mm',
    _medAppCampo('mit.diamAnillo') === 'diam_mit' && !!EL('diam_mit') &&
    _medDecDe('mit.diamAnillo') === 1,
    'campo=' + _medAppCampo('mit.diamAnillo') + ' existe=' + !!EL('diam_mit') +
    ' dec=' + _medDecDe('mit.diamAnillo')]);

  /* ── (B) ESCRIBIR A MANO, apretando SU boton ── */
  let pedido = null;
  window.prompt = (m, ini) => { pedido = String(m || ''); return '31,4'; };
  const b1 = trAnillo() ? trAnillo().querySelector('[data-dop-corr]') : null;
  if (b1) b1.click();
  await esp(320);
  window.prompt = pOrig;
  ex.push(['(B1) el numero se toca y se escribe a mano por el cuadro propio, que nombra la fila',
    !!b1 && _dopEstado().mit.diamAnillo === 31.4 &&
    String(pedido || '').indexOf('anillo mitral') >= 0,
    'boton=' + !!b1 + ' estado=' + String(_dopEstado().mit.diamAnillo) +
    ' pedido=' + String(pedido).slice(0, 60)]);
  ex.push(['(B2) y la fila lo publica con un decimal',
    !!fa() && fa().val.indexOf('31.4') === 0, fa() ? fa().val : 'SIN FILA']);

  /* ── (C) EL CIRCULO carga el informe ── */
  const campoAntes = (EL('diam_mit') || {}).value;
  const bc = trAnillo() ? trAnillo().querySelector('[data-med-circ]') : null;
  if (bc) bc.click();
  await esp(420);
  const tr2 = trAnillo();
  const bc2 = tr2 ? tr2.querySelector('[data-med-circ]') : null;
  ex.push(['(C1) el circulo carga diam_mit y queda VERDE',
    !!bc && (EL('diam_mit') || {}).value === '31.4' &&
    bc2 && bc2.getAttribute('aria-pressed') === 'true',
    'antes=«' + campoAntes + '» tras=«' + (EL('diam_mit') || {}).value + '» pressed=' +
    (bc2 ? bc2.getAttribute('aria-pressed') : 'NOBOTON')]);

  /* ── (D) EL CONSUMIDOR: es la ENTRADA del calculo por continuidad de la IM ──
     (!) ESTO ES LO QUE DE VERDAD IMPORTA. Que el campo reciba el numero no alcanza: la fila
     existe porque calcContIM lo lee con vPlaus y de ahi sale el area del anillo, el volumen
     mitral por latido, el Vol-R y la FR por continuidad. Se mide el volumen contra la cuenta de
     la app, que es pi x (d/20)^2 x VTI. */
  __t.set('vtim', '13');
  await esp(460);
  const esperado = (Math.PI * ((31.4 / 20) * (31.4 / 20)) * 13).toFixed(1);
  ex.push(['(D3) el volumen mitral por latido se enciende y da EXACTAMENTE lo que la cuenta de la app',
    (EL('vm_lat') || {}).value === esperado,
    'vm_lat=«' + (EL('vm_lat') || {}).value + '» esperado=«' + esperado + '»']);
  /* (!) NO ALIMENTA LA EROA POR CONTINUIDAD, y conviene no confundirlas: esa es Vol-R dividido
     por im_itv, el VTI del CHORRO por CW, que es otro campo. */
  ex.push(['(D4) CONTROL NEGATIVO: sin el VTI del jet de IM cargado, la EROA por continuidad sigue vacia -- el anillo no la alimenta',
    (EL('im_eroa_cont') || {}).value === '',
    'im_eroa_cont=«' + (EL('im_eroa_cont') || {}).value + '» im_itv=«' + ((EL('im_itv') || {}).value || '') + '»']);

  /* ── (E) LA X la borra sin tocar al Radio PISA ── */
  window.prompt = (m, ini) => '9,1';
  const trP = (function () { const c = EL('dop-cajon'); let r = null;
    if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
      if (lim(tr.textContent).indexOf('Radio PISA') >= 0 && !r) r = tr; });
    return r; })();
  const bp = trP ? trP.querySelector('[data-dop-corr]') : null;
  if (bp) bp.click();
  await esp(300);
  window.prompt = pOrig;
  const pisaAntes = _dopEstado().mit.pisa;
  const bx = trAnillo() ? trAnillo().querySelector('[data-dop-borrar]') : null;
  if (bx) bx.click();
  await esp(280);
  ex.push(['(E1) la x borra el anillo y no toca al Radio PISA de la misma tabla',
    !!bx && _dopEstado().mit.diamAnillo === null && _dopEstado().mit.pisa === pisaAntes &&
    pisaAntes === 9.1,
    'boton=' + !!bx + ' anillo=' + String(_dopEstado().mit.diamAnillo) +
    ' pisa ' + String(pisaAntes) + '->' + String(_dopEstado().mit.pisa)]);

  /* ── (F) CONTROL NEGATIVO: la fila no sale en las otras tres valvulas ── */
  const otras = {};
  for (const m of ['tri', 'ao', 'pul']) {
    await __t.l28AbrirDop(pfx, m);
    otras[m] = filas().filter(f => f.rot.indexOf('anillo mitral') >= 0).length;
  }
  ex.push(['(F1) CONTROL NEGATIVO: la fila del anillo mitral no aparece en la tricuspide, la aortica ni la pulmonar',
    otras.tri === 0 && otras.ao === 0 && otras.pul === 0, JSON.stringify(otras)]);
  } catch (e) {
    ex.push(['EXCEPCION', false, String(e && e.message || e).slice(0, 220)]);
  } finally {
    window.prompt = pOrig;
    try { cineCerrar(); } catch (e) {}
    try { __t.limpiar(); } catch (e) {}
  }
  return { extra: ex };
  })();
""")

# ══════════════════════════════════════════════════════════════════════════════════════════
C('TC-1172',
  'Lote 30 (TAREA 4): la tabla CALCULADOS de la TRICUSPIDE -- el E/A y el E/e prima pedidos al '
  'dueño puro dopTricEstado, con las bandas del dueño de regalo, iguales a las dos celdas del '
  'informe, y sin tabla cuando no hay datos',
  r"""
  return (async () => {
  const ex = [];
  const EL = (id) => document.getElementById(id) || null;
  const lim = (x) => __t.l25Lim(x);
  const esp = (ms) => __t.l25Esp(ms);
  try {
  const V = await __t.l29Visor();
  ex.push(['(D1) DENOMINADOR: el visor abre con un trazo espectral declarado y calibrado',
    !!V && V.ok === true, JSON.stringify(V)]);
  if (!V || !V.ok) return { extra: ex };
  const pfx = V.pfx;
  ex.push(['(D2) DENOMINADOR: el dueño dopTricEstado existe y acepta los valores INYECTADOS -- sin eso el visor tendria que reescribir la formula',
    typeof dopTricEstado === 'function' &&
    (function () { const r = dopTricEstado({ dt_onda_e: 90, dt_onda_a: 60, dt_eprime_lat: 9 });
      return !!r && r.ea === 1.5 && r.eep === 10; })(),
    typeof dopTricEstado === 'function'
      ? JSON.stringify(dopTricEstado({ dt_onda_e: 90, dt_onda_a: 60, dt_eprime_lat: 9 }))
      : 'NO EXISTE']);
  __t.l25Herr(pfx, 'vel');
  await esp(240);
  await __t.l28AbrirDop(pfx, 'tri');
  await esp(260);

  const calc = () => {
    const c = EL('cine-calc'); if (!c) return 'NONODO';
    const t = c.querySelector('table'); if (!t) return [];
    const o = [];
    t.querySelectorAll('tr').forEach(tr => {
      const td = tr.querySelectorAll('td');
      if (td.length < 4) return;
      o.push({ rot: lim(td[0].textContent), val: lim(td[1].textContent),
               uni: lim(td[2].textContent), de: lim(td[3].textContent) });
    });
    return o;
  };
  const tit = () => { const c = EL('cine-calc');
    return c ? c.textContent.indexOf('Calculados') > -1 : 'NONODO'; };
  const fila = (pat) => (calc() || []).filter(f => f.rot.indexOf(pat) === 0)[0] || null;
  /* (!) LECTOR CON GUARDA, Y NO ES COSMETICO: contra el arbol anterior estas filas NO EXISTEN,
     asi que desreferenciarlas tira y el arnes publica la EXCEPCION y DESCARTA las condiciones ya
     empujadas -- o sea que el A/B diria -excepcion- en vez de decir QUE falta. La regla de la
     casa es que un caso nuevo cae contra el arbol anterior POR CONDICION. */
  const fv = (pat, c) => { const f = fila(pat); return f ? String(f[c]) : ''; };

  /* ── (A) CONTROL NEGATIVO: sin un solo dato la tabla NO aparece ── */
  ex.push(['(A1) CONTROL NEGATIVO: sin ninguna onda cargada no hay tabla CALCULADOS ni titulo',
    tit() === false && (calc() || []).length === 0,
    'titulo=' + tit() + ' filas=' + JSON.stringify(calc())]);

  /* ── (B) MEDIR las tres ondas con el GESTO REAL y comparar ── */
  const medir = (k, dato) => {
    const c = EL('dop-cajon'); let tr = null;
    if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(x => {
      if (lim(x.textContent).indexOf(k) >= 0 && !tr) tr = x; });
    const b = tr ? tr.querySelector('[data-dop-armar]') : null;
    if (!b) return 'SIN BOTON ' + k;
    b.click(); _dopCapturar('vel', dato);
    return 1;
  };
  const r1 = medir('Onda E tricuspídea', { ms: 0.86, mmHg: 2.96 });
  const r2 = medir('Onda A tricuspídea', { ms: 0.54, mmHg: 1.17 });
  const r3 = medir('anular lateral tricuspídeo', { ms: 0.112, mmHg: 0.05 });
  await esp(340);
  ex.push(['(B0) DENOMINADOR: las tres ondas quedaron medidas por el gesto',
    r1 === 1 && r2 === 1 && r3 === 1 &&
    _dopEstado().tri.ondaE === 86 && _dopEstado().tri.ondaA === 54,
    'E=' + _dopEstado().tri.ondaE + ' A=' + _dopEstado().tri.ondaA +
    " e'=" + _dopEstado().tri.ePrimaLat + ' · ' + [r1, r2, r3].join(',')]);
  ex.push(['(B1) la tabla CALCULADOS aparece con el E/A y el E/e prima, y nada mas',
    tit() === true && (calc() || []).length === 2 &&
    !!fila('E/A tricuspídeo') && !!fila("E/e' tricuspídeo"),
    JSON.stringify(calc())]);
  /* (!) EL VALOR TIENE QUE SER EL DEL DUEÑO, no uno parecido: 86/54 = 1,5926 y 86/11,2 = 7,678. */
  ex.push(['(B2) el E/A y el E/e prima son los que publica el DUEÑO con esos mismos tres numeros',
    (function () {
      const d = dopTricEstado({ dt_onda_e: 86, dt_onda_a: 54, dt_eprime_lat: 11.2 });
      return !!d && d.ea != null && d.eep != null &&
             fv('E/A tricuspídeo', 'val') === d.ea.toFixed(2) &&
             fv("E/e' tricuspídeo", 'val') === d.eep.toFixed(1);
    })(),
    'visor E/A=' + fv('E/A tricuspídeo', 'val') + " E/e'=" + fv("E/e' tricuspídeo", 'val') +
    ' · dueño ' + JSON.stringify(dopTricEstado({ dt_onda_e: 86, dt_onda_a: 54, dt_eprime_lat: 11.2 }))]);
  ex.push(['(B3) la columna de la derecha dice la cuenta, con los nombres de los campos de la app',
    fv('E/A tricuspídeo', 'de').indexOf('Onda E tricuspídea') >= 0 &&
    fv("E/e' tricuspídeo", 'de').indexOf('anular lateral tricuspídeo') >= 0,
    fv('E/A tricuspídeo', 'de') + ' | ' + fv("E/e' tricuspídeo", 'de')]);
  ex.push(['(B4) son de SOLO VER: la tabla lo dice y no hay un solo boton adentro',
    (function () { const c = EL('cine-calc'); if (!c) return false;
      const t = c.querySelector('table');
      return !!t && t.querySelectorAll('button').length === 0 &&
             c.textContent.indexOf('no se escriben') > -1; })(),
    (function () { const c = EL('cine-calc'); const t = c ? c.querySelector('table') : null;
      return 'botones=' + (t ? t.querySelectorAll('button').length : 'NOTABLA'); })()]);

  /* ── (C) LO QUE IMPORTA: el visor y el informe publican EL MISMO numero ── */
  const circ = (pat) => { const c = EL('dop-cajon'); let tr = null;
    if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(x => {
      if (lim(x.textContent).indexOf(pat) >= 0 && !tr) tr = x; });
    const b = tr ? tr.querySelector('[data-med-circ]') : null;
    if (b) b.click();
    return !!b;
  };
  const c1 = circ('Onda E tricuspídea'); await esp(300);
  const c2 = circ('Onda A tricuspídea'); await esp(300);
  const c3 = circ('anular lateral tricuspídeo'); await esp(420);
  ex.push(['(C0) DENOMINADOR: los tres circulos cargaron los tres campos del informe',
    c1 && c2 && c3 && (EL('dt_onda_e') || {}).value === '86.0' &&
    (EL('dt_onda_a') || {}).value === '54.0' && (EL('dt_eprime_lat') || {}).value === '11.2',
    'E=' + (EL('dt_onda_e') || {}).value + ' A=' + (EL('dt_onda_a') || {}).value +
    " e'=" + (EL('dt_eprime_lat') || {}).value]);
  ex.push(['(C1) el E/A del visor es EXACTAMENTE el de la celda dt_ea del informe',
    fv('E/A tricuspídeo', 'val') !== '' &&
    fv('E/A tricuspídeo', 'val') === lim((EL('dt_ea') || {}).textContent),
    'visor=«' + fv('E/A tricuspídeo', 'val') + '» informe=«' + lim((EL('dt_ea') || {}).textContent) + '»']);
  ex.push(['(C2) y el E/e prima es EXACTAMENTE el de dt_ee_prime',
    fv("E/e' tricuspídeo", 'val') !== '' &&
    fv("E/e' tricuspídeo", 'val') === lim((EL('dt_ee_prime') || {}).textContent),
    'visor=«' + fv("E/e' tricuspídeo", 'val') + '» informe=«' + lim((EL('dt_ee_prime') || {}).textContent) + '»']);

  /* ── (E) LAS BANDAS DEL DUEÑO, DE REGALO: un valor imposible NO publica cociente ──
     (!) NO ES UNA BANDA NUEVA DE ESTE LOTE: dopTricEstado exige la onda E y la A entre 10 y 200
     cm/s y la e-prima entre 1 y 20, y devuelve null para el cociente cuyos DOS insumos no esten
     dentro. El visor hereda eso por llamarlo. */
  _dopEstado().tri.ondaA = 900;
  _dopRender();
  await esp(300);
  ex.push(['(E1) con la onda A fuera de la banda del dueño, el E/A NO se publica y el E/e prima si',
    !fila('E/A tricuspídeo') && !!fila("E/e' tricuspídeo"),
    JSON.stringify(calc())]);
  _dopEstado().tri.ondaA = 54;
  _dopEstado().tri.ePrimaLat = 0.2;
  _dopRender();
  await esp(300);
  ex.push(['(E2) y con la e prima fuera de banda se va el E/e prima y vuelve el E/A',
    !!fila('E/A tricuspídeo') && !fila("E/e' tricuspídeo"),
    JSON.stringify(calc())]);

  /* ── (F) CONTROL NEGATIVO: los dos cocientes NO estan en la tabla de medidas de arriba ── */
  _dopEstado().tri.ePrimaLat = 11.2;
  _dopRender();
  await esp(260);
  const enTabla = (function () { const c = EL('dop-cajon'); const o = [];
    if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
      const t = lim(tr.textContent);
      if (t.indexOf('E/A') >= 0 || t.indexOf('E/e') >= 0) o.push(t.slice(0, 30)); });
    return o; })();
  ex.push(['(F1) CONTROL NEGATIVO: los dos cocientes viven SOLO debajo de la imagen y no se repiten en la tabla de medidas',
    enTabla.length === 0, enTabla.join(' | ') || 'ninguno']);
  /* pero SI viajan en la imagen que se guarda en la biblioteca, que es la leccion de MEDIR-5 */
  ex.push(['(F2) y aun asi VIAJAN en la imagen guardada: se emiten marcados calc, que es lo unico que los esconde de la pantalla',
    (function () { const m = _dopFilas('tri').filter(f => f[8] === 'calc').map(f => String(f[0]));
      return m.filter(r => r.indexOf('E/A') === 0).length === 1 &&
             m.filter(r => r.indexOf("E/e'") === 0).length === 1; })(),
    _dopFilas('tri').filter(f => f[8] === 'calc').map(f => String(f[0])).join(' | ')]);
  } catch (e) {
    ex.push(['EXCEPCION', false, String(e && e.message || e).slice(0, 220)]);
  } finally {
    try { cineCerrar(); } catch (e) {}
    try { __t.limpiar(); } catch (e) {}
  }
  return { extra: ex };
  })();
""")

# ══════════════════════════════════════════════════════════════════════════════════════════
C('TC-1173',
  'Lote 30 (TAREA 4): la tabla CALCULADOS de la PULMONAR -- la PAPm y la PAPd por la '
  'insuficiencia pulmonar, el gradiente solo sin VCI, la presion sumada con VCI, la palabra '
  'provisoria, y las dos iguales a las que publica calcIP en el informe',
  r"""
  return (async () => {
  const ex = [];
  const EL = (id) => document.getElementById(id) || null;
  const lim = (x) => __t.l25Lim(x);
  const esp = (ms) => __t.l25Esp(ms);
  try {
  const V = await __t.l29Visor();
  ex.push(['(D1) DENOMINADOR: el visor abre con un trazo espectral declarado y calibrado',
    !!V && V.ok === true, JSON.stringify(V)]);
  if (!V || !V.ok) return { extra: ex };
  const pfx = V.pfx;
  __t.l25Herr(pfx, 'vel');
  await esp(240);
  await __t.l28AbrirDop(pfx, 'pul');
  await esp(260);

  const calc = () => {
    const c = EL('cine-calc'); if (!c) return 'NONODO';
    const t = c.querySelector('table'); if (!t) return [];
    const o = [];
    t.querySelectorAll('tr').forEach(tr => {
      const td = tr.querySelectorAll('td');
      if (td.length < 4) return;
      o.push({ rot: lim(td[0].textContent), val: lim(td[1].textContent),
               uni: lim(td[2].textContent), de: lim(td[3].textContent) });
    });
    return o;
  };
  const tit = () => { const c = EL('cine-calc');
    return c ? c.textContent.indexOf('Calculados') > -1 : 'NONODO'; };
  const fila = (pat) => (calc() || []).filter(f => f.rot.indexOf(pat) === 0)[0] || null;
  /* (!) LECTOR CON GUARDA: contra el arbol anterior estas filas NO EXISTEN, y una
     desreferencia hace que el arnes publique la EXCEPCION y DESCARTE las condiciones ya
     empujadas, en vez de decir QUE falta. */
  const fv = (pat, c) => { const f = fila(pat); return f ? String(f[c]) : ''; };

  /* ── (A) CONTROL NEGATIVO: sin la IP medida la tabla no aparece ── */
  ex.push(['(A1) CONTROL NEGATIVO: sin ninguna velocidad de la IP no hay tabla CALCULADOS',
    tit() === false && (calc() || []).length === 0,
    'titulo=' + tit() + ' filas=' + JSON.stringify(calc())]);

  /* ── (B) MEDIR las dos velocidades de la IP con el GESTO REAL ── */
  const medir = (pat, dato) => {
    const c = EL('dop-cajon'); let tr = null;
    if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(x => {
      if (lim(x.textContent).indexOf(pat) >= 0 && !tr) tr = x; });
    const b = tr ? tr.querySelector('[data-dop-armar]') : null;
    if (!b) return 'SIN BOTON ' + pat;
    b.click(); _dopCapturar('vel', dato);
    return 1;
  };
  const m1 = medir('Vmax proto-diast. IP', { ms: 2.2, mmHg: 19.36 });
  const m2 = medir('Vmax telediastólica IP', { ms: 1.6, mmHg: 10.24 });
  await esp(340);
  ex.push(['(B0) DENOMINADOR: las dos velocidades de la IP quedaron medidas por el gesto',
    m1 === 1 && m2 === 1 && _dopEstado().pul.vmaxIp === 2.2 && _dopEstado().pul.vmaxIpTd === 1.6,
    'proto=' + _dopEstado().pul.vmaxIp + ' tele=' + _dopEstado().pul.vmaxIpTd +
    ' · ' + [m1, m2].join(',')]);
  /* 4 x 2,2^2 = 19,36 -> 19 · 4 x 1,6^2 = 10,24 -> 10 */
  ex.push(['(B1) SIN VCI se publica el GRADIENTE solo, y la cuenta lo DICE',
    !!fila('PAPm') && fila('PAPm').val === '19' && fila('PAPm').de.indexOf('falta la VCI') >= 0 &&
    !!fila('PAPd') && fila('PAPd').val === '10' && fila('PAPd').de.indexOf('falta la VCI') >= 0,
    JSON.stringify(calc())]);
  /* ── Y EL INFORME publica lo MISMO con los mismos insumos: es calcIP ── */
  __t.set('ip_vmax', '2.2'); __t.set('ip_vtd', '1.6');
  await esp(460);
  ex.push(['(B2) el informe publica EXACTAMENTE los mismos dos numeros por calcIP, con su propia palabra para el caso',
    lim((EL('ip-papm-row') || {}).textContent) === '19 mmHg (sin PmAD)' &&
    lim((EL('ip_papd') || {}).value) === '10 mmHg (sin PmAD)',
    'papm=«' + lim((EL('ip-papm-row') || {}).textContent) + '» papd=«' +
    lim((EL('ip_papd') || {}).value) + '»']);

  /* ── (C) CON VCI: se suma la presion, y se marca PROVISORIA mientras el informe no la tenga ──
     VCI 24 mm con colapso menor al 50 % -> pmadEstimar da 15. */
  await __t.l28AbrirDop(pfx, 'tri');
  _dopEstado().tri.vciDiam = 24;
  __t.l26VciCol('<50');
  await esp(420);
  const Dp = _dopDerivados();
  ex.push(['(C0) DENOMINADOR: la PmAD del visor sale de pmadEstimar con la VCI del visor y vale 15',
    Dp.padPsap === 15 && Dp.padPsapFuente === 'visor' && Dp.padPsapProv === true,
    JSON.stringify({ pad: Dp.padPsap, fuente: Dp.padPsapFuente, prov: Dp.padPsapProv,
                     pmadApp: (EL('pmad') || {}).value })]);
  await __t.l28AbrirDop(pfx, 'pul');
  await esp(300);
  ex.push(['(C1) con la VCI del visor la presion se SUMA: 19 + 15 = 34 y 10 + 15 = 25',
    !!fila('PAPm') && fila('PAPm').val === '34' && !!fila('PAPd') && fila('PAPd').val === '25',
    JSON.stringify(calc())]);
  /* (!) LA PALABRA «provisoria» SIGNIFICA «el numero que se muestra no es el que tiene el
     informe», y tiene que estar en las DOS superficies: en el rotulo de la fila calc que viaja en
     la imagen guardada, y en la cuenta de esta tabla. Sin ella el medico leia PAPm 34 con un
     informe que publicaba 19, callados. */
  ex.push(['(C2) y las dos dicen «provisoria», porque el informe todavia no tiene esa PmAD',
    fv('PAPm', 'de').indexOf('PmAD 15 provisoria') >= 0 &&
    fv('PAPd', 'de').indexOf('PmAD 15 provisoria') >= 0,
    fv('PAPm', 'de') + ' | ' + fv('PAPd', 'de')]);
  ex.push(['(C2b) y tambien lo dicen las filas calc que viajan en la imagen guardada',
    (function () { const m = _dopFilas('pul').filter(f => f[8] === 'calc').map(f => String(f[0]));
      return m.filter(r => r.indexOf('PAPm (PmAD 15 provisoria)') === 0).length === 1 &&
             m.filter(r => r.indexOf('PAPd (PmAD 15 provisoria)') === 0).length === 1; })(),
    _dopFilas('pul').filter(f => f[8] === 'calc').map(f => String(f[0])).join(' | ')]);

  /* ── (D) EL CASO QUE CONVERGE: la VCI cargada al informe por su CIRCULO ── */
  await __t.l28AbrirDop(pfx, 'tri');
  await esp(260);
  const bc = (function () { const c = EL('dop-cajon');
    return c ? c.querySelector('[data-med-circ="tri.vciDiam"]') : null; })();
  if (bc) bc.click();
  await esp(620);
  ex.push(['(D1) el circulo de la VCI carga el informe y de ahi sale la MISMA PmAD',
    !!bc && (EL('vci_diam') || {}).value === '24.0' && (EL('pmad') || {}).value === '15',
    'boton=' + !!bc + ' vci=«' + (EL('vci_diam') || {}).value + '» pmad=«' +
    (EL('pmad') || {}).value + '»']);
  ex.push(['(D2) y el informe publica 34 y 25, los MISMOS que el visor',
    lim((EL('ip-papm-row') || {}).textContent) === '34 mmHg' &&
    lim((EL('ip_papd') || {}).value) === '25 mmHg',
    'papm=«' + lim((EL('ip-papm-row') || {}).textContent) + '» papd=«' +
    lim((EL('ip_papd') || {}).value) + '»']);
  await __t.l28AbrirDop(pfx, 'pul');
  await esp(320);
  ex.push(['(D3) con los dos lados de acuerdo la palabra «provisoria» DESAPARECE, y los numeros no se mueven',
    fv('PAPm', 'val') === '34' && fv('PAPm', 'de').indexOf('provisoria') < 0 &&
    fv('PAPd', 'val') === '25' && fv('PAPd', 'de').indexOf('provisoria') < 0,
    JSON.stringify(calc())]);

  /* ── (E) CONTROL NEGATIVO: el volumen sistolico del VD NO se duplica en CALCULADOS ──
     Es decision del medico del 09/12: ya es la fila «Vol Eyectivo VD» de la tabla de arriba, con
     el MISMO dueño. */
  _dopEstado().pul.diamTsvd = 25; _dopEstado().pul.vtiPul = 18;
  _dopRender();
  await esp(300);
  const enTabla = (function () { const c = EL('dop-cajon'); const o = [];
    if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
      const t = lim(tr.textContent);
      if (t.indexOf('Vol Eyectivo VD') >= 0) o.push(t.slice(0, 34)); });
    return o; })();
  ex.push(['(E1) CONTROL NEGATIVO: el volumen eyectivo del VD sigue siendo UNA fila de la tabla de arriba y NO se repite en CALCULADOS',
    enTabla.length === 1 && !fila('Vol'),
    'en la tabla: ' + enTabla.join(' | ') + ' · en calculados: ' +
    (calc() || []).map(f => f.rot).join(', ')]);
  ex.push(['(E2) CONTROL NEGATIVO: las dos presiones no se repiten en la tabla de medidas',
    (function () { const c = EL('dop-cajon'); let n = 0;
      if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
        if (/PAPm|PAPd/.test(lim(tr.textContent))) n++; });
      return n === 0; })(),
    'filas con PAPm o PAPd en la tabla de medidas: ' +
    (function () { const c = EL('dop-cajon'); let n = 0;
      if (c) c.querySelectorAll('table.med-tabla tbody tr').forEach(tr => {
        if (/PAPm|PAPd/.test(lim(tr.textContent))) n++; });
      return n; })()]);
  } catch (e) {
    ex.push(['EXCEPCION', false, String(e && e.message || e).slice(0, 220)]);
  } finally {
    try { cineCerrar(); } catch (e) {}
    try { __t.limpiar(); } catch (e) {}
  }
  return { extra: ex };
  })();
""")

# ══════════════════════════════════════════════════════════════════════════════════════════
C('TC-1174',
  'Lote 30 (TAREA 4): las CUATRO valvulas tienen su tabla CALCULADOS, cada una aparece SOLO con '
  'datos que la completen, ninguna escribe un campo del informe, y la de la aortica y la de la '
  'mitral no se movieron',
  r"""
  return (async () => {
  const ex = [];
  const EL = (id) => document.getElementById(id) || null;
  const lim = (x) => __t.l25Lim(x);
  const esp = (ms) => __t.l25Esp(ms);
  try {
  const V = await __t.l29Visor();
  ex.push(['(D1) DENOMINADOR: el visor abre con un trazo espectral declarado y calibrado',
    !!V && V.ok === true, JSON.stringify(V)]);
  if (!V || !V.ok) return { extra: ex };
  const pfx = V.pfx;
  __t.l25Herr(pfx, 'vel');
  await esp(240);

  const calcDe = async (m) => {
    await __t.l28AbrirDop(pfx, m);
    await esp(280);
    const c = EL('cine-calc');
    if (!c) return 'NONODO';
    const t = c.querySelector('table');
    const o = { titulo: c.textContent.indexOf('Calculados') > -1, filas: [] };
    if (t) t.querySelectorAll('tr').forEach(tr => {
      const td = tr.querySelectorAll('td');
      if (td.length < 4) return;
      o.filas.push(lim(td[0].textContent) + '=' + lim(td[1].textContent) + lim(td[2].textContent));
    });
    o.botones = t ? t.querySelectorAll('button').length : 0;
    return o;
  };

  /* ── (A) VACIO: ninguna de las cuatro dibuja su tabla ── */
  const vacio = {};
  for (const m of ['ao', 'mit', 'tri', 'pul']) vacio[m] = await calcDe(m);
  ex.push(['(A1) CONTROL NEGATIVO: sin un solo dato, NINGUNA de las cuatro valvulas dibuja su tabla CALCULADOS',
    ['ao', 'mit', 'tri', 'pul'].every(m => vacio[m] !== 'NONODO' &&
      vacio[m].titulo === false && vacio[m].filas.length === 0),
    JSON.stringify(vacio)]);

  /* ── (B) CON DATOS: las cuatro dibujan la suya. Se siembra por el estado, que es lo que el
     pintor lee, porque lo que esta condicion mide es QUE TABLA SALE y no COMO se cargo. ── */
  const E = _dopEstado();
  Object.assign(E.ao, { vmax: 4, gradMedio: 40, vtiAo: 100, vtiTsvi: 20, diam: 20, pht: 300 });
  Object.assign(E.mit, { ondaE: 80, ondaA: 60, ePrimaSept: 6, ePrimaLat: 8, vtiVmCw: 19, pht: 150 });
  Object.assign(E.tri, { ondaE: 86, ondaA: 54, ePrimaLat: 11.2, vmaxIt: 3 });
  Object.assign(E.pul, { vmaxIp: 2.2, vmaxIpTd: 1.6, diamTsvd: 25, vtiPul: 18 });
  __t.set('peso', '70'); __t.set('talla', '170');
  /* (!) LA FRECUENCIA TAMBIEN SE SIEMBRA: el gasto cardiaco de la tabla de la AORTICA sale
     de ao_fc, que es de SOLO LECTURA para el visor, y sin el la tabla trae CINCO filas en vez
     de seis. Medido: sin la FC publica AVA, AVA indexada, DVI, Vol. sistolico y su indexado.
     Sin sembrarla, el control negativo de abajo mediria una tabla a medio llenar. */
  __t.set('ao_fc', '72');
  await esp(300);
  const lleno = {};
  for (const m of ['ao', 'mit', 'tri', 'pul']) lleno[m] = await calcDe(m);
  ex.push(['(B1) LAS CUATRO VALVULAS TIENEN SU TABLA CALCULADOS, que es lo que este lote vino a hacer',
    ['ao', 'mit', 'tri', 'pul'].every(m => lleno[m] !== 'NONODO' &&
      lleno[m].titulo === true && lleno[m].filas.length > 0),
    ['ao', 'mit', 'tri', 'pul'].map(m => m + '=' + (lleno[m] === 'NONODO' ? 'NONODO' :
      (lleno[m].filas.length + ' filas')).toString()).join(' · ')]);
  ex.push(['(B2) la de la TRICUSPIDE trae sus dos cocientes y la de la PULMONAR sus dos presiones',
    lleno.tri.filas.filter(f => f.indexOf('E/A') === 0).length === 1 &&
    lleno.tri.filas.filter(f => f.indexOf("E/e'") === 0).length === 1 &&
    lleno.pul.filas.filter(f => f.indexOf('PAPm') === 0).length === 1 &&
    lleno.pul.filas.filter(f => f.indexOf('PAPd') === 0).length === 1,
    'tri: ' + lleno.tri.filas.join(', ') + ' · pul: ' + lleno.pul.filas.join(', ')]);
  /* (!) LA AORTICA Y LA MITRAL NO SE MOVIERON: son las dos que ya tenian tabla, y este lote no
     les toco una fila. La lista es exhaustiva por los DOS lados. */
  ex.push(['(B3) CONTROL NEGATIVO: la tabla de la AORTICA sigue con sus SEIS filas de siempre',
    lleno.ao.filas.length === 6 &&
    lleno.ao.filas.filter(f => f.indexOf('AVA por continuidad') === 0).length === 1 &&
    lleno.ao.filas.filter(f => f.indexOf('DVI') === 0).length === 1 &&
    lleno.ao.filas.filter(f => f.indexOf('Gasto cardíaco') === 0).length === 1,
    lleno.ao.filas.join(', ')]);
  ex.push(['(B4) CONTROL NEGATIVO: la de la MITRAL sigue con sus CUATRO -- E/A, E/e prima, AVM por THP y AVM por continuidad',
    lleno.mit.filas.length === 4 &&
    lleno.mit.filas.filter(f => f.indexOf('AVM por THP') === 0).length === 1 &&
    lleno.mit.filas.filter(f => f.indexOf('AVM por continuidad') === 0).length === 1,
    lleno.mit.filas.join(', ')]);

  /* ── (C) SOLO VER: ni un boton, y ni un campo del informe escrito ── */
  ex.push(['(C1) ninguna de las cuatro tablas tiene un solo boton adentro: son de SOLO VER',
    ['ao', 'mit', 'tri', 'pul'].every(m => lleno[m].botones === 0),
    ['ao', 'mit', 'tri', 'pul'].map(m => m + '=' + lleno[m].botones).join(' ')]);
  /* (!) EL CENSO ES DEL FORMULARIO ENTERO, no de los campos que se me ocurren: lo que esta
     condicion mide es que dibujar las cuatro tablas no escriba NADA. */
  const censo = () => { const o = {};
    document.querySelectorAll('input[id], select[id], textarea[id]').forEach(e => {
      o[e.id] = (e.type === 'checkbox' || e.type === 'radio') ? String(e.checked) : String(e.value); });
    return o; };
  const antes = censo();
  for (const m of ['ao', 'mit', 'tri', 'pul']) await calcDe(m);
  await esp(300);
  const despues = censo();
  const cambiados = Object.keys(antes).filter(k => antes[k] !== despues[k]);
  ex.push(['(C2) recorrer las cuatro tablas no escribe NI UN campo del formulario -- censo completo antes y despues',
    cambiados.length === 0,
    'campos censados ' + Object.keys(antes).length + ' · cambiados: ' +
    (cambiados.slice(0, 8).join(', ') || 'ninguno')]);

  /* ── (D) EL EXCEL NO SE MOVIO ── */
  ex.push(['(D2) y el mapa del Excel del Laboratorio sigue en sus 381 claves',
    typeof LAB_XLS_MAP !== 'undefined' && LAB_XLS_MAP.length === 381,
    'LAB_XLS_MAP=' + (typeof LAB_XLS_MAP !== 'undefined' ? LAB_XLS_MAP.length : 'NO EXISTE')]);
  } catch (e) {
    ex.push(['EXCEPCION', false, String(e && e.message || e).slice(0, 220)]);
  } finally {
    try { cineCerrar(); } catch (e) {}
    try { __t.limpiar(); } catch (e) {}
  }
  return { extra: ex };
  })();
""")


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
    r = subprocess.run(['node', '--check', P], capture_output=True, text=True)
    if r.returncode != 0:
        sys.stderr.write('OJO · node --check FALLO tras escribir:\n' + r.stderr[:900] + '\n')
        return 2
    print('OK: %d caso(s) insertado(s) · node --check PASA' % len(CASOS))
    return 0


sys.exit(main())
