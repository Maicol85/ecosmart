/* LOTE 20 (al retomar) - LA CAUSA DEL ROJO DE TC-1107: el caso se contamina a si mismo.
   Se mide el ciclo ocultar->volver DOS veces sobre la MISMA escena:
     (1) con la reproduccion QUIETA  -> tiene que conservar todo
     (2) despues de REPRODUCIR        -> el cuadro avanza, y eso NO es culpa de ocultar
   Si (1) conserva y (2) solo difiere en el cuadro y en las lineas de ESE cuadro, el producto
   esta sano y lo que esta mal es contra QUE foto compara el caso. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const vis = n => { try { if (!n) return false; const cs = getComputedStyle(n);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; } catch (e) { return false; } };
  const jpg = new Uint8Array([255,216,255,217]);
  const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
  const mk = (n,c) => ({ nombre:n, cuadros:(c||1),
    d:{ frags: Array.from({length:(c||1)}, () => jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
  try { const lo = g('login-overlay'); if (lo) lo.style.display = 'none'; } catch (e) {}
  try {
    _cineAbrir([mk('L1.dcm', 8)], 'bib');
    await esp(360);
    g('cine-medir').click(); await esp(220);
    cineIr(3); await esp(160);
    medHerramienta('dist');
    const cl = async (x,y) => { const cv = g('cine-med'); const r = cv.getBoundingClientRect();
      cv.dispatchEvent(new MouseEvent('click', { bubbles:true,
        clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }));
      await esp(100); };
    await cl(60,60); await cl(160,60);
    const foto = () => ({ ovVis: vis(g('cine-ov')), herr:_medHerr, grupo:_medGrupo, medOn:_medOn,
      lineas:(_medLineas||[]).length, cuadroA:(_vistaA.datos?_vistaA.datos.cuadro:null),
      datosA:!!_vistaA.datos, oculto:_cineOculto, corre:!!(_vistaA.datos&&_vistaA.datos.timer) });

    /* ===== (1) CON LA REPRODUCCION QUIETA ===== */
    o.q_antes = foto();
    g('cine-cerrar').click(); await esp(380);
    o.q_oculto = foto();
    cineVolver(); await esp(380);
    o.q_vuelto = foto();
    const same = (a,b) => JSON.stringify(Object.assign({},a,{ovVis:0,oculto:0})) ===
                          JSON.stringify(Object.assign({},b,{ovVis:0,oculto:0}));
    o.quietoConserva = same(o.q_antes, o.q_vuelto);

    /* ===== (2) DESPUES DE REPRODUCIR ===== */
    _vCon(_vistaA, function () { cineToggle(); });
    await esp(300);
    o.repCorre = !!(_vistaA.datos && _vistaA.datos.timer);
    o.r_antesDeOcultar = foto();          /* ya con el cuadro corrido */
    g('cine-cerrar').click(); await esp(380);
    o.r_oculto = foto();
    cineVolver(); await esp(380);
    o.r_vuelto = foto();
    /* lo que el caso compara HOY: contra la foto del principio */
    o.contraLaFotoVieja = same(o.q_antes, o.r_vuelto);
    /* lo que CORRESPONDE comparar: contra la foto de justo antes de ocultar */
    o.contraLaFotoJusta = same(o.r_antesDeOcultar, o.r_vuelto);
    /* ===== (3) LA PIEZA QUE DECIDE: volver AL CUADRO 3 repone la linea =====
       Si la repone, no se perdio NADA: lo medido esta atado a su cuadro -lote 11 (2.2) y lote 16
       (TAREA 2)- y lo que la reproduccion movio es el CUADRO, no la medicion. */
    cineIr(3); await esp(300);
    o.trasVolverAlCuadro3 = foto();
    o.laLineaVuelve = (o.trasVolverAlCuadro3.lineas === 1 && o.trasVolverAlCuadro3.cuadroA === 3);

    /* y lo medido del cuadro 3 sigue guardado en el almacen por cuadro */
    o.porCuadro = (function () { try {
      const m = (typeof _medPorCuadro !== 'undefined' && _medPorCuadro) ? _medPorCuadro : null;
      if (!m) return 'NO HAY ALMACEN';
      const ks = Object.keys(m);
      return { claves: ks, conLineas: ks.filter(k => (m[k] && (m[k].lineas||[]).length)) };
    } catch (e) { return 'ERR ' + e.message; } })();
  } catch (e) { o.err.push(String(e && e.message || e)); }
  return o;
})()
