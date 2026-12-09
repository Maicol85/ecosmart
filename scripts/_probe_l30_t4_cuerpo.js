/* Lote 30 - TAREA 4: las tablas CALCULADOS de la tricuspide y de la pulmonar.
   Lo que importa medir no es que la tabla salga: es que CADA VALOR de a exactamente lo mismo
   que el informe. Asi que se mide con el GESTO REAL -- medir en el visor, cargar al informe
   tocando los circulos -- y despues se comparan las dos superficies sobre el MISMO paciente.
   SIN UN DATO DE NINGUN PACIENTE: los numeros son sembrados. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  try {
    const jpg = new Uint8Array([255, 216, 255, 217]);
    const REG = [{ fmt: 3, tipo: 3, ux: 4, uy: 7, dx: 0.003, dy: -2,
                   x0: 0, y0: 0, x1: 600, y1: 500, rx0: 0, ry0: 250, rvy: 0 }];
    const mk = n => ({ nombre: n, cuadros: 8,
      d: { frags: Array(8).fill(jpg), cols: 600, filas: 500, msCuadro: 40, regiones: REG } });
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    _cineAbrir([mk('IMG-x')]); await esp(500);
    const P = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(P + 'cine-medir').click();
    await esp(320);

    const calcTabla = () => {
      const c = g('cine-calc'); if (!c) return 'NONODO';
      const t = c.querySelector('table');
      if (!t) return [];
      const o = [];
      t.querySelectorAll('tr').forEach(tr => {
        const tds = tr.querySelectorAll('td');
        if (tds.length < 4) return;
        o.push({ rot: lim(tds[0].textContent), val: lim(tds[1].textContent),
                 uni: lim(tds[2].textContent), de: lim(tds[3].textContent) });
      });
      return o;
    };
    const tituloCalc = () => {
      const c = g('cine-calc'); if (!c) return 'NONODO';
      return c.textContent.indexOf('Calculados') > -1;
    };
    const abrir = async (est) => { const b = g(P + 'cine-est-' + est); if (b) b.click(); await esp(340); };
    const tocarCirc = async (campo) => {
      const c = g('dop-cajon');
      const b = c ? c.querySelector('[data-med-circ="' + campo + '"]') : null;
      if (!b) return 'NOBOTON';
      b.click(); await esp(380); return 'ok';
    };

    /* ══ CONTROL NEGATIVO (A): sin un solo dato, ninguna de las dos tablas aparece ═══════ */
    const bV = g(P + 'cine-med-vel'); if (bV) bV.click(); await esp(300);
    await abrir('tri');
    R.a_triVacia = { hayTitulo: tituloCalc(), filas: calcTabla() };
    await abrir('pul');
    R.a_pulVacia = { hayTitulo: tituloCalc(), filas: calcTabla() };

    /* ══ (B) TRICUSPIDE: medir las tres ondas y comparar contra el informe ═══════════════ */
    await abrir('tri');
    const medir = (campo, tipo, dato) => {
      try { dopArmar(campo); _dopCapturar(tipo, dato); return _dopEstado().tri[campo.split('.')[1]]; }
      catch (e) { return 'ERR:' + e.message; }
    };
    R.b_sembrado = {
      ondaE: medir('tri.ondaE', 'vel', { ms: 0.86, mmHg: 2.96 }),
      ondaA: medir('tri.ondaA', 'vel', { ms: 0.54, mmHg: 1.17 }),
      ePrimaLat: medir('tri.ePrimaLat', 'vel', { ms: 0.112, mmHg: 0.05 })
    };
    await esp(300);
    R.b_calcVisor = calcTabla();
    /* y lo que el DUEÑO publica con los mismos tres numeros */
    R.b_porDueno = (function () {
      try { const r = dopTricEstado({ dt_onda_e: 86, dt_onda_a: 54, dt_eprime_lat: 11.2 });
            return { ea: r.ea, eep: r.eep }; } catch (e) { return 'ERR'; }
    })();
    /* ── EL GESTO REAL: los tres circulos cargan el informe ── */
    R.b_circ = { ondaE: await tocarCirc('tri.ondaE'), ondaA: await tocarCirc('tri.ondaA'),
                 ePrimaLat: await tocarCirc('tri.ePrimaLat') };
    await esp(500);
    R.b_campos = { dt_onda_e: (g('dt_onda_e') || {}).value, dt_onda_a: (g('dt_onda_a') || {}).value,
                   dt_eprime_lat: (g('dt_eprime_lat') || {}).value };
    /* ── LA COMPARACION QUE IMPORTA: el visor contra las dos celdas del informe ── */
    R.b_informe = { dt_ea: lim((g('dt_ea') || {}).textContent),
                    dt_ee_prime: lim((g('dt_ee_prime') || {}).textContent) };
    R.b_calcTrasCirculo = calcTabla();

    /* ══ (C) PULMONAR: las dos velocidades de la IP, con y sin VCI ═══════════════════════ */
    await abrir('pul');
    const medirP = (campo, tipo, dato) => {
      try { dopArmar(campo); _dopCapturar(tipo, dato); return _dopEstado().pul[campo.split('.')[1]]; }
      catch (e) { return 'ERR:' + e.message; }
    };
    R.c_sembrado = { vmaxIp: medirP('pul.vmaxIp', 'vel', { ms: 2.2, mmHg: 19.36 }),
                     vmaxIpTd: medirP('pul.vmaxIpTd', 'vel', { ms: 1.6, mmHg: 10.24 }) };
    await esp(320);
    /* SIN VCI: tiene que publicar el GRADIENTE y decirlo */
    R.c_sinVci = { calc: calcTabla(),
                   padPsap: (function () { try { return _dopDerivados().padPsap; } catch (e) { return 'ERR'; } })() };
    /* y lo que el informe publica con lo mismo: `calcIP` sin PmAD */
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles: true })); } };
    sv('ip_vmax', '2.2'); sv('ip_vtd', '1.6');
    await esp(420);
    R.c_informeSinVci = { papm: lim((g('ip-papm-row') || {}).textContent),
                          papd: lim((g('ip_papd') || {}).value) };

    /* CON VCI: se suma la presion, y la MISMA que la PSAP de la tricuspide */
    await abrir('tri');
    try { dopArmar('tri.vciDiam'); } catch (e) {}
    try { _dopCorregirAplicar('tri.vciDiam', '24'); } catch (e) { R.c_errVci = String(e.message); }
    await esp(260);
    try { _dopVciColClic('<50'); } catch (e) { R.c_errCol = String(e.message); }
    await esp(420);
    R.c_padPsap = (function () { try { const D = _dopDerivados();
      return { padPsap: D.padPsap, fuente: D.padPsapFuente, prov: D.padPsapProv }; } catch (e) { return 'ERR'; } })();
    await abrir('pul');
    R.c_conVci = calcTabla();
    /* el informe con la misma PmAD */
    R.c_informeConVci = { pmad: (g('pmad') || {}).value,
                          papm: lim((g('ip-papm-row') || {}).textContent),
                          papd: lim((g('ip_papd') || {}).value) };

    /* ══ (C2) EL CASO QUE CONVERGE: con la VCI cargada al informe por su CIRCULO, las dos
       superficies tienen que publicar EL MISMO numero y la palabra «provisoria» desaparecer. ══ */
    await abrir('tri');
    R.c2_circVci = await tocarCirc('tri.vciDiam');
    await esp(620);
    R.c2_informe = { vci_diam: (g('vci_diam') || {}).value, pmad: (g('pmad') || {}).value,
                     papm: lim((g('ip-papm-row') || {}).textContent),
                     papd: lim((g('ip_papd') || {}).value) };
    R.c2_padPsap = (function () { try { const D = _dopDerivados();
      return { padPsap: D.padPsap, fuente: D.padPsapFuente, prov: D.padPsapProv }; } catch (e) { return 'ERR'; } })();
    await abrir('pul');
    R.c2_calcVisor = calcTabla();

    /* ══ (D) las filas `calc` VIAJAN en la imagen guardada, aunque no esten en la tabla ══ */
    R.d_viajan = (function () {
      try {
        const marcar = (m) => _dopFilas(m).filter(f => f[8] === 'calc').map(f => String(f[0]));
        const pant = (m) => _dopFilasPantalla(m).map(f => String(f[0]));
        return { triCalc: marcar('tri'), triPantalla: pant('tri').length,
                 pulCalc: marcar('pul'), pulPantalla: pant('pul').length,
                 triCalcEnPantalla: pant('tri').filter(r => /E\/A|E\/e/.test(r)),
                 pulCalcEnPantalla: pant('pul').filter(r => /PAPm|PAPd/.test(r)) };
      } catch (e) { return 'ERR:' + e.message; }
    })();

    /* ══ (E) CONTROL NEGATIVO: las tablas de la aortica y la mitral no cambiaron ═════════ */
    await abrir('ao');
    R.e_ao = calcTabla();
    await abrir('mit');
    R.e_mit = calcTabla();
  } catch (e) { R.FATAL = String(e && e.message || e); }
  return R;
})()
