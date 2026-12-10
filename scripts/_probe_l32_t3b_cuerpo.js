(() => {
  const g = id => document.getElementById(id);
  const pon = (id, v) => { const e = g(id); if (e) e.value = String(v); return !!e; };
  const txt = id => { const e = g(id); return e ? String(e.textContent || '') : 'SIN-NODO'; };
  window.__l32t3b = {
    probar: () => {
      ['pisa_r','pisa_val','im_vmax','im_itv','diam_tsvi','itv_tsvi','im_dtsvi','im_itsvi']
        .forEach(id => pon(id, ''));
      pon('pisa_r', 4); pon('pisa_val', 15); pon('im_vmax', 1.8); pon('im_itv', 140);
      pon('diam_tsvi', 16); pon('itv_tsvi', 14);
      try { calcIM_ESC(); } catch (e) {}
      const r = { eroa: txt('eroa-val'), volr: txt('volr-val'), vsv: txt('vsvtsvi-val'),
                  fr: txt('freg-val') };
      r.campos = {};
      ['diam_tsvi','itv_tsvi','im_dtsvi','im_itsvi'].forEach(id => {
        const e = g(id); r.campos[id] = e ? ('valor=' + e.value) : 'NO EXISTE'; });
      return r;
    }
  };
  return { ok: true };
})()
