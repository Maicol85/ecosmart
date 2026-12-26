/* ══════════════════════════════════════════════════════════════════════════════════════════════
   LOTE 53 — SONDA DE LAS DOS REGLAS, CON IMAGENES FICTICIAS
   Lienzos generados aca, nunca imagenes reales. Corre contra el arbol vivo o contra uno base
   (`--file`); el detector de que son dos arboles mira la FUENTE de una funcion.
   ══════════════════════════════════════════════════════════════════════════════════════════════ */
import { chromium } from '/Users/maicoldossantos/.pwtmp/node_modules/playwright/index.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';

const args = process.argv.slice(2);
const fi = args.indexOf('--file');
const FILE = fi >= 0 ? args[fi + 1] : null;
const ROOT = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart';
const srv = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const real = (p === '/index.html' && FILE) ? FILE : path.join(ROOT, p);
  fs.readFile(real, (e, d) => {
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
  const o = { arbol: (typeof window._simpBloquesFilas === 'function') ? 'VIVO' : 'BASE' };
  const set = (id, v) => { const e = document.getElementById(id); if (!e) return;
    e.value = v; e.dispatchEvent(new Event('input', { bubbles:true }));
    e.dispatchEvent(new Event('change', { bubbles:true })); };
  const val = id => { const e = document.getElementById(id); return e ? String(e.value || '') : '(sin campo)'; };
  const mk = r => { const p = []; for (let k = 0; k < 24; k++) {
    const a = Math.PI * k / 23; p.push({ x: 200 + r * Math.cos(a), y: 150 + r * 1.6 * Math.sin(a) }); } return p; };
  const circs = () => Array.from(document.querySelectorAll('#cine-simp-uni [data-simp-circ]'))
    .map(c => (c.getAttribute('data-simp-grp') || '(sin grp)') + '=' +
      (c.getAttribute('aria-pressed') === 'true' ? 'VERDE' : 'ROJO'));
  const tocar = g => { const c = document.querySelector('#cine-simp-uni [data-simp-grp="' + g + '"]');
    if (!c) return false; c.click(); return true; };

  window.avisoProp = () => Promise.resolve(true);
  window.preguntaProp = () => Promise.resolve(true);
  set('peso', '72'); set('talla', '172');
  await esp(250);

  /* FIXTURE: tres imagenes ficticias, la del medio con «original» DICOM */
  const cv = document.createElement('canvas'); cv.width = 400; cv.height = 300;
  const c2 = cv.getContext('2d');
  imgSlots.length = 0;
  for (let i = 0; i < 3; i++) { c2.fillStyle = ['#123', '#231', '#312'][i]; c2.fillRect(0, 0, 400, 300);
    imgSlots.push({ dataURL: cv.toDataURL('image/jpeg', 0.7), calidad:'media', origen:'estudio' }); }
  imgRender(); await esp(300);

  const abrirYMedir = async (idx) => {
    medFijaAbrirIdx(idx); await esp(1200);
    if (!window._medOn) { medToggle(); await esp(300); }
    try { _medCalib = { mmPorPx: 0.5, mmPorPxY: 0.5 }; } catch (e) {}
    medHerramienta('simpson'); await esp(400);
  };

  /* ── (1) EL ANCHO ────────────────────────────────────────────────────────────────────── */
  try {
    await abrirYMedir(0);
    _simpAceptar(mk(55)); await esp(120); medSimpsonConfirmar(); await esp(300);
    _simpAceptar(mk(38)); await esp(120); medSimpsonConfirmar(); await esp(500);
    const uni = document.getElementById('cine-simp-uni');
    const t = uni ? uni.querySelector('table') : null;
    o.panelW = uni ? uni.clientWidth : -1;
    o.tablaW = t ? t.scrollWidth : -1;
    o.desborde = (t && uni) ? (t.scrollWidth - uni.clientWidth) : -1;
    const c = uni ? uni.querySelector('[data-simp-circ]') : null;
    o.circDentro = (c && uni) ? (c.getBoundingClientRect().right <= uni.getBoundingClientRect().right + 0.5) : 'n/a';
    o.margenCirc = (c && uni) ? Math.round(uni.getBoundingClientRect().right - c.getBoundingClientRect().right) : -1;
    o.bloques = t ? Array.from(t.querySelectorAll('tbody tr')).map(tr =>
      Array.from(tr.children).map(td => (td.textContent || '').trim()).join('/')).join(' ⏎ ') : '';
    o.circ0 = circs().join(' ');
    o.tablaAlto = t ? Math.round(t.getBoundingClientRect().height) : -1;
  } catch (e) { o.err1 = String(e && e.message || e); }

  /* ── (2) LOS TRES CIRCULOS, UNO POR UNO, CON EL PAR COMPLETO ─────────────────────────── */
  try {
    o.appAntes = val('vdfvi') + '|' + val('vsfvi') + '|' + val('fevi') + '|' + val('fevi_met');
    tocar('vfd'); await esp(450);
    o.trasVfd = val('vdfvi') + '|' + val('vsfvi') + '|' + val('fevi') + '|' + val('fevi_met');
    o.circTrasVfd = circs().join(' ');
    tocar('vfs'); await esp(450);
    o.trasVfs = val('vdfvi') + '|' + val('vsfvi') + '|' + val('fevi') + '|' + val('fevi_met');
    tocar('fevi'); await esp(450);
    o.trasFevi = val('vdfvi') + '|' + val('vsfvi') + '|' + val('fevi') + '|' + val('fevi_met');
    o.circTrasTodo = circs().join(' ');
    /* y el verde saca SOLO el suyo */
    tocar('vfd'); await esp(450);
    o.trasSacarVfd = val('vdfvi') + '|' + val('vsfvi') + '|' + val('fevi') + '|' + val('fevi_met');
    o.circTrasSacar = circs().join(' ');
  } catch (e) { o.err2 = String(e && e.message || e); }

  /* ── (3) SOLO DIASTOLE: el VFD se puede cargar, la FEVI no ───────────────────────────── */
  try {
    set('vdfvi', ''); set('vsfvi', ''); set('fevi', '');
    await esp(250);
    medSimpsonRehacer('s'); await esp(400);          // deja la diastole y borra la sistole
    const P = _simp.pares[_simp.vista];
    o.soloD = 'd=' + !!P.d + ' s=' + !!P.s;
    o.circSoloD = circs().join(' ');
    o.filasSoloD = (document.getElementById('cine-simp-uni').querySelector('table') || {}).innerText || '';
    tocar('vfd'); await esp(450);
    o.soloD_trasVfd = val('vdfvi') + '|' + val('vsfvi') + '|' + val('fevi') + '|' + val('fevi_met');
    o.circSoloD2 = circs().join(' ');
    tocar('fevi'); await esp(450);
    o.soloD_trasFevi = val('vdfvi') + '|' + val('vsfvi') + '|' + val('fevi') + '|' + val('fevi_met');
  } catch (e) { o.err3 = String(e && e.message || e); }

  /* ── (4) SOLO SISTOLE ────────────────────────────────────────────────────────────────── */
  try {
    set('vdfvi', ''); set('vsfvi', ''); set('fevi', '');
    await esp(200);
    medSimpsonRehacer('d'); await esp(250);          // borra la diastole; no queda ninguna
    _simp.fase = 's';
    _simpAceptar(mk(38)); await esp(120); medSimpsonConfirmar(); await esp(450);
    const P2 = _simp.pares[_simp.vista];
    o.soloS = 'd=' + !!P2.d + ' s=' + !!P2.s;
    o.circSoloS = circs().join(' ');
    o.filasSoloS = (document.getElementById('cine-simp-uni').querySelector('table') || {}).innerText || '';
    tocar('vfs'); await esp(450);
    o.soloS_trasVfs = val('vdfvi') + '|' + val('vsfvi') + '|' + val('fevi') + '|' + val('fevi_met');
    o.circSoloS2 = circs().join(' ');
    tocar('fevi'); await esp(450);
    o.soloS_trasFevi = val('vdfvi') + '|' + val('vsfvi') + '|' + val('fevi') + '|' + val('fevi_met');
  } catch (e) { o.err4 = String(e && e.message || e); }

  /* ── (5) EL INFORME CON UN VOLUMEN SOLO ──────────────────────────────────────────────── */
  try {
    generarInforme(); await esp(300);
    const t = (document.getElementById('informe_texto') || {}).value || '';
    o.informeVolSolo = t.split('\n').filter(x => /FEVI|volumen|Volumen|Simpson/i.test(x)).join(' ⏎ ').slice(0, 300);
    o.campos5 = val('vdfvi') + '|' + val('vsfvi') + '|' + val('fevi');
  } catch (e) { o.err5 = String(e && e.message || e); }

  /* ── (6) LA IMAGEN DE LA BIBLIOTECA ──────────────────────────────────────────────────── */
  try {
    set('vdfvi', ''); set('vsfvi', ''); set('fevi', '');
    _simp.fase = 'd'; _simpAceptar(mk(55)); await esp(120); medSimpsonConfirmar(); await esp(500);
    const cvv = _simpTablaCanvas();
    o.canvas = cvv ? (cvv.width + 'x' + cvv.height) : 'null';
    o.canvasDataLargo = cvv ? cvv.toDataURL('image/png').length : -1;
  } catch (e) { o.err6 = String(e && e.message || e); }

  /* ── (7) PUNTO 2: LA MINIATURA ES UN PASO ────────────────────────────────────────────── */
  try {
    if (!window._medOn) { medToggle(); await esp(250); }
    medHerramienta('area'); await esp(250);
    o.p2_antes = 'medOn=' + !!window._medOn + ' herr=' + String(window._medHerr);
    /* El clic sobre la celda de la grilla, por la misma puerta que el medico usa */
    const celda = document.querySelector('#img-grid > div[data-idx="2"]');
    o.p2_hayCelda = !!celda;
    if (celda) { celda.click(); await esp(1400); }
    o.p2_nav = window._cineNav ? JSON.stringify(window._cineNav) : 'null';
    o.p2_despues = 'medOn=' + !!window._medOn + ' herr=' + String(window._medHerr) +
      ' min=' + ((document.getElementById('cine-ov') || {}).classList || { contains:()=>'?' }).contains('cine-min') +
      ' grupo=' + String(window._medGrupo);
    o.p2_boton = (document.getElementById('cine-medir') || {}).textContent || '';
    o.p2_trazo = (window._medTrazo == null) && (window._medPuntos || []).length === 0;
    /* CONTROL NEGATIVO: con la medicion apagada, tocar una miniatura NO la prende */
    const bm = document.getElementById('cine-medir'); if (bm) bm.click();
    await esp(350);
    o.p2_apagado = !!window._medOn;
    const celda0 = document.querySelector('#img-grid > div[data-idx="0"]');
    if (celda0) { celda0.click(); await esp(1400); }
    o.p2_ctrlNeg = 'medOn=' + !!window._medOn + ' min=' +
      ((document.getElementById('cine-ov') || {}).classList || { contains:()=>'?' }).contains('cine-min');
  } catch (e) { o.err7 = String(e && e.message || e); }

  try { cineDescartar(); } catch (e) {}
  return o;
});
console.log(JSON.stringify(R, null, 1));
await b.close(); srv.close(); process.exit(0);
