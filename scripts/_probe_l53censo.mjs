/* ══════════════════════════════════════════════════════════════════════════════════════════════
   LOTE 53 — SONDA DEL CENSO (solo lectura, no modifica nada)
   Responde las tres preguntas que la orden manda contestar ANTES de tocar:
     A) que hace el informe con UN solo dato cargado (VFD solo, VFS solo, FEVI sola)
     B) si el estado «sistole confirmada sin diastole» es alcanzable y que muestra la tabla
     C) cuanto mide hoy la tabla de Simpson y si se corta al ancho real del panel
   Imagenes FICTICIAS: lienzos generados aca, nunca reales.
   ══════════════════════════════════════════════════════════════════════════════════════════════ */
import { chromium } from '/Users/maicoldossantos/.pwtmp/node_modules/playwright/index.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';

const ROOT = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart';
const srv = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (e, d) => {
    if (e) { s.writeHead(404); s.end(); return; }
    s.writeHead(200, { 'Content-Type': p.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' });
    s.end(d);
  });
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const port = srv.address().port;
const b = await chromium.launch({ channel: 'chrome' });
const pg = await b.newPage();
await pg.setViewportSize({ width: 1440, height: 900 });
await pg.goto(`http://127.0.0.1:${port}/index.html`);
await pg.evaluate(() => { try { sessionStorage.setItem('ett_auth', '1'); } catch (e) {} });
await pg.reload();
await pg.waitForFunction(() => typeof window.generarInforme === 'function', null, { timeout: 60000 });

const R = await pg.evaluate(async () => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const o = {};
  const set = (id, v) => { const e = document.getElementById(id); if (!e) return false;
    e.value = v; e.dispatchEvent(new Event('input', { bubbles:true }));
    e.dispatchEvent(new Event('change', { bubbles:true })); return true; };
  const get = id => { const e = document.getElementById(id); return e ? String(e.value || '') : '(sin campo)'; };
  const ph  = id => { const e = document.getElementById(id); return e ? String(e.placeholder || '') : '(sin campo)'; };

  /* ── (A) EL INFORME CON UN SOLO DATO ───────────────────────────────────────────────── */
  const escena = async (nom, campos) => {
    try { limpiarCampos(true); } catch (e) { try { limpiarCampos(); } catch (x) {} }
    await esp(260);
    Object.keys(campos).forEach(k => set(k, campos[k]));
    await esp(420);
    try { generarInforme(); } catch (e) { return { nom, err: String(e && e.message || e) }; }
    await esp(320);
    const t = (document.getElementById('informe_texto') || {}).value || '';
    const s = (document.getElementById('en_suma') || {}).value || '';
    const lin = t.split('\n').filter(x => /VI|ventr[ií]culo|FEVI|eyecci|volumen|Volumen/i.test(x));
    return { nom,
      campos: { vdfvi:get('vdfvi'), vsfvi:get('vsfvi'), fevi:get('fevi'), fevi_met:get('fevi_met') },
      autoVsf: get('vauto-vsfvi') || ('ph:' + ph('vauto-vsfvi')),
      autoLat: get('vauto-vol-lat') || ('ph:' + ph('vauto-vol-lat')),
      autoFuente: (document.getElementById('vauto-vol-lat-fuente') || {}).textContent || '',
      capVdf: (document.getElementById('vdfvi-idx-interp') || {}).textContent || '(sin nodo)',
      capVsf: (document.getElementById('vsfvi-idx-interp') || {}).textContent || '(sin nodo)',
      capFevi: (document.getElementById('fevi-interp') || {}).textContent || '(sin nodo)',
      lineas: lin.join(' ⏎ ').slice(0, 700),
      ensuma: s.slice(0, 400),
      largo: t.length };
  };
  o.A = [];
  o.A.push(await escena('VACIO', {}));
  o.A.push(await escena('SOLO VFD', { vdfvi:'138.6' }));
  o.A.push(await escena('SOLO VFS', { vsfvi:'76.2' }));
  o.A.push(await escena('SOLO FEVI', { fevi:'45' }));
  o.A.push(await escena('VFD+VFS sin FEVI', { vdfvi:'138.6', vsfvi:'76.2' }));
  o.A.push(await escena('LOS TRES', { vdfvi:'138.6', vsfvi:'76.2', fevi:'45' }));

  /* ── (B) SISTOLE SIN DIASTOLE + (C) ANCHO DE LA TABLA ──────────────────────────────── */
  try { limpiarCampos(true); } catch (e) {}
  await esp(200);
  try {
    const cv = document.createElement('canvas'); cv.width = 400; cv.height = 300;
    const c2 = cv.getContext('2d');
    imgSlots.length = 0;
    for (let i = 0; i < 2; i++) {
      c2.fillStyle = ['#123', '#231'][i]; c2.fillRect(0, 0, 400, 300);
      imgSlots.push({ dataURL: cv.toDataURL('image/jpeg', 0.7), calidad:'media', origen:'estudio' });
    }
    imgRender(); await esp(300);
    window.avisoProp = () => Promise.resolve(true);
    medFijaAbrirIdx(0); await esp(1200);
    if (!window._medOn) { medToggle(); await esp(300); }
    /* Escala a mano para que el trazo tenga cm */
    try { _medCalib = { mmPorPx: 0.5, mmPorPxY: 0.5 }; } catch (e) {}
    o.calib = JSON.stringify(window._medCalib || null);
    medHerramienta('simpson'); await esp(500);
    o.simpSesion = !!window._simp;
    o.faseInicial = window._simp ? String(window._simp.fase) : '(sin sesion)';
    /* Tocar el paso «sistole» sin haber hecho la diastole */
    const pasos = Array.from(document.querySelectorAll('[data-simp-paso]'))
      .map(x => x.getAttribute('data-simp-paso') + ':' + (x.textContent || '').trim());
    o.pasos = pasos.join(' | ');
    const bs = Array.from(document.querySelectorAll('[data-simp-paso="s"]'))[0];
    o.haySistolePaso = !!bs;
    if (bs) { bs.click(); await esp(350); }
    o.faseTrasTocarS = window._simp ? String(window._simp.fase) : '(sin sesion)';
    /* Simular un contorno confirmado en la sistole, por el mismo camino que la pantalla:
       se arma un pendiente y se confirma. */
    const mkPts = (r) => { const p = []; for (let k = 0; k < 24; k++) {
      const a = Math.PI * k / 23; p.push({ x: 200 + r * Math.cos(a), y: 150 + r * 1.6 * Math.sin(a) }); }
      return p; };
    o.aceptoS = 'n/a';
    try { o.aceptoS = String(_simpAceptar(mkPts(40))); } catch (e) { o.aceptoS = 'ERR ' + e.message; }
    await esp(200);
    try { medSimpsonConfirmar(); } catch (e) { o.confErr = String(e && e.message || e); }
    await esp(500);
    const P0 = window._simp && window._simp.pares ? window._simp.pares[window._simp.vista] : null;
    o.parTrasS = P0 ? ('d=' + !!P0.d + ' s=' + !!P0.s) : '(sin par)';
    o.filasVivas = JSON.stringify((window._simpFilasVivas ? _simpFilasVivas() : []).map(f => f.rot));
    o.filasParc  = JSON.stringify((window._simpFilasParciales ? _simpFilasParciales() : []).map(f => f.rot));
    const uni = document.getElementById('cine-simp-uni');
    o.uniVisible = !!uni && uni.style.display !== 'none';
    o.filasEnPantalla = uni ? uni.querySelectorAll('table tbody tr').length : -1;
    o.textoTabla = uni ? (uni.textContent || '').replace(/\s+/g, ' ').slice(0, 400) : '';
  } catch (e) { o.errB = String(e && e.message || e); }

  /* ── (C) ANCHO: la tabla en la COLUMNA de una vista y en el panel ──────────────────── */
  try {
    const uni = document.getElementById('cine-simp-uni');
    if (uni) {
      const t = uni.querySelector('table');
      o.anchoPanel = uni.clientWidth;
      o.anchoTabla = t ? t.getBoundingClientRect().width : -1;
      o.scrollTabla = t ? t.scrollWidth : -1;
      o.desborde = t ? (t.scrollWidth - uni.clientWidth) : -1;
      o.cols = t ? Array.from(t.querySelectorAll('thead th')).map(x => x.textContent.trim()).join(' | ') : '';
      o.anchoCols = t ? Array.from(t.querySelectorAll('thead th')).map(x => Math.round(x.getBoundingClientRect().width)).join(',') : '';
    }
    /* La columna de la derecha del visor */
    const col = document.getElementById('cine-col');
    o.anchoCol = col ? col.clientWidth : -1;
    const der = document.getElementById('cine-der-slot');
    o.anchoDer = der ? der.clientWidth : -1;
  } catch (e) { o.errC = String(e && e.message || e); }
  try { cineDescartar(); } catch (e) {}
  return o;
});
console.log(JSON.stringify(R, null, 1));
await b.close(); srv.close(); process.exit(0);
