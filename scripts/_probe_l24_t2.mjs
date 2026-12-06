#!/usr/bin/env node
/* _probe_l24_t2.mjs — LOTE 24 · TAREA 2a: los dos botones «Visor abierto», el descarte y la
   recarga. SOLO LEE. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript' };
const { srv, port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try { const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || nom;
      const p = join(raiz, rel); if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      rq.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' }).end(await readFile(p));
    } catch { rq.writeHead(404).end('no'); }
  });
  s.listen(0, '127.0.0.1', () => res({ srv: s, port: s.address().port }));
});
const nav = await _pw.chromium.launch({ channel: 'chrome' });
const pg = await (await nav.newContext({ viewport: { width: 1190, height: 940 } })).newPage();
const errs = []; pg.on('pageerror', e => errs.push(String(e && e.message).slice(0, 160)));
const URL0 = 'http://127.0.0.1:' + port + '/' + nom;
await pg.goto(URL0, { waitUntil: 'load', timeout: 120000 });
await pg.waitForTimeout(2600);

const PREP = `(async () => {
  document.getElementById('login-overlay').style.display = 'none';
  showTab('imagenes');
  const cv = document.createElement('canvas'); cv.width = 96; cv.height = 72;
  const cx = cv.getContext('2d'); cx.fillStyle = '#2a4a6a'; cx.fillRect(0, 0, 96, 72);
  const jpg = cv.toDataURL('image/jpeg', 0.8);
  imgSlotCount = 2;
  imgSlots[0] = { dataURL: jpg, ampliada: false, calidad: 'media' };
  imgSlots[1] = null; imgSlots.length = 2; imgRender();
  await medImagenAbrir(0);
  await new Promise(r => setTimeout(r, 500));
  return { visor: getComputedStyle(document.getElementById('cine-ov')).display,
           datos: !!_vistaA.datos };
})()`;

const MED = `(() => {
  const vis = n => { try { return !!n && getComputedStyle(n).display !== 'none'
      && n.getBoundingClientRect().width > 0; } catch (e) { return false; } };
  const f = document.getElementById('cine-volver-fijo');
  const sl = document.getElementById('img-visor-slot');
  const b = sl ? sl.querySelector('button') : null;
  const rf = f ? f.getBoundingClientRect() : null, rb = b ? b.getBoundingClientRect() : null;
  const enPantalla = r => !!r && r.width > 0 && r.bottom > 0 && r.top < innerHeight
    && r.right > 0 && r.left < innerWidth;
  return {
    oculto: (typeof _cineOculto !== 'undefined') ? !!_cineOculto : 'no existe',
    vistasOcultas: (typeof cineVistasOcultas === 'function') ? cineVistasOcultas() : 'n/a',
    flotanteExiste: !!f, flotanteVisible: vis(f), flotanteEnPantalla: enPantalla(rf),
    flotanteTxt: f ? (f.textContent || '').trim() : null,
    equisFija: (() => { const x = document.getElementById('cine-desc-fijo');
      return { existe: !!x, visible: vis(x), aria: x ? x.getAttribute('aria-label') : null,
               solapeConBoton: (() => { if (!x || !f) return 'n/a';
                 const a = x.getBoundingClientRect(), b2 = f.getBoundingClientRect();
                 return Math.round(Math.max(0, Math.min(a.right, b2.right) - Math.max(a.left, b2.left))); })() }; })(),
    equisRenglon: (() => { const x = sl ? sl.querySelector('[data-cine-desc]') : null;
      return { existe: !!x, visible: vis(x), aria: x ? x.getAttribute('aria-label') : null }; })(),
    renglonALaVista: (typeof _cineRenglonALaVista === 'function') ? _cineRenglonALaVista() : 'n/a',
    renglonExiste: !!b, renglonVisible: vis(b), renglonEnPantalla: enPantalla(rb),
    renglonTxt: b ? (b.textContent || '').trim() : null,
    dosALaVez: vis(f) && vis(b),
    visorDisplay: (() => { const n = document.getElementById('cine-ov');
      try { return n ? getComputedStyle(n).display : 'no existe'; } catch (e) { return 'err'; } })(),
    datosA: (typeof _vistaA !== 'undefined') ? !!_vistaA.datos : 'n/a',
    slotHijos: sl ? sl.children.length : -1,
    pestania: (() => { const a = document.querySelector('.tab-section.active'); return a ? a.id : '?'; })()
  };
})()`;

const prep = await pg.evaluate(PREP);
const abierto = await pg.evaluate(MED);
/* «Cerrar» DENTRO del visor: ¿oculta o descarta? */
const trasCerrar = await pg.evaluate(`(() => { cineCerrar(); return null; })()`).then(() => pg.evaluate(MED));
/* el gesto del medico: tocar el flotante */
let trasTocar = null;
try {
  const r = await pg.evaluate(`(() => { const f = document.getElementById('cine-volver-fijo');
    if (!f) return null; const b = f.getBoundingClientRect();
    return { x: Math.round(b.left + b.width / 2), y: Math.round(b.top + b.height / 2) }; })()`);
  if (r) { await pg.mouse.click(r.x, r.y); await pg.waitForTimeout(500); trasTocar = await pg.evaluate(MED); }
} catch (e) { trasTocar = { ERR: String(e && e.message).slice(0, 120) }; }
/* ── con la TIRA pintada y la pestaña Imagenes activa: el renglon manda ── */
await pg.evaluate(`(() => { cineCerrar(); return null; })()`);
await pg.waitForTimeout(250);
const conTira = await pg.evaluate(`(async () => { showTab('imagenes');
  await new Promise(r => setTimeout(r, 200));
  if (typeof cineStripRender === 'function') await cineStripRender();
  await new Promise(r => setTimeout(r, 300)); return null; })()`).then(() => pg.evaluate(MED));
/* ── en otra pestaña: manda el flotante ── */
const otraPest = await pg.evaluate(`(async () => { showTab('informe');
  await new Promise(r => setTimeout(r, 250)); cineVolverSync(); return null; })()`).then(() => pg.evaluate(MED));
/* ── la ✕ del flotante: con mediciones PREGUNTA ── */
let equisPregunta = null, equisDescarta = null;
try {
  equisPregunta = await pg.evaluate(`(async () => {
    const R = {};
    _medLineas.push({ a: { x: 10, y: 10 }, b: { x: 60, y: 60 }, mm: 12.5 });
    R.hayDibujo = _medHayDibujo();
    let txt = null; const bo = window.borrConfirmar;
    window.borrConfirmar = (t, ps) => { txt = String(t) + ' || ' + (ps || []).join(' | ');
      return Promise.resolve(false); };
    document.getElementById('cine-desc-fijo').click();
    await new Promise(r => setTimeout(r, 400));
    window.borrConfirmar = bo;
    R.pregunto = txt; R.datosTrasCancelar = !!_vistaA.datos; R.ocultoTrasCancelar = _cineOculto;
    return R; })()`);
  equisDescarta = await pg.evaluate(`(async () => {
    const R = {}; const bo = window.borrConfirmar;
    window.borrConfirmar = () => Promise.resolve(true);
    document.getElementById('cine-desc-fijo').click();
    await new Promise(r => setTimeout(r, 500));
    window.borrConfirmar = bo;
    R.datos = !!_vistaA.datos; R.oculto = _cineOculto;
    R.ocultas = cineVistasOcultas();
    const f = document.getElementById('cine-volver-fijo');
    const x = document.getElementById('cine-desc-fijo');
    const sl = document.getElementById('img-visor-slot');
    R.fijoVis = !!f && getComputedStyle(f).display !== 'none';
    R.equisVis = !!x && getComputedStyle(x).display !== 'none';
    R.renglon = !!(sl && sl.querySelector('button'));
    return R; })()`);
} catch (e) { equisPregunta = { ERR: String(e && e.message).slice(0, 160) }; }
/* ── y de nuevo abierto+oculto, para medir la RECARGA ── */
await pg.evaluate(`(async () => { await medImagenAbrir(0);
  await new Promise(r => setTimeout(r, 400)); return null; })()`);

await pg.evaluate(`(() => { cineCerrar(); return null; })()`);
await pg.waitForTimeout(300);
const antesDeRecargar = await pg.evaluate(MED);
await pg.reload({ waitUntil: 'load' });
await pg.waitForTimeout(2600);
const trasRecargar = await pg.evaluate(`(() => { try { document.getElementById('login-overlay').style.display='none'; } catch(e){} return null; })()`).then(() => pg.evaluate(MED));
console.log(JSON.stringify({ errs, prep, abierto, trasCerrar, trasTocar, conTira, otraPest, equisPregunta, equisDescarta, antesDeRecargar, trasRecargar }, null, 2));
await nav.close(); srv.close(); process.exit(0);
