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
  const tsO = window.toast; window.toast = () => {};
  try { localStorage.setItem('cfg-guardar-imagenes','0'); } catch (e) {}
  /* cinco filas del cajon 2D, todas del grupo VI */
  const CAMPOS = ['vi.ddvi','vi.dsvi','vi.siv','vi.pp','vi.ao'];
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

  out.rot = {}; out.idApp = {};
  CAMPOS.forEach(c => { out.rot[c] = (typeof _D2_ROT !== 'undefined') ? _D2_ROT[c] : '?';
                        out.idApp[c] = (typeof _medAppCampo === 'function') ? _medAppCampo(c) : '?'; });

  _cineAbrir([loop]); await esp(340);
  if (!_medOn) medToggle(); await esp(200);

  const filaDe = campo => {
    const F = (typeof _d2Filas === 'function') ? _d2Filas('vi') : [];
    const f = (F || []).filter(x => x && x[3] === campo)[0] || null;
    return f ? f[1] : undefined;
  };
  const tabla = () => { const o = {}; CAMPOS.forEach(c => { o[c] = filaDe(c); }); return o; };
  const lineas = () => (_medLineas || []).filter(l => !l.calibracion)
      .map(l => ({ mm: l.mm == null ? null : +Number(l.mm).toFixed(2), n: l.n,
                   campo: (l.campo === undefined ? '<<SIN CAMPO>>' : l.campo) }));

  /* ══ (A) CINCO MEDICIONES, UNA POR CAMPO, por el borde real _d2Capturar ══ */
  const mm = { 'vi.ddvi':48.0, 'vi.dsvi':32.0, 'vi.siv':10.0, 'vi.pp':9.0, 'vi.ao':30.0 };
  for (const c of CAMPOS) {
    _d2Estado().destino = c;
    _medLineas.push(_medSello({ ax:100, ay:100 + CAMPOS.indexOf(c)*40, bx:300, by:100 + CAMPOS.indexOf(c)*40, mm: mm[c] }));
    _d2Capturar(mm[c]);
    await esp(60);
  }
  await esp(200);
  out.A_antes = { tabla: tabla(), lineas: lineas(), nLineas: lineas().length };

  /* la ✕ de la SEGUNDA fila (vi.dsvi) */
  d2Borrar('vi.dsvi'); await esp(220);
  out.A_trasX2 = { tabla: tabla(), lineas: lineas(), nLineas: lineas().length };

  /* ══ (B) «Borrar» del visor: que hace con las filas ══ */
  out.B_antes = { tabla: tabla(), nLineas: lineas().length };
  let clics = 0;
  while (medBorrarUna() && clics < 12) { clics++; }
  await esp(220);
  out.B_trasBorrarTodo = { clics: clics, tabla: tabla(), nLineas: lineas().length };
  out.B_titleBoton = (function(){ const b = _medEl('cine-med-borrar'); return b ? b.getAttribute('title') : null; })();

  /* ══ (C) RE-MEDIR un campo ya medido: queda la linea anterior? ══ */
  medBorrar(); await esp(120);
  try { _d2Limpiar(); } catch (e) {}
  await esp(120);
  _d2Estado().destino = 'vi.ddvi';
  _medLineas.push(_medSello({ ax:100, ay:100, bx:300, by:100, mm:48 }));
  _d2Capturar(48); await esp(140);
  out.C_1ra = { tabla: tabla(), lineas: lineas() };
  _d2Estado().destino = 'vi.ddvi';
  _medLineas.push(_medSello({ ax:100, ay:160, bx:320, by:160, mm:55 }));
  _d2Capturar(55); await esp(140);
  out.C_2da = { tabla: tabla(), lineas: lineas(), nLineas: lineas().length,
                hayCartel: !!document.querySelector('[data-ped-prop],[data-aviso-prop]') };

  /* ══ (D) la leyenda «en la app: X»: es tocable hoy? ══ */
  medBorrar(); await esp(120);
  try { _d2Limpiar(); } catch (e) {}
  const idApp = _medAppCampo('vi.ddvi');
  const el = document.getElementById(idApp);
  if (el) { el.value = '48'; el.dispatchEvent(new Event('input', { bubbles:true })); }
  await esp(160);
  try { _medCebarDesdeApp(); } catch (e) {}
  await esp(160);
  d2Borrar('vi.ddvi'); await esp(200);
  const nota = _medCircNota('vi.ddvi', filaDe('vi.ddvi'));
  out.D = { fila: filaDe('vi.ddvi'), app: _medAppNum('vi.ddvi'), notaHTML: nota,
            notaEsBoton: /<button/i.test(String(nota)),
            notaTieneTabindex: /tabindex/i.test(String(nota)) };
  /* y en el DOM, el nodo pintado */
  const cj = document.getElementById('d2-cajon');
  const nodos = cj ? Array.prototype.slice.call(cj.querySelectorAll('div')).filter(d => /^en la app:/.test(d.textContent||'')) : [];
  out.D_dom = { n: nodos.length, tags: nodos.map(n => n.tagName + '|' + (n.getAttribute('role')||'-') + '|' + (n.getAttribute('tabindex')||'-')) };

  window.toast = tsO;
  try { cineCerrar(); } catch (e) {}
  return out;
})()`);
console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
