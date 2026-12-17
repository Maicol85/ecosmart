/* Sonda de la PARTE 5 del lote 44 — el semáforo de la escala en la miniatura y en el visor.
   Datos FICTICIOS: imágenes generadas con canvas y regiones DICOM puestas a mano. */
import { chromium } from '/Users/maicoldossantos/.pwtmp/node_modules/playwright/index.mjs';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ARCH = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const srv = http.createServer((q, r) => {
  try { r.writeHead(200, { 'Content-Type':'text/html; charset=utf-8' }); r.end(fs.readFileSync(ARCH)); }
  catch (e) { r.writeHead(404); r.end('no'); } });
await new Promise(x => srv.listen(0, '127.0.0.1', x));
const br = await chromium.launch({ channel: 'chrome' });
const pg = await br.newPage();
pg.on('pageerror', e => console.log('  [pageerror]', String(e).slice(0, 200)));
await pg.addInitScript(() => { try { sessionStorage.setItem('ett_auth','1'); } catch (e) {} });
await pg.goto('http://127.0.0.1:' + srv.address().port + '/', { waitUntil: 'load' });
await pg.waitForTimeout(2500);

const R = await pg.evaluate(async () => {
  const o = { carteles: [] }; const esp = m => new Promise(r => setTimeout(r, m));
  window.toast = () => {};
  window.preguntaProp = async (t, p) => { o.carteles.push({ tit:t, parr:p }); return true; };
  window.avisoProp = async (t, x) => { o.carteles.push({ tit:t, txt:x }); return true; };
  o.piezas = { de: typeof window._escSemDe, slot: typeof window._escSemDeSlot,
               visor: typeof window._escSemDelVisor, html: typeof window._escSemHTML };

  /* (1) el veredicto puro, con la entrada puesta a mano */
  const V = i => { const v = _escSemDe(i); return v.color + ' | ' + v.corto; };
  o.puro = {
    dist_y_tiempo: V({ distancia:1, tiempo:1 }),
    solo_dist:     V({ distancia:2, tiempo:0 }),
    solo_tiempo:   V({ distancia:0, tiempo:3 }),
    nada:          V({ distancia:0, tiempo:0 }),
    manual:        V({ calibManual:true }),
    heredada:      V({ heredada:true }),
    sinOriginal:   V({ sinOriginal:true }),
    indet:         V({ indeterminado:true })
  };

  const jpgURL = t => { const c = document.createElement('canvas'); c.width=600; c.height=400;
    const g=c.getContext('2d'); g.fillStyle='#123'; g.fillRect(0,0,600,400);
    g.fillStyle='#fff'; g.font='26px sans-serif'; g.fillText(String(t),20,60);
    return c.toDataURL('image/jpeg',0.9); };
  const byDe = u => { const i=u.indexOf(','); const b=atob(u.slice(i+1));
    const a=new Uint8Array(b.length); for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k); return a; };
  const blobDe = u => new Blob([byDe(u)], { type:'image/jpeg' });

  const rDist = { tipo:1, x0:10,y0:10,x1:590,y1:390, ux:3, uy:3, dx:0.05, dy:0.05, rx0:10, ry0:10, rvx:0, rvy:0 };
  const rTmp  = { tipo:3, x0:10,y0:10,x1:590,y1:390, ux:4, uy:7, dx:0.004, dy:0.5, rx0:10, ry0:200, rvx:0, rvy:0 };

  /* (2) cuatro slots: JPG puro, DICOM dist+tiempo, DICOM solo dist, DICOM con id roto */
  for (let k=0;k<4;k++) await imgCompressLoad(blobDe(jpgURL('F'+k)), k, 'estudio');
  const by = byDe(jpgURL('X'));
  imgSlots[1]._dcmId = _medFijaRegistrar('dos.dcm', { frags:[by], cols:600, filas:400, regiones:[rDist, rTmp] });
  imgSlots[2]._dcmId = _medFijaRegistrar('uno.dcm', { frags:[by], cols:600, filas:400, regiones:[rDist] });
  imgSlots[3]._dcmId = 'no-existe-en-esta-sesion';
  imgRender(); await esp(500);

  o.porSlot = imgSlots.map((s,i) => { const v = s ? _escSemDeSlot(s) : null;
    return i + ':' + (v ? v.color : 'sin-circulo'); });

  /* (3) el círculo está pintado en la celda, abajo a la izquierda */
  /* La pestaña tiene que estar ABIERTA: lo que está en display:none no tiene geometría. */
  try { showTab('imagenes'); } catch (e) { o.tabErr = String(e); }
  await esp(600);
  const celdas = Array.from(document.querySelectorAll('#img-grid [data-idx]'));
  o.circulos = celdas.map(c => { const b = c.querySelector('.esc-sem');
    if (!b) return c.dataset.idx + ':no';
    const rc = b.getBoundingClientRect(), rr = c.getBoundingClientRect();
    return c.dataset.idx + ':' + b.getAttribute('data-esc-sem') + ':' + b.textContent +
           ':' + Math.round(rc.width) + 'x' + Math.round(rc.height) +
           ':izq' + Math.round(rc.left - rr.left) + ':abajo' + Math.round(rr.bottom - rc.bottom) +
           ':bg' + getComputedStyle(b).backgroundColor; });

  /* (3b) ¿el círculo se superpone con algún otro control de la celda? */
  const inter = (a, b) => { const x = Math.max(0, Math.min(a.right,b.right) - Math.max(a.left,b.left));
    const y = Math.max(0, Math.min(a.bottom,b.bottom) - Math.max(a.top,b.top)); return Math.round(x*y); };
  o.solapes = celdas.map(c => { const b2 = c.querySelector('.esc-sem'); if (!b2) return c.dataset.idx+':no';
    const rb = b2.getBoundingClientRect(); const out = [];
    c.querySelectorAll('.img-bib-pdf, .img-bib-del, [data-img-aviso-medir], input[type=range], select, .img-cal, label')
      .forEach(x => { const s2 = inter(rb, x.getBoundingClientRect());
        if (s2 > 0) out.push((x.className||x.tagName)+'='+s2+'px2'); });
    return c.dataset.idx + ':' + (out.length ? out.join(' ') : 'sin solape'); });

  /* (3c) la banda del aviso: su RECT abarca el círculo, pero su texto está corrido y no
     recibe clics. Se comprueba lo que de verdad importa. */
  const sp = celdas[3] && celdas[3].querySelector('[data-img-aviso-medir]');
  o.banda = sp ? (getComputedStyle(sp).paddingLeft + ' / pointer=' + getComputedStyle(sp).pointerEvents +
                  ' / textoIzq=' + (() => { try { const r = document.createRange(); r.selectNodeContents(sp);
                    return Math.round(r.getBoundingClientRect().left - celdas[3].getBoundingClientRect().left);
                  } catch (e) { return 'n/d'; } })()) : 'sin banda';

  /* (4) el toque abre el cartel de una línea, con el ⓘ */
  const b0 = celdas[0] && celdas[0].querySelector('.esc-sem');
  if (b0) { b0.click(); await esp(400); }
  o.trasTocar = JSON.stringify(o.carteles);

  /* (5) el visor: JPG sin escala -> rojo; tras calibrar a mano -> amarillo */
  await medImagenAbrir(0); await esp(800);
  const elv = () => { const e = document.getElementById('cine-escsem'); return e ? e.innerHTML : ''; };
  o.visor_jpg = (_escSemDelVisor() || {}).color + ' | ' + (/data-esc-sem="visor"/.test(elv()) ? 'pintado' : 'NO pintado');
  o.visor_nombre = (document.getElementById('cine-cual') || {}).textContent;
  medToggle && medToggle(); await esp(300);
  _medCalib = { mmPorPx: 0.5, mmRef: 100 }; _medCalibrando = false;
  _medCalAvisoSync(); await esp(200);
  o.visor_calibrado = (_escSemDelVisor() || {}).color;
  const bv = document.querySelector('#cine-escsem .esc-sem');
  o.visor_simbolo = bv ? (bv.textContent + ' ' + getComputedStyle(bv).backgroundColor) : 'no';

  /* (6) el visor con una imagen DICOM de dos ejes -> verde */
  try { cineCerrarTodo && cineCerrarTodo(); } catch (e) {}
  await esp(300);
  await medFijaAbrirIdx(1); await esp(800);
  o.visor_dicom = (_escSemDelVisor() || {}).color;
  o.visor_dicom_nombre = (document.getElementById('cine-cual') || {}).textContent;
  return o;
});
console.log(JSON.stringify(R, null, 1));
await br.close(); srv.close(); process.exit(0);
