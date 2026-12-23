/* ══════════════════════════════════════════════════════════════════════════════════════════════
   LOTE 49 · AGREGADO — LAS FLECHAS DEL VISOR DE UNA IMAGEN SIN PACIENTE
   ══════════════════════════════════════════════════════════════════════════════════════════════
   El medico reporta que en el visor de una imagen bajada del pendrive NO puede pasar a la
   siguiente con la flecha: tiene que cerrar y volver a entrar. Se mide:
     (1) si los dos triangulos se ven y con que estado;
     (2) a que imagen se llega tocandolos, una por una, hasta el final del grupo;
     (3) que pasa en los extremos;
     (4) si las teclas ← y → hacen algo.
   ⚠️ LA IMAGEN ABIERTA SE IDENTIFICA ENVOLVIENDO `igImgVisorAbrirBandeja`, que es una declaracion
   de funcion de nivel superior -o sea una propiedad de window- y a la que `_igGalIr` llama por su
   nombre pelado: la envoltura intercepta ese camino. `_igVisor` NO sirve: es un `let` de nivel de
   script y no esta en window.
   Imagenes FICTICIAS. Sirve para los dos arboles.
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
pg.on('pageerror', e => console.log('  [pageerror] ' + e.message));
await pg.goto(`http://127.0.0.1:${port}/index.html`);
await pg.evaluate(() => { try { sessionStorage.setItem('ett_auth', '1'); } catch (e) {} });
await pg.reload();
await pg.waitForFunction(() => typeof window.generarInforme === 'function', null, { timeout: 60000 });

const R = await pg.evaluate(async () => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const PX = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAFElEQVR42mP8z8BQz0AEYBxVSF+FABJOAv7FW7gkAAAAAElFTkSuQmCC';
  const A = 'clnkb_FL_A', B = 'clnkb_FL_B';
  const o = { arbol: String(window.igImgVisorExtender || '').indexOf('ig-imgv-del') >= 0 ? 'VIVO' : 'BASE' };
  const img = n => { const a = []; for (let i = 0; i < n; i++) a.push({ dataURL: PX, thumb: PX, clnkId: '' }); return a; };
  try { await clnkbBorrar(A); } catch (e) {} try { await clnkbBorrar(B); } catch (e) {}
  await clnkbGuardar({ id: A, origen: 'pendrive', equipo: 'Del pendrive',
    recibida: '2026-12-01T10:00:00.000Z', ts: '2026-12-01T10:00:00.000Z', imgs: img(3), loops: [] });
  await clnkbGuardar({ id: B, origen: 'pendrive', equipo: 'Del pendrive',
    recibida: '2026-11-20T18:30:00.000Z', ts: '2026-11-20T18:30:00.000Z', imgs: img(2), loops: [] });
  try { igImgInvalidar(); } catch (e) {}
  const fb = document.getElementById('floatBtnGuardados'); if (fb) fb.click();
  try { if (typeof igImgCablear === 'function') igImgCablear(); } catch (e) {}
  try { renderInformesGuardados(); } catch (e) {}
  await esp(400);
  const bvi = document.getElementById('ig-vista-img'); if (bvi) bvi.click();
  await esp(700);
  const oe = document.getElementById('ig-elegir-on');
  if (oe && oe.checked) { oe.click(); await esp(400); }

  /* la lista plana, como la ve la app */
  o.lista = (typeof window._igGalLargo === 'function') ? window._igGalLargo() : -1;
  o.celdas = document.querySelectorAll('#ig-img-lista .ig-img-th[data-ig-band]').length;

  /* la envoltura que dice a que imagen se llega */
  let visto = [];
  const orig = window.igImgVisorAbrirBandeja;
  window.igImgVisorAbrirBandeja = function (id, k) { visto.push(String(id) + '/' + (k | 0)); return orig.apply(this, arguments); };

  const celda = document.querySelector('#ig-img-lista .ig-img-th[data-ig-band="' + A + '"]');
  o.celdaInicial = !!celda;
  if (celda) celda.click();
  await esp(700);
  o.abierto = !!document.getElementById('ig-imgv-ov') && document.getElementById('ig-imgv-ov').classList.contains('open');
  o.arranque = visto.slice();
  const est = id => { const e = document.getElementById(id); if (!e) return 'NO EXISTE';
    return (getComputedStyle(e).display === 'none' ? 'oculto' : 'visible') +
           '/' + (e.getAttribute('aria-disabled') || '-'); };
  o.triangulos = { ant: est('ig-imgv-ant'), sig: est('ig-imgv-sig') };

  /* (2) tocando «siguiente» hasta pasarse del final */
  const pasos = [];
  for (let i = 0; i < 6; i++) {
    visto = [];
    const bs = document.getElementById('ig-imgv-sig');
    if (bs) bs.click();
    await esp(520);
    pasos.push({ toco: i + 1, llego: visto.join(',') || '(ninguna)',
                 abierto: !!document.getElementById('ig-imgv-ov') && document.getElementById('ig-imgv-ov').classList.contains('open'),
                 ant: est('ig-imgv-ant'), sig: est('ig-imgv-sig') });
  }
  o.siguiente = pasos;

  /* (3) y volviendo con «anterior» */
  const atras = [];
  for (let i = 0; i < 6; i++) {
    visto = [];
    const ba = document.getElementById('ig-imgv-ant');
    if (ba) ba.click();
    await esp(520);
    atras.push({ toco: i + 1, llego: visto.join(',') || '(ninguna)',
                 abierto: !!document.getElementById('ig-imgv-ov') && document.getElementById('ig-imgv-ov').classList.contains('open') });
  }
  o.anterior = atras;

  /* (4) las teclas */
  visto = [];
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  await esp(520);
  o.teclaDerecha = visto.join(',') || '(ninguna)';
  visto = [];
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
  await esp(520);
  o.teclaIzquierda = visto.join(',') || '(ninguna)';
  o.abiertoAlFinal = !!document.getElementById('ig-imgv-ov') && document.getElementById('ig-imgv-ov').classList.contains('open');

  window.igImgVisorAbrirBandeja = orig;
  try { igImgVisorCerrar(); } catch (e) {}
  try { await clnkbBorrar(A); } catch (e) {} try { await clnkbBorrar(B); } catch (e) {}
  try { igImgInvalidar(); } catch (e) {}
  try { renderInformesGuardados(); } catch (e) {}
  return o;
});
console.log(JSON.stringify(R, null, 1));
await b.close(); srv.close();
