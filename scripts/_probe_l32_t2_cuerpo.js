/* LOTE 32 - TAREA 2: cuerpo de la sonda del A/B de las CINCO copias de la cadena de PISA.
   SIN UN DATO DE NINGUN PACIENTE: los doce escenarios son sembrados, con bordes.
   Devuelve las CADENAS que las cinco superficies publican, para compararlas byte por byte. */
(() => {
  const CASOS = [
    { n: 'base',            rMm: 9,   va: 40, vmaxMs: 5,   vti: 150, dtsvi: 20, vtitsvi: 22 },
    { n: 'borde-cx',        rMm: 4,   va: 20, vmaxMs: 4.5, vti: 100, dtsvi: 20, vtitsvi: 22 },
    { n: 'vacio',           rMm: '',  va: '', vmaxMs: '',  vti: '',  dtsvi: '', vtitsvi: '' },
    { n: 'radio-cero',      rMm: 0,   va: 40, vmaxMs: 5,   vti: 150, dtsvi: 20, vtitsvi: 22 },
    { n: 'sin-aliasing',    rMm: 9,   va: '', vmaxMs: 5,   vti: 150, dtsvi: 20, vtitsvi: 22 },
    { n: 'vmax-cero',       rMm: 9,   va: 40, vmaxMs: 0,   vti: 150, dtsvi: 20, vtitsvi: 22 },
    { n: 'vmax-en-cms',     rMm: 9,   va: 40, vmaxMs: 500, vti: 150, dtsvi: 20, vtitsvi: 22 },
    { n: 'sin-vti',         rMm: 9,   va: 40, vmaxMs: 5,   vti: '',  dtsvi: 20, vtitsvi: 22 },
    { n: 'radio-grande',    rMm: 25,  va: 70, vmaxMs: 3,   vti: 220, dtsvi: 20, vtitsvi: 22 },
    { n: 'radio-negativo',  rMm: -9,  va: 40, vmaxMs: 5,   vti: 150, dtsvi: 20, vtitsvi: 22 },
    { n: 'sin-tsvi',        rMm: 9,   va: 40, vmaxMs: 5,   vti: 150, dtsvi: '', vtitsvi: '' },
    { n: 'vtitsvi-cero',    rMm: 9,   va: 40, vmaxMs: 5,   vti: 150, dtsvi: 20, vtitsvi: 0 },
    { n: 'tsvi-en-cm',      rMm: 9,   va: 40, vmaxMs: 5,   vti: 150, dtsvi: 2,  vtitsvi: 22 },
    { n: 'vtitsvi-techo',   rMm: 9,   va: 40, vmaxMs: 5,   vti: 150, dtsvi: 20, vtitsvi: 600 },
    { n: 'tsvi-desbordado', rMm: 9,   va: 40, vmaxMs: 5,   vti: 150, dtsvi: 1e200, vtitsvi: 1e200 },
    { n: 'alias-desbord',   rMm: 9,   va: 1e200, vmaxMs: 5, vti: 150, dtsvi: 20, vtitsvi: 22 },
    /* El escenario que produce un EROA NaN: Infinity / Infinity. Es el que destapo el camino
       que lanzaba, y por eso entra a la tabla. */
    { n: 'eroa-nan',       rMm: 1e200, va: 40, vmaxMs: 1e307, vti: 150, dtsvi: 20, vtitsvi: 22 },
    { n: 'borde-redondeo', rMm: 4,   va: 15, vmaxMs: 2,   vti: 131, dtsvi: 20, vtitsvi: 22 }
  ];
  const pon = (id, val) => {
    const el = document.getElementById(id);
    if (!el) return 'SIN-CAMPO:' + id;
    el.value = (val === '' || val === null || val === undefined) ? '' : String(val);
    return 'ok';
  };
  const leer = id => {
    const el = document.getElementById(id);
    return el ? String(el.textContent == null ? '' : el.textContent) : 'SIN-NODO:' + id;
  };
  const limpiar = () => {
    ['pisa_r','pisa_val','im_vmax','im_itv','ia_pisa_r','ia_pisa_val','ia_vmax_cw','ia_vti',
     'it_pisa_r','it_pisa_val','it_vmax_cw','it_vti','cx_pisa_r','cx_pisa_va','cx_pisa_vmax',
     'cx_pisa_vti','diam_tsvi','itv_tsvi'].forEach(id => pon(id, ''));
  };
  const correr = () => {
    const out = [];
    for (const k of CASOS) {
      limpiar();
      const fila = { caso: k.n };
      /* ---- 2) calcIM_ESC ---- */
      pon('pisa_r', k.rMm); pon('pisa_val', k.va); pon('im_vmax', k.vmaxMs); pon('im_itv', k.vti);
      pon('diam_tsvi', k.dtsvi); pon('itv_tsvi', k.vtitsvi);
      try { calcIM_ESC(); } catch (e) { fila.imERR = String(e && e.message || e).slice(0, 120); }
      fila.im = [leer('eroa-val'), leer('volr-val'), leer('vsvtsvi-val'), leer('freg-val')].join(' | ');
      /* ---- 3) calcIA_ESC ---- */
      pon('ia_pisa_r', k.rMm); pon('ia_pisa_val', k.va); pon('ia_vmax_cw', k.vmaxMs);
      pon('ia_vti', k.vti);
      try { calcIA_ESC(); } catch (e) { fila.iaERR = String(e && e.message || e).slice(0, 120); }
      fila.ia = [leer('ia-eroa'), leer('ia-volr'), leer('ia-freg')].join(' | ');
      /* ---- 4) calcIT_ESC ---- */
      pon('it_pisa_r', k.rMm); pon('it_pisa_val', k.va); pon('it_vmax_cw', k.vmaxMs);
      pon('it_vti', k.vti);
      try { calcIT_ESC(); } catch (e) { fila.itERR = String(e && e.message || e).slice(0, 120); }
      fila.it = [leer('it-eroa'), leer('it-volr')].join(' | ');
      /* ---- 1) cxPisa. SU RADIO ESTA EN cm: se pasa el MISMO dato fisico (mm/10) y ademas el
              numero crudo, para documentar la diferencia de unidad. ---- */
      for (const [et, rr] of [['cm', (k.rMm === '' ? '' : k.rMm / 10)], ['crudo', k.rMm]]) {
        pon('cx_pisa_r', rr); pon('cx_pisa_va', k.va); pon('cx_pisa_vmax', k.vmaxMs);
        pon('cx_pisa_vti', k.vti);
        try { cxPisa(); } catch (e) { fila['cxERR_' + et] = String(e && e.message || e).slice(0, 120); }
        fila['cx_' + et] = [leer('cx-pisa-ero'), leer('cx-pisa-vr')].join(' | ');
      }
      /* ---- 5) exportador de Excel ---- */
      try {
        const inf = { campos: { pisa_r: String(k.rMm), pisa_val: String(k.va),
                                im_vmax: String(k.vmaxMs), im_itv: String(k.vti),
                                diam_tsvi: String(k.dtsvi), itv_tsvi: String(k.vtitsvi) } };
        const r = _labExcelRow(inf);
        fila.xls = String(r['EROA IM (mm²)']) + ' | ' + String(r['Vol R IM (ml)']);
      } catch (e) { fila.xls = 'ERR:' + String(e && e.message || e).slice(0, 120); }
      out.push(fila);
    }
    limpiar();
    return out;
  };
  const hayDueno = () => (typeof window._pisaCadena === 'function');
  window.__l32t2 = { correr: correr, hayDueno: hayDueno };
  return { casos: CASOS.length, hayDueno: hayDueno() };
})()
