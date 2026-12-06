/* Lote 25 — TAREA 4. El selector 5/10/15 se fue; la PmAD sale del informe y, si falta, de
   `pmadEstimar` sobre la VCI del visor; la PSAP del visor es IGUAL a la del informe; el selector
   de colapso queda. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const filaPSAP = () => { let s0 = null;
    document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
      if (/PSAP/.test(txt(tr))) s0 = lim(txt(tr)).slice(0, 70); });
    return s0; };
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = n => ({ nombre:n, cuadros:8,
      d:{ frags:Array(8).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v2) => { const e = g(id); if (e) { e.value = v2;
      e.dispatchEvent(new Event('input', { bubbles:true })); } };
    const ss = (id, v2) => { const e = g(id); if (e) { e.value = v2;
      e.dispatchEvent(new Event('change', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170'); await esp(140);

    /* la funcion y los valores de la app, para el contrato */
    R.app = { pmadEstimar: typeof pmadEstimar === 'function',
      corte: (typeof VCI_DIAM_DILATADA_MIN !== 'undefined') ? VCI_DIAM_DILATADA_MIN : null,
      tabla: [[19,'>50'],[19,'<50'],[21,'>50'],[21,'<50'],[25,'>50'],[25,'<50']].map(p => {
        const r2 = pmadEstimar(p[0], p[1]); return [p[0], p[1], r2 ? r2.pmad : null]; }),
      dopPVCexiste: typeof window.dopPVC };

    _cineAbrir([mk('A4C-fix')]); await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    try { _vCon(_vistaA, () => dopModo('tri')); } catch (e) {}
    await esp(320);

    /* (A) EL SELECTOR SE FUE y el de colapso QUEDA */
    R.selector = {
      pvcBotones: document.querySelectorAll('[data-dop-pvc]').length,
      textoPVCestimada: /PVC estimada/.test(lim(txt(g('cine-dop-slot') || g('dop-cajon') || document.body))),
      colapsoBotones: Array.prototype.map.call(document.querySelectorAll('[data-dop-vcicol]'),
        b => ({ v: b.getAttribute('data-dop-vcicol'), t: lim(txt(b)) })) };

    /* (B) SIN NINGUN INSUMO: no hay PmAD y no hay PSAP, y se declara */
    try { const E = _dopEstado(); E.tri.vmaxIt = 3.17; E.tri.vciDiam = null; E.tri.vciCol = ''; } catch (e) {}
    try { _dopRender(); } catch (e) {}
    await esp(300);
    R.sinInsumos = { pmad: _dopDerivados().padPsap, fuente: _dopDerivados().padPsapFuente,
                     psap: _dopDerivados().psap, gradIt: _dopDerivados().gradIt,
                     fila: filaPSAP() };

    /* (C) CON LA VCI DEL VISOR: la calcula y la marca PROVISORIA */
    try { const E = _dopEstado(); E.tri.vciDiam = 19.4; E.tri.vciCol = '>50'; } catch (e) {}
    try { _dopRender(); } catch (e) {}
    await esp(320);
    const D1 = _dopDerivados();
    R.conVisor = { pmad: D1.padPsap, fuente: D1.padPsapFuente, psap: D1.psap,
      /* y lo que `pmadEstimar` da con los MISMOS insumos: tiene que ser el mismo numero */
      pmadDeLaApp: (function () { const e = pmadEstimar(19.4, '>50'); return e ? e.pmad : null; })(),
      fila: filaPSAP(), campoPmad: (typeof v === 'function') ? v('pmad') : null };

    /* (D) CON LA VCI EN EL FORMULARIO: la PSAP del visor = la del informe, por construccion */
    sv('vci_diam', '25'); ss('vci_col', '<50');
    await esp(420);
    try { _dopRender(); } catch (e) {}
    await esp(320);
    const D2 = _dopDerivados();
    R.conInforme = { pmad: D2.padPsap, fuente: D2.padPsapFuente, psap: D2.psap,
      campoPmad: (typeof v === 'function') ? v('pmad') : null,
      campoHemoPvc: (function () { const e = g('hemo_pvc'); return e ? e.value : null; })(),
      fila: filaPSAP(),
      /* LA PSAP DEL INFORME, por su propio dueño */
      psapInforme: (function () { try {
        if (typeof calcPSAP === 'function') { calcPSAP(); }
        const e = g('psap_calc'); return e ? e.value : null; } catch (x) { return 'ERR'; } })(),
      /* y la del visor con la MISMA VRT */
      vrt: (function () { try { return _dopEstado().tri.vmaxIt; } catch (x) { return null; } })() };

    /* (E) y si el visor tiene OTRA VCI, manda la del informe */
    try { const E = _dopEstado(); E.tri.vciDiam = 19.4; E.tri.vciCol = '>50'; } catch (e) {}
    try { _dopRender(); } catch (e) {}
    await esp(320);
    const D3 = _dopDerivados();
    R.informeManda = { pmad: D3.padPsap, fuente: D3.padPsapFuente, psap: D3.psap,
      campoPmad: (typeof v === 'function') ? v('pmad') : null, fila: filaPSAP() };

    /* (F) la meta del guardado publica la PmAD y no el campo muerto */
    R.meta = (function () { try { const m = _dopMetaGuardado();
      return { pmad: m ? m.pmad : null, fuente: m ? m.pmadFuente : null,
               pvcVieja: (m && 'pvc' in m) ? m.pvc : 'ausente' }; } catch (x) { return { ERR: String(x) }; } })();
    /* (H) LA MITAD QUE IMPORTA: la PSAP del visor IGUAL a la del informe, con la MISMA VRT
       sembrada en los DOS lados y la VCI en el formulario. Es lo que la orden pide con esas
       palabras, y no se puede dar por cierto sin medirlo. */
    sv('vmax_it', '3.17');
    await esp(520);
    try { if (typeof calcTri === 'function') calcTri(); } catch (e) {}
    try { if (typeof calcPSAP === 'function') calcPSAP(); } catch (e) {}
    await esp(420);
    try { _dopRender(); } catch (e) {}
    await esp(320);
    R.igualdad = (function () {
      const D = _dopDerivados();
      const campo = (function () { const e = g('psap_calc'); return e ? String(e.value || '') : ''; })();
      const visorRedondeado = (D.psap == null) ? null : Number(D.psap).toFixed(0);
      const campoNum = campo === '' ? null : parseFloat(campo);
      return { psapVisor: D.psap, visorRedondeado: visorRedondeado,
               psapInformeCampo: campo, psapInformeNum: campoNum,
               padPsap: D.padPsap, fuente: D.padPsapFuente,
               vrtVisor: (function () { try { return _dopEstado().tri.vmaxIt; } catch (x) { return null; } })(),
               vrtCampo: (typeof v === 'function') ? v('vmax_it') : null,
               pmadCampo: (typeof v === 'function') ? v('pmad') : null,
               /* la igualdad, al redondeo con que las dos se publican */
               iguales: (visorRedondeado != null && campoNum != null &&
                         Math.abs(Number(visorRedondeado) - campoNum) < 0.51),
               filaVisor: filaPSAP() };
    })();

    /* (G2) UNA SOLA PmAD en el visor: la fila «PmAD (VCI)» y la de la PSAP, el mismo numero */
    R.unaSolaPmad = (function () { try {
      const o = [];
      document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
        const t0 = lim(txt(tr));
        if (/PmAD|PSAP/.test(t0)) o.push(t0.slice(0, 56)); });
      return o; } catch (x) { return ['ERR']; } })();
    /* (G) el descargo de la PSAP sigue saliendo con el rotulo nuevo */
    R.descargo = (function () { try {
      const S = _dopSeccionesGuardado(); const d = _dopDiscDe(S);
      return { n: d.length, hayPsap: d.some(x => /PSAP|aur[ií]cula derecha|auricular derecha/i.test(x)) };
    } catch (x) { return { ERR: String(x) }; } })();
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
