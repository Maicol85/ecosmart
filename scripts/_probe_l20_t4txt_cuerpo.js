/* LOTE 20 (al retomar) - QUE DICE HOY cada panel de deformacion y su globo.
   Se mide el TEXTO REAL para escribir las condiciones contra el, y no contra uno inventado. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  try { const lo = g('login-overlay'); if (lo) lo.style.display = 'none'; } catch (e) {}
  /* /!\ SIN ESTA CLAVE medHerramienta('strain') CAE A 'dist' y los tres botones de deformacion
     NO EXISTEN: la primera corrida de esta sonda midio «NO HAY BOTON» sobre una app sana. Es la
     trampa que esta casa ya tiene escrita. */
  try { localStorage.setItem('ett_deformacion', '1'); if (typeof eeDefSync === 'function') eeDefSync(); } catch (e) {}
  const jpg = new Uint8Array([255,216,255,217]);
  const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
  const mk = (n,c) => ({ nombre:n, cuadros:(c||1),
    d:{ frags: Array.from({length:(c||1)}, () => jpg), cols:600, filas:500, msCuadro:40, regiones:REG } });
  /* /!\ EL GLOBO DEL PANEL NO SE LEE POR [data-vinfo]: se lee por _medPanelInfo, que es lo que
     usan los casos de esta bateria. La primera corrida midio «NO HAY BOTON» con los tres globos
     presentes. */
  const gl = (clave) => { try {
    return (((window._medPanelInfo && _medPanelInfo(clave)) || {}).txts || []).join(' || ');
  } catch (e) { return 'ERR ' + e.message; } };
  try {
    _cineAbrir([mk('L.dcm', 8)], 'bib');
    await esp(380);
    g('cine-medir').click(); await esp(220);
    const barra = () => { const n = g('cine-med-barra') || g('cine-side'); return n ? (n.textContent||'') : 'NO HAY BARRA'; };
    for (const h of ['str','lars','vd']) {
      const b = g('cine-med-' + h);
      if (!b) { o['falta_'+h] = true; continue; }
      b.click(); await esp(300);
      o['panel_'+h] = barra().replace(/\s+/g,' ').trim().slice(0, 900);
    }
    /* LOS TRES PASOS DEL LARS: el paso se dibuja mientras FALTA un trazado, asi que se fuerza
       el indice y se lee la columna en cada uno. */
    try {
      const b = g('cine-med-lars'); if (b) { b.click(); await esp(260); }
      for (let k = 0; k < 3; k++) {
        try { if (typeof _lars === 'object' && _lars) { _lars.paso = k; if (_lars.trazos) { _lars.trazos.min = (k>0?{bordeCm:8}:null); _lars.trazos.max = (k>1?{bordeCm:11}:null); _lars.trazos.preA = null; } } } catch (e) {}
        try { if (typeof _medEstado === 'function') _medEstado(); } catch (e) {}
        await esp(220);
        o['lars_paso' + k] = barra().replace(/\s+/g,' ').trim().slice(0, 700);
      }
    } catch (e) { o.err.push('pasos: ' + String(e && e.message || e)); }
    await esp(150);
    o.globo_str  = gl('str-metodo').replace(/\s+/g,' ').trim().slice(0,700);
    o.globo_lars = gl('lars-metodo').replace(/\s+/g,' ').trim().slice(0,900);
    o.globo_vd   = gl('vd-metodo').replace(/\s+/g,' ').trim().slice(0,700);
  } catch (e) { o.err.push(String(e && e.message || e)); }
  return o;
})()
