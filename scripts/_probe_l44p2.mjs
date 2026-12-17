/*
 * SONDA DE LA PARTE 2 DEL LOTE 44 — los importadores reconocen el CONTENIDO.
 *
 * Mide, en Chrome real y A/B contra el árbol base:
 *   (1) un respaldo de EcoSmart elegido en «Importar imágenes y videos» se reconoce por su
 *       contenido, el motivo lo dice, y se OFRECE «Importar como estudios»;
 *   (2) al aceptar, se abre el modal de importación JSON con su cantidad, sus duplicados y
 *       «omitir duplicados» marcado — y NO se importa nada todavía;
 *   (3) una imagen elegida en «Importar → JSON» sale con un cartel corto que dice adónde ir;
 *   (4) CONTROL NEGATIVO: un JPG por el importador de imágenes entra normal y NO sale ningún
 *       cartel de respaldo;
 *   (5) CONTROL: un JSON sin la marca se nombra como JSON y NO se promete importarlo.
 *
 * No escribe un solo archivo: los dos «archivos» se arman en el navegador.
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

const arbol = await pg.evaluate('({ b: typeof window._dstEsRespaldoEco === "function" })');
console.log('árbol con la PARTE 2:', arbol.b ? 'SÍ' : 'NO (es la línea base)');
console.log('');

const R = await pg.evaluate(`(async () => {
  const out = {};
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const avO = window.avisoProp, pgO = window.preguntaProp, tsO = window.toast, alO = window.alert;
  const carteles = [], preguntas = [];
  window.alert = () => {};
  const toasts = [];
  window.toast = (t) => { toasts.push(String(t)); };
  window.avisoProp = (t, x) => { carteles.push(String(t) + ' / ' + String(x)); };
  window.preguntaProp = (t, ps, ok) => { preguntas.push(String(t) + ' / ' + (ps || []).join(' ') + ' / ' + String(ok));
                                         return Promise.resolve(out._responder === true); };
  try { localStorage.setItem('cfg-guardar-imagenes','0'); } catch (e) {}
  try { imgVaciar(); } catch (e) {}

  /* ── el respaldo: el MISMO sobre que escribe el exportador, sin indentar ── */
  const est = { id: 991, nombre: 'FICTICIO PRUEBA', ci: '0000000', fecha_estudio: '2026-12-17',
                uuid: '11111111-2222-4333-8444-555555555555', estudioId: 'zzz991',
                campos: { centro_nombre: 'Centro de prueba' } };
  const sobre = '{"_ecosmart_backup":2,"nivel":"imagenes","app":"EcoSmart","fecha":"2026-12-17T00:00:00.000Z"' +
                ',"estudios":' + JSON.stringify([est]) + ',"medios":{}}';
  const fBk = new File([sobre], 'respaldo.json', { type: 'application/json' });
  /* un JSON cualquiera, SIN la marca */
  const fJs = new File(['[{"a":1,"b":2}]'], 'otra_cosa.json', { type: 'application/json' });
  /* un JPEG de verdad */
  const c = document.createElement('canvas'); c.width = 80; c.height = 60;
  const g = c.getContext('2d'); g.fillStyle = '#345'; g.fillRect(0,0,80,60);
  const b64 = c.toDataURL('image/jpeg').split(',')[1];
  const bin = atob(b64); const u = new Uint8Array(bin.length);
  for (let i=0;i<bin.length;i++) u[i] = bin.charCodeAt(i);
  const fJpg = new File([u], 'eco.jpg', { type: 'image/jpeg' });

  /* ── (A) el dueño clasifica por contenido ── */
  out.dueno = (typeof _dstEsRespaldoEco === 'function');
  if (out.dueno) {
    out.clasifBk = await _dstEsRespaldoEco(fBk);
    out.clasifJs = await _dstEsRespaldoEco(fJs);
    out.clasifJpg = await _dstEsRespaldoEco(fJpg);
  }

  /* ── (B) el respaldo por el importador de IMAGENES: motivo + oferta, y NO importa solo ── */
  out._responder = false;
  carteles.length = 0; preguntas.length = 0;
  let r1 = null; try { r1 = await mediosImportar([fBk]); } catch (e) { out.err1 = String(e && e.message); }
  out.motivoBk = (r1 && r1.res && r1.res[0]) ? String(r1.res[0].motivo || '') : '(sin veredicto)';
  out.okBk = !!(r1 && r1.res && r1.res[0] && r1.res[0].ok);
  out.ofrece = preguntas.slice();
  out.cartelesB = carteles.slice();
  out.modalTrasNo = !!document.getElementById('modal-import') &&
                    document.getElementById('modal-import').classList.contains('show');

  /* ── (C) al aceptar: se abre el modal con su confirmacion ── */
  out._responder = true;
  carteles.length = 0; preguntas.length = 0;
  try { await mediosImportar([fBk]); } catch (e) { out.err2 = String(e && e.message); }
  await esp(260);
  const mi = document.getElementById('modal-import');
  out.modalAbre = !!mi && mi.classList.contains('show');
  out.toastsC = toasts.slice(-3);
  const info = document.getElementById('imp-info');
  out.info = info ? info.textContent.replace(/\\s+/g,' ').trim().slice(0, 160) : '';
  const rOm = document.querySelector('input[name="imp-dup"][value="omitir"]');
  out.omitir = !!rOm && rOm.checked === true;
  const btn = document.getElementById('imp-btn');
  out.btn = btn ? btn.textContent.trim() : '';
  /* y NADA se importo todavia */
  out.guardadosAntes = (typeof getInformes === 'function') ? getInformes().length : -1;
  try { importCerrar(); } catch (e) {}

  /* ── (D) una IMAGEN por el importador JSON: cartel corto que dice adonde ir ── */
  carteles.length = 0;
  try { await importarInformesJSON(fJpg); } catch (e) { out.err3 = String(e && e.message); }
  await esp(200);
  out.cartelJpgEnJson = carteles.slice();
  out.modalNoAbre = !(document.getElementById('modal-import') &&
                      document.getElementById('modal-import').classList.contains('show'));

  /* ── (E) CONTROL: un respaldo por el importador JSON SI abre el modal ── */
  carteles.length = 0;
  try { await importarInformesJSON(fBk); } catch (e) { out.err4 = String(e && e.message); }
  await esp(260);
  const mi2 = document.getElementById('modal-import');
  out.modalConBk = !!mi2 && mi2.classList.contains('show');
  try { importCerrar(); } catch (e) {}

  /* ── (F) CONTROL NEGATIVO: un JPG por el importador de imagenes entra NORMAL ── */
  out._responder = false;
  carteles.length = 0; preguntas.length = 0;
  let r2 = null; try { r2 = await mediosImportar([fJpg]); } catch (e) { out.err5 = String(e && e.message); }
  out.jpgOk = !!(r2 && r2.res && r2.res[0] && r2.res[0].ok);
  out.jpgSinCartel = preguntas.length === 0 &&
                     carteles.filter(t => /respaldo/i.test(t)).length === 0;

  /* ── (G) CONTROL: un JSON sin la marca se nombra, y NO se ofrece importarlo ── */
  carteles.length = 0; preguntas.length = 0;
  let r3 = null; try { r3 = await mediosImportar([fJs]); } catch (e) { out.err6 = String(e && e.message); }
  out.motivoJs = (r3 && r3.res && r3.res[0]) ? String(r3.res[0].motivo || '') : '(sin veredicto)';
  out.jsSinOferta = preguntas.length === 0;

  window.avisoProp = avO; window.preguntaProp = pgO; window.toast = tsO; window.alert = alO;
  try { imgVaciar(); } catch (e) {}
  return out;
})()`);

const L = (k, v) => console.log('  ' + k.padEnd(26) + ' ' + JSON.stringify(v));
Object.keys(R).forEach(k => L(k, R[k]));
console.log('');
await nav.close(); srv.close(); process.exit(0);
