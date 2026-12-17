/*
 * SONDA DE LA PARTE 3 DEL LOTE 44 — la tabla de medidas y la ✕: QUE PASA HOY.
 * Mide los cinco casos del pedido ANTES de tocar nada, en Chrome real.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const { srv, port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try {
      const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || nom;
      const p = join(raiz, rel);
      if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      rq.writeHead(200, { 'Content-Type': extname(p) === '.html' ? 'text/html; charset=utf-8' : 'application/octet-stream' })
        .end(await readFile(p));
    } catch { try { if (!rq.headersSent) rq.writeHead(404); rq.end('no'); } catch {} }
  });
  s.listen(0, '127.0.0.1', () => res({ srv: s, port: s.address().port }));
});
const nav = await _pw.chromium.launch({ channel: 'chrome' });
const pg = await (await nav.newContext({ viewport: { width: 1400, height: 950 } })).newPage();
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(2600);

const R = await pg.evaluate(`(async () => {
  const out = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const tsO = window.toast; window.toast = () => {};
  try { localStorage.setItem('cfg-guardar-imagenes','0'); } catch (e) {}
  const CAMPO = 'vi.ddvi';                 // DDVI, par en la app: ddfvi
  const mkJpeg = () => { const c = document.createElement('canvas'); c.width = 600; c.height = 500;
    const g = c.getContext('2d'); g.fillStyle = '#223'; g.fillRect(0,0,600,500);
    const bin = atob(c.toDataURL('image/jpeg').split(',')[1]);
    const u = new Uint8Array(bin.length);
    for (let i=0;i<bin.length;i++) u[i] = bin.charCodeAt(i); return u; };
  const reg2d = { tipo:1, x0:20, y0:20, x1:580, y1:480, ux:3, uy:3, dx:0.05, dy:0.05,
                  rx0:20, ry0:20, rvx:0, rvy:0 };
  const jpeg = mkJpeg();
  const loop = { nombre:'2d.dcm', cuadros:6,
    d: { frags:new Array(6).fill(jpeg), cols:600, filas:500, msCuadro:40, regiones:[reg2d] } };
  /* la app con 48 cargado */
  const idApp = _medAppCampo(CAMPO);
  out.idApp = idApp;
  const el = document.getElementById(idApp);
  if (el) { el.value = '48'; el.dispatchEvent(new Event('input', { bubbles:true })); }
  _cineAbrir([loop]); await esp(320);
  if (!_medOn) medToggle(); await esp(180);

  const fila = () => {
    const F = (typeof _d2Filas === 'function') ? _d2Filas('vi') : [];
    const f = (F || []).filter(x => x && x[3] === CAMPO)[0] || null;
    return f ? { val: f[1], campo: f[3] } : null;
  };
  const est = () => { const e = _medCircEstado(CAMPO, (fila()||{}).val); return e; };
  const nota = () => _medCircNota(CAMPO, (fila()||{}).val);

  /* ── (0) tras cebar: la fila muestra el valor de la app ── */
  try { _medCebarDesdeApp(); } catch (e) {}
  await esp(160);
  out.c0 = { fila: fila(), est: est(), nota: nota(), origen: (_d2Estado && _d2Estado().origen) ? _d2Estado().origen[CAMPO] : (typeof _d2Origen === 'function' ? _d2Origen(CAMPO) : '?') };

  /* ── (1) medida nueva DISTINTA: rojo + «en la app: 48» ── */
  _d2Poner(CAMPO, 52.3); try { _d2MarcarOrigen(CAMPO); } catch (e) {}
  _medLineas.push(_medSello({ ax:100, ay:100, bx:200, by:100, mm:52.3 }));
  try { _d2Render(); } catch (e) {}
  await esp(160);
  out.c1 = { fila: fila(), est: est(), nota: nota(), lineas: _medLineas.length };

  /* la ✕ */
  d2Borrar(CAMPO); await esp(180);
  out.c1_trasX = { fila: fila(), est: est(), nota: nota(), lineas: _medLineas.length,
                   app: _medAppNum(CAMPO) };

  /* ── (2) medida CONFIRMADA (igual a la app) ── */
  _d2Poner(CAMPO, 48); try { _d2MarcarOrigen(CAMPO); } catch (e) {}
  try { _d2Render(); } catch (e) {}
  await esp(160);
  out.c2 = { fila: fila(), est: est(), nota: nota() };
  d2Borrar(CAMPO); await esp(180);
  out.c2_trasX = { fila: fila(), est: est(), nota: nota(), app: _medAppNum(CAMPO) };

  /* ── (3) valor SOLO de la app ── */
  try { _medCebarDesdeApp(); } catch (e) {}
  await esp(160);
  out.c3 = { fila: fila(), est: est(), nota: nota() };
  d2Borrar(CAMPO); await esp(180);
  out.c3_trasX = { fila: fila(), est: est(), nota: nota(), app: _medAppNum(CAMPO) };

  /* ── (5) EL ESTADO INCONSISTENTE: circulo VERDE sin numero y la app con valor ── */
  out.c5 = { fila: fila(), est: est(), app: _medAppNum(CAMPO),
             circuloVerdeSinNumero: !!(est() && est().ok && (fila()||{}).val == null && _medAppNum(CAMPO) != null) };
  /* y tocarlo BORRA el campo del informe */
  await medCircTocar(CAMPO, true); await esp(200);
  out.c5_trasTocar = { app: _medAppNum(CAMPO), fila: fila() };

  /* ── (4) «Borrar» del visor ── */
  if (el) { el.value = '48'; el.dispatchEvent(new Event('input', { bubbles:true })); }
  _d2Poner(CAMPO, 52.3); try { _d2MarcarOrigen(CAMPO); } catch (e) {}
  _medLineas.push(_medSello({ ax:100, ay:100, bx:200, by:100, mm:52.3 }));
  _medLineas.push(_medSello({ ax:100, ay:200, bx:260, by:200, mm:80 }));
  try { _d2Render(); } catch (e) {}
  await esp(160);
  out.c4_antes = { lineas: _medLineas.length, fila: fila() };
  medBorrarUna(); await esp(160);
  out.c4_1clic = { lineas: _medLineas.length, fila: fila() };
  medBorrarUna(); await esp(160);
  out.c4_2clic = { lineas: _medLineas.length, fila: fila(), app: _medAppNum(CAMPO) };

  /* ── (7) la etiqueta ── */
  const et = _medEl('cine-cap-etiq');
  out.c7 = { hay: !!et, valor: et ? et.value : null };
  if (et) { et.value = 'VI diastole'; et.dispatchEvent(new Event('input', { bubbles:true })); }
  out.c7_etiqMod = (typeof _medEtiqueta !== 'undefined') ? _medEtiqueta : '?';
  try { medCapturar(); } catch (e) {}
  await esp(500);
  out.c7_trasCapturar = { valor: _medEl('cine-cap-etiq') ? _medEl('cine-cap-etiq').value : null };
  const et2 = _medEl('cine-cap-etiq');
  if (et2) { et2.value = 'otra etiqueta'; et2.dispatchEvent(new Event('input', { bubbles:true })); }
  await esp(120);
  out.c7_puesta2 = _medEl('cine-cap-etiq') ? _medEl('cine-cap-etiq').value : null;
  try { medCambioDeImagen(); } catch (e) {}
  await esp(200);
  out.c7_trasCambiar = { valor: _medEl('cine-cap-etiq') ? _medEl('cine-cap-etiq').value : null };

  window.toast = tsO;
  try { cineCerrar(); } catch (e) {}
  return out;
})()`);
console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
