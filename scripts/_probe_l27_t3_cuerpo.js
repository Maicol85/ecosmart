/* Lote 27 - TAREA 3 (L26-g): los DOS cocientes que el lote 26 no pudo comparar contra el campo
   de la app -- E/e' promedio y E/A-. Mismas entradas en los dos lados. */
(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const lim = s => String(s || '').replace(/\s+/g, ' ').trim();
  const txt = n => (n ? String(n.textContent || '') : '');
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
    _cineAbrir([mk('MIT-fix')]); await esp(420);
    const pA = (_vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
    if (!_medOn) g(pA + 'cine-medir').click();
    await esp(300);
    try { _vCon(_vistaA, () => { if (_medGrupo !== 'dop') medGrupoToggle('dop'); }); } catch (e) {}
    await esp(220);
    try { _vCon(_vistaA, () => { const E = _dopEstado(); if (E.modo !== 'mit') dopModo('mit'); }); } catch (e) {}
    await esp(300);
    const caso = async (E, A, sep, lat) => {
      /* LADO VISOR: su propio almacen */
      try { const S = _dopEstado(); S.mit.ondaE = E; S.mit.ondaA = A;
            S.mit.ePrimaSept = sep; S.mit.ePrimaLat = lat; } catch (e) {}
      try { _vCon(_vistaA, () => _dopRender()); } catch (e) {}
      /* LADO APP: los campos del formulario, con su propio recalculo */
      sv('onda_e', E == null ? '' : String(E));
      sv('onda_a', A == null ? '' : String(A));
      sv('e_sep',  sep == null ? '' : String(sep));
      sv('e_lat',  lat == null ? '' : String(lat));
      try { if (typeof calcDiastol === 'function') calcDiastol(); } catch (e) {}
      await esp(360);
      let D = null; try { D = _dopDerivados(); } catch (e) {}
      /* la celda del visor, tal como se publica */
      const filaVal = re => { let o = null;
        document.querySelectorAll('#cine-ov table.med-tabla tbody tr').forEach(tr => {
          const t = lim(txt(tr)); if (re.test(t)) o = t.slice(0, 50); });
        return o; };
      const calcVal = re => { let o = null;
        document.querySelectorAll('#cine-ov [id$="cine-calc"] *, #cine-ov .med-calc *').forEach(n => {
          const t = lim(txt(n)); if (re.test(t)) o = t.slice(0, 60); });
        return o; };
      return { ent: 'E=' + E + ' A=' + A + " e'sep=" + sep + " e'lat=" + lat,
        visorEA: D ? D.ea : 'ERR', visorEE: D ? D.ee : 'ERR',
        visorEprom: D ? D.eprom : 'ERR', visorCual: D ? D.epromCual : 'ERR',
        visorEApub: D && D.ea != null ? D.ea.toFixed(2) : null,
        visorEEpub: D && D.ee != null ? D.ee.toFixed(1) : null,
        appEA: lim(txt(g('ea-val'))) || null,
        appEprom: lim(txt(g('eprom-val'))) || null,
        appEE: lim(txt(g('ee-val'))) || null,
        appRot: lim(txt(g('ee-lbl'))) || null,
        filaEA: filaVal(/^E\/A/), filaEE: filaVal(/^E\/e/) };
    };
    /* DENOMINADOR: las tres celdas de la app tienen que existir */
    R.denominador = { ea: !!g('ea-val'), eprom: !!g('eprom-val'), ee: !!g('ee-val') };
    R.casos = [];
    /* la escena de L26-g, textual: E 86, A 54, e' septal 6 / lateral 8 */
    R.casos.push(await caso(86, 54, 6, 8));
    /* UN SOLO anillo: septal */
    R.casos.push(await caso(86, 54, 6, null));
    /* UN SOLO anillo: lateral */
    R.casos.push(await caso(86, 54, null, 8));
    /* numeros que no dan redondo, para que un redondeo distinto se vea */
    R.casos.push(await caso(93.7, 61.3, 5.9, 9.4));
    /* CONTROL NEGATIVO: sin onda A no hay E/A en ninguno de los dos lados */
    R.casos.push(await caso(86, null, 6, 8));
    /* ══ LO QUE ESTO DESTAPO: la copia de BSE 2024 NO tiene respaldo de un solo anillo ══
       `calcDiastolBSE2024` publica el e' promedio y el E/e' SOLO con los dos anillos, y su
       comentario lo declara a proposito. Se mide para reportarlo con numero, no se cambia. */
    const alg = g('diast_algoritmo');
    if (alg) { alg.value = 'bse2024'; alg.dispatchEvent(new Event('change', { bubbles:true })); }
    await esp(300);
    R.algoPuesto = alg ? String(alg.value) : null;
    R.bse_dosAnillos = await caso(86, 54, 6, 8);
    R.bse_unAnillo   = await caso(86, 54, 6, null);
    if (alg) { alg.value = 'ase2025'; alg.dispatchEvent(new Event('change', { bubbles:true })); }
  } catch (e) { R.ERROR = String(e && e.message || e).slice(0, 300); }
  return R;
})()
