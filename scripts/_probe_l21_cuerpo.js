/* LOTE 21 · El cine que no se puede reproducir, medido contra el conector falso 1.5. */
(async () => {
  const out = { paso: 'inicio' };
  const fo = window.fetch;
  const B = window.__P6_BASE;
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const ctrl = b => fo.call(window, B + '/_control', { method: 'POST',
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(r => r.json());
  const toasts = [];
  window.toast = t => { toasts.push(String(t)); };
  window.__clnkBaseTest = B;
  ['modalAvisoEco', 'login-overlay'].forEach(id => {
    const m = document.getElementById(id); if (m) m.style.display = 'none';
  });

  cfgSetMode('avanzado');
  clnkToggle(true);
  try { showTab('config'); } catch (e) {}
  try { if (window.cfgOnShow) cfgOnShow(); } catch (e) {}
  await esperar(700);
  const cod = document.getElementById('cfg-clnk-codigo');
  if (cod) { cod.value = window.__P6_COD; cod.dispatchEvent(new Event('input', { bubbles: true }));
             await clnkVincular(); }
  await esperar(1400);
  out.vinculado = (clnkVinculado() === true);

  const tok = () => localStorage.getItem('ett_ceibolink_token') || '';
  const lista = async () => {
    const d = await fo.call(window, B + '/v1/imagenes',
      { headers: { Authorization: 'Bearer ' + tok() } }).then(r => r.json()).catch(() => null);
    return (d && d.imagenes) ? d.imagenes : [];
  };
  const rot = k => { const b = document.getElementById('clnkav-b' + k);
                     return b ? String(b.textContent || '') : '(no hay)'; };
  const vis = k => { const b = document.getElementById('clnkav-b' + k);
                     return !!(b && b.style.display !== 'none'); };
  const txtCartel = () => { const x = document.getElementById('clnkav-txt');
                            return x ? String(x.textContent || '') : ''; };
  const titCartel = () => { const t = document.getElementById('clnkav-title');
                            return t ? String(t.textContent || '') : ''; };
  const cartelAbierto = () => { const o = document.getElementById('clnkav-ov');
                                return !!(o && o.style.display !== 'none'); };
  const cineAbierto = () => { const c = document.getElementById('cine-ov');
                              return !!(c && c.style.display !== 'none' && c.offsetWidth > 0); };
  /* La escena se deja LIMPIA a mano, y no es prolijidad: `clnkAvisoCerrar` esconde el modal
     pero NO vacia el titulo ni el parrafo —el prompt 7 ya lo documenta—, asi que una medicion
     que lea el titulo despues de cerrar lee el del cartel ANTERIOR y da un verde falso. */
  const cerrarTodo = () => {
    try { if (window.cineCerrar) cineCerrar(); } catch (e) {}
    try { clnkAvisoCerrar(); } catch (e) {}
    const t = document.getElementById('clnkav-title'); if (t) t.textContent = '';
    const x = document.getElementById('clnkav-txt'); if (x) x.textContent = '';
  };

  /* ── DENOMINADOR: contra la 1.4.0 de fabrica la lista NO trae los campos ───────────── */
  await ctrl({ reset: true, escena: 'cineNoVa' });
  await esperar(250);
  const l14 = await lista();
  const q114 = l14.filter(i => i.id === 'img_q1')[0] || null;
  out.base14 = {
    version: '1.4.0',
    hayCampos: !!(q114 && 'se_puede_reproducir' in q114),
    nova: q114 ? !!clnkCineNoVa(q114) : null
  };

  /* ── La 1.5.0: ahora si ──────────────────────────────────────────────────────────────── */
  await ctrl({ version: '1.5.0' });
  await esperar(250);
  const L = await lista();
  out.nIm = L.length;
  const F = id => L.filter(i => i.id === id)[0] || null;
  const q1 = F('img_q1'), q2 = F('img_q2'), q3 = F('img_q3'), q4 = F('img_q4');
  out.camposQ1 = q1 ? { cuadros: q1.cuadros, sintaxis_nombre: q1.sintaxis_nombre,
                        rep: q1.se_puede_reproducir, arr: q1.arreglo_disponible } : null;

  /* (A) LA REGLA, en los cuatro ────────────────────────────────────────────────────────── */
  const ficha = f => { const a = f ? clnkCineNoVa(f) : null;
                       return a ? { cuadros: a.cuadros, fmt: a.fmt, arreglo: a.arreglo } : null; };
  out.A = { q1: ficha(q1), q2: ficha(q2), q3: ficha(q3), q4: ficha(q4) };

  /* (B) EL TEXTO de los dos casos ──────────────────────────────────────────────────────── */
  out.B = { conArreglo: clnkCineTexto(clnkCineNoVa(q1)),
            sinArreglo: clnkCineTexto(clnkCineNoVa(q2)),
            pesosConBytes: _clnkCinePesos(18121650),
            pesosSinBytes: _clnkCinePesos(0) };

  /* (C) EL CARTEL desde el camino de abrir una imagen ──────────────────────────────────── */
  cerrarTodo();
  const bajadas = {};
  const foReal = window.fetch;
  window.fetch = function (u, o) {
    const m = String(u).match(/\/v1\/imagenes\/([^/]+)\/archivo/);
    if (m) bajadas[m[1]] = (bajadas[m[1]] || 0) + 1;
    return foReal.call(window, u, o);
  };
  const limpiarBajadas = () => { Object.keys(bajadas).forEach(k => { delete bajadas[k]; }); };
  const okC = await clnkPrevAbrir('img_q1', 'img_q1', q1);
  await esperar(400);
  out.C = { devolvio: okC, abierto: cartelAbierto(), titulo: titCartel(),
            b1: rot(1), b1Visible: vis(1), b2: rot(2), texto: txtCartel(),
            bajadasAlAbrirElCartel: Object.assign({}, bajadas),
            cineAbierto: cineAbierto() };

  /* (C2) SIN arreglo: el mismo cartel y NINGUN boton de convertir ───────────────────────── */
  cerrarTodo();
  const okC2 = await clnkPrevAbrir('img_q2', 'img_q2', q2);
  await esperar(400);
  out.C2 = { devolvio: okC2, abierto: cartelAbierto(), b1: rot(1), b1Visible: vis(1),
             texto: txtCartel() };

  /* (C3) CONTROL NEGATIVO: el que SI se reproduce no saca cartel ────────────────────────── */
  cerrarTodo();
  limpiarBajadas();
  await clnkPrevAbrir('img_q3', 'img_q3', q3);
  await esperar(900);
  out.C3 = { cartelDelCine: (cartelAbierto() && titCartel().indexOf('no se puede reproducir') > -1),
             bajo: Object.assign({}, bajadas), cineAbierto: cineAbierto() };

  /* (D) LA CELDA DE LA TIRA: ni un byte, y lo dice ──────────────────────────────────────── */
  cerrarTodo();
  limpiarBajadas();
  clnkVistaPreviaDe([q1, q2, q3], 'ECOFALSO', null);
  await esperar(2200);
  const celdas = Array.prototype.slice.call(
    document.querySelectorAll('[data-clnk-prev-celda]'));
  out.D = { n: celdas.length, marcas: celdas.map(c => c.getAttribute('data-clnk-cine-nova') || ''),
            pies: celdas.map(c => { const p = c.querySelector('[data-clnk-prev-pie]');
                                    return p ? String(p.textContent || '') : ''; }),
            bajadas: Object.assign({}, bajadas) };

  /* (E) LA CONVERSION QUE SALE BIEN ─────────────────────────────────────────────────────── */
  cerrarTodo();
  await clnkPrevAbrir('img_q1', 'img_q1', q1);
  await esperar(300);
  out.E = { antesCine: cineAbierto(), b1Antes: rot(1) };
  const pConv = clnkCineConvertir('img_q1', 'img_q1', q1, null);
  await esperar(60);
  out.E.mientras = { b1: rot(1), apagado: (function () {
    const b = document.getElementById('clnkav-b1'); return b ? !!b.disabled : null; })() };
  out.E.devolvio = await pConv;
  await esperar(800);
  out.E.cineAbierto = cineAbierto();
  out.E.cartelAbierto = cartelAbierto();

  /* (F) LA CONVERSION QUE FALLA: el puente entrega sin convertir y lo DICE ───────────────── */
  cerrarTodo();
  await ctrl({ convertirFalla: ['img_q1'] });
  await esperar(200);
  const okF = await clnkCineConvertir('img_q1', 'img_q1', q1, null);
  await esperar(600);
  out.F = { devolvio: okF, cartelAbierto: cartelAbierto(), texto: txtCartel(),
            cineAbierto: cineAbierto(), b1: rot(1), b1Visible: vis(1) };
  await ctrl({ convertirFalla: [] });

  /* (F2) CeiboLink no responde: 503 ──────────────────────────────────────────────────────── */
  cerrarTodo();
  await ctrl({ bajarFalla: ['img_q1'] });
  await esperar(200);
  const okF2 = await clnkCineConvertir('img_q1', 'img_q1', q1, null);
  await esperar(600);
  out.F2 = { devolvio: okF2, cartelAbierto: cartelAbierto(), texto: txtCartel(),
             b1: rot(1), b1Visible: vis(1) };
  await ctrl({ bajarFalla: [] });

  /* (G) NINGUNA CONVERSION SOLA: ni al pintar la tira ni al abrir el cartel ──────────────── */
  cerrarTodo();
  let conv = 0;
  window.fetch = function (u, o) {
    if (String(u).indexOf('reproducible=1') > -1) conv++;
    return foReal.call(window, u, o);
  };
  clnkVistaPreviaDe([q1, q2, q3], 'ECOFALSO', null);
  await esperar(2200);
  await clnkPrevAbrir('img_q1', 'img_q1', q1);
  await esperar(900);
  try { await clnkRevisarImagenes(true); } catch (e) {}
  await esperar(900);
  out.G = { conversionesSolas: conv };
  window.fetch = foReal;

  /* (H) LOS DOS ENCABEZADOS, leidos por clnkPedir ───────────────────────────────────────── */
  const rH = await clnkPedir('/v1/imagenes/img_q1/archivo?reproducible=1',
                             { conToken: true, bytes: true });
  out.H = { ok: rH.ok, convertida: rH.convertida, sintaxis: rH.sintaxis,
            bytes: rH.datos ? rH.datos.byteLength : 0 };
  const rH2 = await clnkPedir('/v1/imagenes/img_q2/archivo?reproducible=1',
                              { conToken: true, bytes: true });
  out.H2 = { ok: rH2.ok, convertida: rH2.convertida, sintaxis: rH2.sintaxis };
  const rH3 = await clnkPedir('/v1/imagenes/img_q1/archivo', { conToken: true, bytes: true });
  out.H3 = { ok: rH3.ok, convertida: rH3.convertida, bytes: rH3.datos ? rH3.datos.byteLength : 0 };

  /* (I) LOS ENCABEZADOS Y CORS: las dos realidades ──────────────────────────────────────── */
  await ctrl({ exponerCabeceras: true });
  await esperar(200);
  const rI = await clnkPedir('/v1/imagenes/img_q1/archivo?reproducible=1',
                             { conToken: true, bytes: true });
  out.I = { expuestos: { convertida: rI.convertida, sintaxis: rI.sintaxis } };
  await ctrl({ exponerCabeceras: true, convertirFalla: ['img_q1'] });
  await esperar(200);
  const rI2 = await clnkPedir('/v1/imagenes/img_q1/archivo?reproducible=1',
                              { conToken: true, bytes: true });
  out.I.expuestosSinConvertir = { convertida: rI2.convertida, sintaxis: rI2.sintaxis };
  /* Y con el encabezado en `no` la PRIMERA puerta frena antes de leer el archivo. */
  cerrarTodo();
  const okI = await clnkCineConvertir('img_q1', 'img_q1', q1, null);
  await esperar(600);
  out.I.primeraPuerta = { devolvio: okI, cartelAbierto: cartelAbierto(),
                          texto: txtCartel(), cineAbierto: cineAbierto() };
  await ctrl({ exponerCabeceras: false, convertirFalla: [] });

  cerrarTodo();
  out.toasts = toasts.slice(-6);
  out.paso = 'fin';
  return out;
})()
