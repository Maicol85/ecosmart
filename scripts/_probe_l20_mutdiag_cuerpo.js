/* Que cambia CADA mutacion sobreviviente de TC-1107: se mide el estado en los puntos clave. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  try { const lo = g('login-overlay'); if (lo) lo.style.display = 'none'; } catch (e) {}
  const jpg = new Uint8Array([255,216,255,217]);
  const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
  const mk = (n,c) => ({ nombre:n, cuadros:(c||1),
    d:{ frags: Array.from({length:(c||1)}, () => jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
  const foto = () => ({ medOn:_medOn, herr:_medHerr, grupo:_medGrupo,
    lineas:(_medLineas||[]).length, oculto:(typeof _cineOculto!=='undefined'?_cineOculto:'?'),
    datosA:!!_vistaA.datos, vistas:(typeof _vTodas==='function'?_vTodas().length:null),
    simp:!!_vistaA.simp, cuadroA:(_vistaA.datos?_vistaA.datos.cuadro:null),
    medOnVistaA:(_vistaA?_vistaA.medOn:null) });
  try {
    _cineAbrir([mk('L1.dcm', 8)], 'bib');
    await esp(380);
    g('cine-medir').click(); await esp(240);
    cineIr(3); await esp(160);
    medHerramienta('dist');
    const cl = async (x,y) => { const cv = g('cine-med'); const r = cv.getBoundingClientRect();
      cv.dispatchEvent(new MouseEvent('click', { bubbles:true,
        clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }));
      await esp(100); };
    await cl(60,60); await cl(160,60);
    if (typeof _simpIniciar === 'function') _simpIniciar();
    await esp(160);
    o.antes = foto();
    g('cine-cerrar').click(); await esp(400);
    o.ocultado = foto();
    cineVolver(); await esp(400);
    o.vuelto = foto();
    /* mut 04: descartar con el visor SIN datos */
    o.m04 = (function () { try {
      _vistaA.datos = null;
      if (_vistaB) _vistaB.datos = null;
      cineOcultar();
      return { trasOcultarSinDatos_oculto: _cineOculto,
               ovVis: (function(){ const n=g('cine-ov'); return !!(n && getComputedStyle(n).display!=='none'); })(),
               botFijo: (function(){ const n=g('cine-volver-fijo'); return !!(n && getComputedStyle(n).display!=='none'); })() };
    } catch (e) { return 'ERR ' + e.message; } })();
  } catch (e) { o.err.push(String(e && e.message || e)); }
  return o;
})()
