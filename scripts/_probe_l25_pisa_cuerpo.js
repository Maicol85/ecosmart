/* Lote 25 — las OCHO filas de cero decimales: siete son tiempos en ms y la octava es la velocidad
   de aliasing, que entra al EROA por PISA. Se mide si el entero puede cruzar un corte. */
(function () {
  const R = {};
  try {
    R.rotulos = ['ia_pht','thp','triv','tde','pisa_val','dt_triv','et_thp','tvia'].map(id => {
      const e = document.getElementById(id);
      const l = (e && e.closest('.fg')) ? e.closest('.fg').querySelector('label') : null;
      return { id: id, rot: l ? String(l.textContent || '').trim().slice(0, 44) : null };
    });
    /* el EROA por PISA: 2*pi*r^2*Valias/Vmax. Se mide el peor caso del redondeo de Valias. */
    R.pisa = (function () {
      const r = 0.60;                  // cm, un radio tipico
      const vmax = 500;                // cm/s
      const f = va => (2 * Math.PI * r * r * va) / vmax;
      const o = [];
      [[37.4, 37], [37.6, 38], [30.4, 30], [40.4, 40]].forEach(p => {
        const a = f(p[0]), b = f(p[1]);
        o.push({ vaCrudo: p[0], vaEntero: p[1],
                 eroaCrudo: Number(a.toFixed(4)), eroaEntero: Number(b.toFixed(4)),
                 deltaPct: Number((100 * (b - a) / a).toFixed(2)),
                 /* los cortes del EROA de la IM: 0,20 y 0,40 cm2 */
                 cruza020: (a < 0.20) !== (b < 0.20),
                 cruza040: (a >= 0.40) !== (b >= 0.40) });
      });
      return o; })();
    /* el peor caso teorico: que Valias tenga que moverse para cruzar un corte */
    R.peor = (function () {
      /* con EROA justo en 0,40: Valias = 0,40*vmax/(2*pi*r^2) */
      const r = 0.60, vmax = 500;
      const vaEn040 = 0.40 * vmax / (2 * Math.PI * r * r);
      return { vaQueDa040: Number(vaEn040.toFixed(3)),
               /* medio cm/s de redondeo sobre ese valor, en porcentaje del EROA */
               pctPorMedioCms: Number((100 * 0.5 / vaEn040).toFixed(2)) };
    })();
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 220); }
  return R;
})()
