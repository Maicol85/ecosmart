/* Lote 27 - TAREA 0: reproducir el sintoma del medico ANTES de tocar nada.
   Informe con VCI 10 mm; en el visor la VCI se mide en 22 mm, colapso «<50 %», SIN tocar el
   circulo. Lo esperado por la regla: 22 mm con <50 da 15 mmHg. Lo que sale hoy: 8 (de los 10 mm
   del informe, que no se ven). */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
  const vv = id => { const e = g(id); return e ? String(e.value == null ? '' : e.value) : null; };
  const filaQue = re => { let o = null;
    document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
      const t = lim(txt(tr)); if (re.test(t)) o = t.slice(0, 90); });
    return o; };
  try {
    const jpg = new Uint8Array([255,216,255,217]);
    const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
    const mk = n => ({ nombre:n, cuadros:8,
      d:{ frags:Array(8).fill(jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
    const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
      e.dispatchEvent(new Event('input', { bubbles:true }));
      e.dispatchEvent(new Event('change', { bubbles:true })); } };
    try { limpiarCampos(true); } catch (e) {}
    try { imgVaciar(); } catch (e) {}
    try { cineCerrar(); } catch (e) {}
    await esp(260);
    try { const o = g('cine-ov'); if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
    sv('peso','70'); sv('talla','170'); await esp(140);
    _cineAbrir([mk('IT-fix')]); await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    try { _vCon(_vistaA, () => { if (_medGrupo !== 'dop') medGrupoToggle('dop'); }); } catch (e) {}
    await esp(220);
    try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'tri') dopModo('tri'); }); } catch (e) {}
    await esp(300);
    /* DENOMINADOR: el selector del colapso tiene que estar a la vista o no hay nada que medir */
    R.denominador = { selectorVisible: !!document.querySelector('[data-dop-vcicol]'),
                      cajonTri: (function(){ try { return _dopEstado().modo; } catch(e){ return 'ERR'; } })(),
                      medOn: !!_medOn };
    const tocar = async (which) => {
      const b = Array.prototype.filter.call(document.querySelectorAll('[data-dop-vcicol]'),
        x => x.getAttribute('data-dop-vcicol') === which)[0];
      if (!b) return false;
      b.click(); await esp(520); return true;
    };
    const foto = () => { let D = null; try { D = _dopDerivados(); } catch (e) { D = null; }
      return {
        vciVisor: (function(){ try { return _dopEstado().tri.vciDiam; } catch(e){ return 'ERR'; } })(),
        vciApp: vv('vci_diam'), colApp: vv('vci_col'),
        pmadApp: vv('pmad'), psapApp: vv('psap_calc'),
        padPsapVisor: D ? D.padPsap : 'ERR', fuente: D ? D.padPsapFuente : 'ERR',
        psapVisor: D ? D.psap : 'ERR', gradIt: D ? D.gradIt : 'ERR',
        filaPSAP: filaQue(/^PSAP/), filaPmAD: filaQue(/^PmAD/), filaVCI: filaQue(/^Diam VCI/),
        reglaDice: (function(){ try { const e = pmadEstimar(22, '<50'); return e ? e.pmad : null; } catch(x){ return 'ERR'; } })()
      }; };
    /* ══ EL SINTOMA EXACTO DEL MEDICO ══ */
    sv('vci_diam','10'); sv('vmax_it','3.5'); await esp(320);
    try { const E = _dopEstado(); E.tri.vmaxIt = 3.5; E.tri.vciDiam = 22; } catch (e) {}
    try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
    await esp(320);
    await tocar('<50');
    R.sintoma = foto();
    /* ¿el circulo de la VCI esta rojo? ¿que dice su estado? */
    R.circulo = (function () { try {
      const e = _medCircEstado('tri.vciDiam', 22);
      return { caso: e ? e.caso : null, ok: e ? e.ok : null, app: e ? e.app : null, vis: e ? e.vis : null };
    } catch (x) { return 'ERR'; } })();
    /* ══ Y DESPUES DE TOCAR EL CIRCULO: el medico midio 15 y 31 ══ */
    const cir = Array.prototype.filter.call(
      document.querySelectorAll('#cine-ov [data-med-circ]'),
      b => b.getAttribute('data-med-circ') === 'tri.vciDiam')[0] || null;
    R.circuloExiste = !!cir;
    if (cir) { cir.click(); await esp(420);
      /* el caso 'difiere' PREGUNTA con el cartel propio: hay que contestarlo */
      /* TRAMPA DE ESTA CASA: el cartel de `preguntaProp` lleva la marca `data-borr-conf`, NO
         `data-ped-prop` -- eso es `pedirProp`. Y se busca por su marca propia y no como «el
         primer [role=dialog] visible», que con uno que dejo abierto otro caso es el AJENO. */
      const ovc = document.querySelector('[data-borr-conf]');
      R.cartelSalio = !!ovc;
      R.cartelTexto = ovc ? lim(txt(ovc)).slice(0, 220) : null;
      const ok = ovc ? Array.prototype.filter.call(ovc.querySelectorAll('button'),
        b => /sustituir/i.test(String(b.textContent || '')))[0] : null;
      if (ok) { ok.click(); await esp(680); }
      else if (ovc) { document.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape', bubbles:true })); }
    }
    R.trasTocar = foto();
    /* ══ CONTROL NEGATIVO: sin VCI en el visor, la del informe tiene que seguir mandando ══ */
    try { const E = _dopEstado(); E.tri.vciDiam = null; } catch (e) {}
    sv('vci_diam','10'); await esp(260);
    try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
    await esp(320);
    R.controlNeg = foto();
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
