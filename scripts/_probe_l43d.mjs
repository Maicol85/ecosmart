/*
 * SONDA DEL LOTE 43 · PUNTO B — COMO ABRE HOY UN CINELOOP DESDE LA GALERIA.
 * Mide, antes de tocar nada: en que modo abre el visor de cineloop, que controles se ven,
 * si estan los triangulos, y de que tamaño es, contra como abre una FIJA en el visor chico.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.env.ECO_FILE || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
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
pg.on('pageerror', e => console.log('  !! pageerror: ' + e.message));
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(2800);

const out = await pg.evaluate(`(async () => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const g = id => document.getElementById(id);
  const V = e => { if (!e) return null; const r = e.getBoundingClientRect();
    const cs = getComputedStyle(e);
    return { w: Math.round(r.width), h: Math.round(r.height),
             visible: cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 }; };
  const R = {};
  const uuid = 'c0ffee43-0000-4000-8000-0000000000b1';
  const cv = document.createElement('canvas'); cv.width = 160; cv.height = 120;
  const c2 = cv.getContext('2d'); c2.fillStyle = '#345'; c2.fillRect(0, 0, 160, 120);
  const url = cv.toDataURL('image/jpeg', 0.7);
  const bin = atob(url.slice(url.indexOf(',') + 1));
  const J = new Uint8Array(bin.length);
  for (let k = 0; k < bin.length; k++) J[k] = bin.charCodeAt(k);
  const NC = 5, tot = J.length * NC;
  const datos = new Uint8Array(tot), offs = new Int32Array(NC);
  for (let i = 0; i < NC; i++) { offs[i] = i * J.length; datos.set(J, i * J.length); }
  try {
    try { imgVaciar(); } catch (e) {}
    showTab('guardados'); igVistaCambiar('img'); igElegirModo(false);
    await esp(200);
    const guard = getInformes().slice();
    await saveInformesChunked(guard.concat([{ id: 'L43B', uuid: uuid, nombre: 'PTB', ci: '2-2',
      fecha_estudio: '2026-12-14', fecha_guardado: '2026-12-14T10:00:00.000Z' }]));
    await CeiboImg.agregar(uuid, [{ dataURL: url, calidad: 'media', origen: 'estudio' }]);
    await CeiboCine.guardar({ id: 'cine_l43b', uuid: uuid, nombre: 'loop.dcm', cuadros: NC,
      tipo: 'loop', ms: 40, cols: 160, filas: 120, regiones: [], poster: url,
      datos: datos, offs: offs, bytes: tot, ts: new Date().toISOString() });
    igImgInvalidar(); await igImgIndiceCargar(); igImgPintar(getInformes());
    await esp(400);
    document.querySelectorAll('#ig-img-lista .ig-mes-grupo').forEach(gp => {
      gp.classList.remove('cerrado');
      try { igImgMesesAbiertos.add(gp.dataset.mes); } catch (e) {}
      try { igImgLlenarMes(gp); } catch (e) {}
    });
    await esp(300);
    const th = Array.from(document.querySelectorAll('#ig-img-lista .ig-img-th'));
    R.celdas = th.length;
    const celdaFija = th.find(b => b.dataset.igUuid === uuid && !b.dataset.igCine);
    const celdaLoop = th.find(b => b.dataset.igCine === 'cine_l43b');
    R.hayCeldas = { fija: !!celdaFija, loop: !!celdaLoop };

    /* ── (1) LA FIJA: el visor CHICO ─────────────────────────────────────────────────── */
    if (celdaFija) {
      celdaFija.click(); await esp(700);
      const ov = g('ig-imgv-ov');
      R.fija = { ovAbierto: !!(ov && ov.classList.contains('open')),
                 md: V(ov ? ov.querySelector('.ig-img-md') : null),
                 img: V(g('ig-imgv-img')), vctl: V(g('ig-imgv-vctl')),
                 ant: V(g('ig-imgv-ant')), sig: V(g('ig-imgv-sig')),
                 medir: V(g('ig-imgv-medir')), grande: V(g('ig-imgv-grande')),
                 tit: String((g('ig-imgv-tit') || {}).textContent || '') };
      try { igImgVisorCerrar(); } catch (e) {}
      await esp(400);
    }
    /* ── (2) EL CINELOOP: que abre hoy ───────────────────────────────────────────────── */
    if (celdaLoop) {
      celdaLoop.click(); await esp(2200);
      const ov = g('cine-ov');
      const cls = ov ? Array.from(ov.classList).join(' ') : '(sin #cine-ov)';
      R.loop = { cineAbierto: !!(ov && ov.style.display !== 'none'),
                 clases: cls, min: !!(ov && ov.classList.contains('cine-min')),
                 imgvCerrado: !(g('ig-imgv-ov') && g('ig-imgv-ov').classList.contains('open')),
                 modal: V(g('cine-modal')), lienzo: V(g('cine-cv')),
                 ant: V(g('cine-imgant')), sig: V(g('cine-imgsig')),
                 play: V(g('cine-play')), slider: V(g('cine-slider')),
                 medir: V(g('cine-med')), maxi: V(g('cine-maxi')),
                 side: V(g('cine-side')), tabla: V(g('cine-der-slot')),
                 cap: V(g('cine-cap')), guardar: V(g('cine-guardar')),
                 navTipo: (typeof _cineNav !== 'undefined' && _cineNav) ? _cineNav.tipo : '(sin nav)',
                 navI: (typeof _cineNav !== 'undefined' && _cineNav) ? _cineNav.i : -1,
                 ancho: ov ? Math.round(ov.getBoundingClientRect().width) : 0 };
      /* Y los ids que existen, para saber con que trabajar. */
      const _cvv = g('cine-cv'), _env = g('cine-recorte'), _lz = g('cine-lienzo');
      R.diag = {
        imgh: ov ? getComputedStyle(ov).getPropertyValue('--cine-imgh').trim() : '',
        cvAttr: _cvv ? [_cvv.width, _cvv.height] : null,
        cvCss: _cvv ? [getComputedStyle(_cvv).maxWidth, getComputedStyle(_cvv).maxHeight,
                       getComputedStyle(_cvv).width, getComputedStyle(_cvv).height] : null,
        envCss: _env ? [getComputedStyle(_env).maxWidth, getComputedStyle(_env).maxHeight,
                        Math.round(_env.getBoundingClientRect().width),
                        Math.round(_env.getBoundingClientRect().height)] : null,
        lienzo: _lz ? [Math.round(_lz.getBoundingClientRect().width), Math.round(_lz.getBoundingClientRect().height),
                       getComputedStyle(_lz).minHeight] : null,
        modalH: g('cine-modal') ? getComputedStyle(g('cine-modal')).maxHeight : '',
        cadena: (() => {
          const out = []; let n = _lz;
          while (n && n.id !== 'cine-modal' && out.length < 10) {
            const cs = getComputedStyle(n), r = n.getBoundingClientRect();
            out.push((n.id || n.className || n.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) +
                     ' disp=' + cs.display + ' flex=' + cs.flex + ' wrap=' + cs.flexWrap + ' mw=' + cs.maxWidth);
            n = n.parentElement;
          }
          return out;
        })(),
        hermanos: (() => {
          const pa = document.querySelector('#cine-ov .cine-fila'); if (!pa) return [];
          return Array.from(pa.children).map(c => (c.id || c.className || c.tagName) + ' ' +
            Math.round(c.getBoundingClientRect().width) + 'x' + Math.round(c.getBoundingClientRect().height) +
            ' ' + getComputedStyle(c).display);
        })()
      };
      /* ── (3) EL VIAJE: Medir -> grande -> Salir de medicion -> chico otra vez ──────────── */
      const med = g('cine-medir');
      const foto = (et) => ({ et: et, clases: Array.from(g('cine-ov').classList).join(' '),
        modal: V(g('cine-modal')), lienzo: V(g('cine-cv')),
        col: V(g('cine-col')), side: V(g('cine-side')),
        ant: V(g('cine-imgant')), sig: V(g('cine-imgsig')),
        navI: (typeof _cineNav !== 'undefined' && _cineNav) ? _cineNav.i : -1,
        rotulo: med ? String(med.textContent || '') : '' });
      R.viaje = [foto('chico al abrir')];
      if (med) { med.click(); await esp(900); R.viaje.push(foto('tras tocar Medir')); 
                 med.click(); await esp(900); R.viaje.push(foto('tras salir de medicion')); }
      /* ── (4) CONTROL NEGATIVO: el MISMO cineloop abierto SIN contexto de galeria ───────── */
      try { cineDescartar(); } catch (e) {}
      await esp(500);
      await cineAbrirGuardado('cine_l43b');
      await esp(1800);
      R.sinGaleria = { clases: Array.from(g('cine-ov').classList).join(' '),
                       modal: V(g('cine-modal')), lienzo: V(g('cine-cv')),
                       col: V(g('cine-col')),
                       navTipo: (typeof _cineNav !== 'undefined' && _cineNav) ? _cineNav.tipo : '(sin nav)' };
      R.loopIds = ['cine-modal','cine-cv','cine-imgant','cine-imgsig','cine-play','cine-slider',
                   'cine-med','cine-maxi','cine-side','cine-cap','cine-guardar','cine-cerrar-todo',
                   'cine-minimizar','cine-pdfb','cine-cual','cine-ayuda']
        .map(i => i + '=' + (g(i) ? 'si' : 'NO')).join(' ');
    }
  } catch (e) { R.excepcion = String(e && e.message); }
  return R;
})()`);
console.log(JSON.stringify(out, null, 1));
await nav.close(); srv.close(); process.exit(0);
