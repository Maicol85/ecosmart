/*
 * SONDA DE LA PARTE 1 DEL LOTE 45 — el vinculo linea <-> fila: QUE PASA HOY.
 * Mide los casos del pedido ANTES de tocar nada, en Chrome real. Datos ficticios.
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
  const tsO = window.toast; const toasts = []; window.toast = t => { toasts.push(String(t)); };
  try { localStorage.setItem('cfg-guardar-imagenes','0'); } catch (e) {}
  out.tiene = { vincular: typeof _medVincular, quitar: typeof _medQuitarLineasDe,
                borrarTodo: typeof medBorrarTodo, appAFila: typeof _medAppAFila,
                ponerMedido: typeof _dopPonerMedido };
  /* CINCO filas reales del grupo VI del cajon 2D */
  const CAMPOS = ['vi.sivd','vi.ddvi','vi.ppd','vi.sivs','vi.dsvi'];
  const MM     = { 'vi.sivd':10, 'vi.ddvi':48, 'vi.ppd':9, 'vi.sivs':14, 'vi.dsvi':32 };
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

  _cineAbrir([loop]); await esp(340);
  if (!_medOn) medToggle(); await esp(200);
  try { d2Modo('vi'); } catch (e) {}
  await esp(160);

  const filaDe = campo => { const F = (typeof _d2Filas === 'function') ? _d2Filas('vi') : [];
    const f = (F || []).filter(x => x && x[3] === campo)[0] || null; return f ? f[1] : undefined; };
  const tabla = () => { const o = {}; CAMPOS.forEach(c => { o[c] = filaDe(c); }); return o; };
  const lineas = () => (_medLineas || []).filter(l => !l.calibracion)
      .map(l => ({ mm: l.mm == null ? null : +Number(l.mm).toFixed(2), n: l.n,
                   campo: (l.campo === undefined ? '<<SIN>>' : l.campo) }));
  const medirEn = (c, mm) => { _d2Estado().destino = c;
    _medLineas.push(_medSello({ ax:100, ay:100 + CAMPOS.indexOf(c)*40, bx:300, by:100 + CAMPOS.indexOf(c)*40, mm: mm }));
    return _d2Capturar(mm); };

  /* ══ (A) cinco mediciones por el borde real ══ */
  for (const c of CAMPOS) { medirEn(c, MM[c]); await esp(60); }
  await esp(200);
  out.A_antes = { tabla: tabla(), lineas: lineas(), n: lineas().length };

  /* ✕ de la SEGUNDA fila de la tabla: vi.ddvi */
  d2Borrar('vi.ddvi'); await esp(240);
  out.A_trasX2 = { tabla: tabla(), lineas: lineas(), n: lineas().length,
                   app: _medAppNum('vi.ddvi') };

  /* ══ (B) «Borrar»: una sola vez, con los valores de la app puestos ══ */
  medBorrar(); await esp(120); try { _d2Limpiar(); } catch (e) {}
  await esp(140);
  const idApp = {}; CAMPOS.forEach(c => { idApp[c] = _medAppCampo(c); });
  out.idApp = idApp;
  /* la app con otros valores: 50 y 30 */
  const poneApp = (c, v) => { const el = document.getElementById(idApp[c]);
    if (el) { el.value = String(v); el.dispatchEvent(new Event('input', { bubbles:true })); } };
  poneApp('vi.ddvi', 50); poneApp('vi.dsvi', 30);
  await esp(200);
  for (const c of CAMPOS) { medirEn(c, MM[c]); await esp(60); }
  await esp(200);
  out.B_antes = { tabla: tabla(), n: lineas().length };
  const r = medBorrarTodo(); await esp(300);
  out.B_tras1clic = { devolvio: r, tabla: tabla(), n: lineas().length,
                      origen: { ddvi: (typeof _d2Origen === 'function') ? _d2Origen('vi.ddvi') : '?',
                                dsvi: (typeof _d2Origen === 'function') ? _d2Origen('vi.dsvi') : '?' },
                      app: { ddvi: _medAppNum('vi.ddvi'), dsvi: _medAppNum('vi.dsvi') } };
  out.B_2doClic = medBorrarTodo();
  out.B_title = (function(){ const b = _medEl('cine-med-borrar'); return b ? b.getAttribute('title') : null; })();

  /* ══ (C) re-medir: una linea por fila ══ */
  medBorrar(); await esp(120); try { _d2Limpiar(); } catch (e) {}
  await esp(140);
  medirEn('vi.ddvi', 48); await esp(140);
  out.C_1ra = { tabla: tabla(), lineas: lineas() };
  medirEn('vi.ddvi', 55); await esp(140);
  out.C_2da = { tabla: tabla(), lineas: lineas(), n: lineas().length };

  /* ══ (D) «en la app: X» tocable ══ */
  medBorrar(); await esp(120); try { _d2Limpiar(); } catch (e) {}
  poneApp('vi.ddvi', 50); await esp(180);
  try { _medCebarDesdeApp(); } catch (e) {}
  await esp(180);
  d2Borrar('vi.ddvi'); await esp(240);
  const nota = _medCircNota('vi.ddvi', filaDe('vi.ddvi'));
  out.D = { fila: filaDe('vi.ddvi'), app: _medAppNum('vi.ddvi'),
            esBoton: /<button/i.test(String(nota)), marca: /data-med-appfila/.test(String(nota)) };
  /* el nodo en el DOM y su geometria contra el boton del valor */
  const cj = document.getElementById('d2-cajon');
  const bt = cj ? cj.querySelector('[data-med-appfila="vi.ddvi"]') : null;
  out.D_dom = { hay: !!bt, texto: bt ? bt.textContent.trim() : null, tag: bt ? bt.tagName : null };
  if (bt) {
    const rb = bt.getBoundingClientRect();
    const tr = bt.closest('tr');
    const vb = tr ? tr.querySelector('[data-d2-corr]') : null;
    const rv = vb ? vb.getBoundingClientRect() : null;
    out.D_geo = { alto: +rb.height.toFixed(1), ancho: +rb.width.toFixed(1),
                  valAlto: rv ? +rv.height.toFixed(1) : null,
                  solapa: rv ? !(rb.bottom <= rv.top || rb.top >= rv.bottom) : null };
    /* teclado ANTES del clic: el clic repinta el cajon y deja el nodo desprendido */
    out.D_foco = { focusable: (function(){ try { bt.focus(); return document.activeElement === bt; } catch (e) { return 'err'; } })(),
                   tabIndex: bt.tabIndex };
    /* el toque: clic real */
    toasts.length = 0;
    bt.click(); await esp(300);
    out.D_trasClic = { fila: filaDe('vi.ddvi'), app: _medAppNum('vi.ddvi'),
                       origen: (typeof _d2Origen === 'function') ? _d2Origen('vi.ddvi') : '?',
                       toasts: toasts.slice(), est: (function(){ const e = _medCircEstado('vi.ddvi', filaDe('vi.ddvi')); return e ? { ok:e.ok, caso:e.caso } : null; })() };
  }

  /* ══ (E) punto 6: una medicion VIEJA sin vinculo ══ */
  medBorrar(); await esp(120); try { _d2Limpiar(); } catch (e) {}
  await esp(120);
  _d2Poner('vi.ddvi', 48); try { _d2MarcarOrigen('vi.ddvi'); } catch (e) {}
  _medLineas.push({ ax:100, ay:100, bx:300, by:100, mm:48 });   // SIN sello y SIN campo
  try { _d2Render(); } catch (e) {}
  await esp(160);
  out.E_antes = { n: lineas().length, tabla: tabla() };
  d2Borrar('vi.ddvi'); await esp(220);
  out.E_trasX = { n: lineas().length, tabla: tabla() };

  window.toast = tsO;
  try { cineCerrar(); } catch (e) {}
  return out;
})()`);
console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
