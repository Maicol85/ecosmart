/*
 * SONDA DEL LOTE 43 · PUNTO C — la continuidad de la galeria de «Imagenes guardadas».
 *
 * Primero REPRODUCE la regla actual: se siembran estudios de DIAS distintos (y de meses
 * distintos) con imagenes, se abre la ULTIMA imagen del primer dia y se toca el triangulo de
 * adelante. Lo que se mide es si el visor pasa al dia siguiente, si se queda, o si el triangulo
 * esta apagado — y con que lista.
 *
 * Se mide tambien con los grupos de mes CERRADOS, que es como nace la galeria.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;

const FILE = process.env.ECO_FILE || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const ABRIR = process.env.ECO_ABRIR === '1';
const BAND  = process.env.ECO_BAND === '1';
const CINE  = process.env.ECO_CINE === '1';     /* 1 = sembrar un cineloop por estudio */     /* 1 = sembrar tambien dos envios Sin estudio */     /* 1 = abrir los meses antes de medir */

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
  const vis = e => !!(e && e.style.display !== 'none');
  const R = { pasos: [] };
  const cv = document.createElement('canvas'); cv.width = 120; cv.height = 90;
  const c2 = cv.getContext('2d'); c2.fillStyle = '#262'; c2.fillRect(0, 0, 120, 90);
  const url = cv.toDataURL('image/jpeg', 0.7);
  /* Tres estudios: dos del MISMO mes en dias distintos, y uno de otro mes. */
  const DIAS = [{ u: 'c0ffee43-0000-4000-8000-00000000d114', f: '2026-12-14', n: 'DIA14' },
                { u: 'c0ffee43-0000-4000-8000-00000000d115', f: '2026-12-15', n: 'DIA15' },
                { u: 'c0ffee43-0000-4000-8000-00000000d011', f: '2026-11-20', n: 'NOV20' }];
  try {
    try { imgVaciar(); } catch (e) {}
    await esp(200);
    showTab('guardados'); igVistaCambiar('img'); igElegirModo(false);
    await esp(200);
    const guard = getInformes().slice();
    const nuevos = DIAS.map(d => ({ id: 'L43-' + d.n, uuid: d.u, nombre: d.n, ci: '1-1',
                                    fecha_estudio: d.f, fecha_guardado: d.f + 'T10:00:00.000Z' }));
    await saveInformesChunked(guard.concat(nuevos));
    for (const d of DIAS) {
      await CeiboImg.agregar(d.u, [{ dataURL: url, calidad: 'media', origen: 'estudio' },
                                   { dataURL: url, calidad: 'media', origen: 'estudio' }]);
    }
    /* ECO_BAND=1: ademas, DOS envios SIN ESTUDIO de dias distintos, que es por donde entra una
       carpeta del pendrive. Es el otro escenario posible de «las imagenes de un dia». */
    if (${BAND ? 'true' : 'false'}) {
      await clnkbGuardar({ id: 'clnkb_l43_a', origen: 'pendrive', equipo: 'Del pendrive',
        recibida: '2026-12-14T11:00:00.000Z', ts: '2026-12-14T11:00:00.000Z',
        imgs: [{ dataURL: url, thumb: url, clnkId: '' }, { dataURL: url, thumb: url, clnkId: '' }],
        loops: [] });
      await clnkbGuardar({ id: 'clnkb_l43_b', origen: 'pendrive', equipo: 'Del pendrive',
        recibida: '2026-12-15T11:00:00.000Z', ts: '2026-12-15T11:00:00.000Z',
        imgs: [{ dataURL: url, thumb: url, clnkId: '' }, { dataURL: url, thumb: url, clnkId: '' }],
        loops: [] });
    }
    if (${CINE ? 'true' : 'false'}) {
      const bin = atob(url.slice(url.indexOf(',') + 1));
      const J = new Uint8Array(bin.length);
      for (let k = 0; k < bin.length; k++) J[k] = bin.charCodeAt(k);
      const NC = 3, tot = J.length * NC;
      for (const d of DIAS) {
        const datos = new Uint8Array(tot), offs = new Int32Array(NC);
        for (let i = 0; i < NC; i++) { offs[i] = i * J.length; datos.set(J, i * J.length); }
        await CeiboCine.guardar({ id: 'cine_l43_' + d.n, uuid: d.u, nombre: d.n + '.dcm',
          cuadros: NC, tipo: 'loop', ms: 40, cols: 120, filas: 90, regiones: [], poster: url,
          datos: datos, offs: offs, bytes: tot, ts: new Date().toISOString() });
      }
    }
    igImgInvalidar();
    await igImgIndiceCargar();
    igImgPintar(getInformes());
    await esp(400);
    R.mesesEnPantalla = Array.from(document.querySelectorAll('#ig-img-lista .ig-mes-grupo'))
      .map(gp => ({ mes: gp.dataset.mes || '', cerrado: gp.classList.contains('cerrado') }));
    if (${ABRIR ? 'true' : 'false'}) {
      document.querySelectorAll('#ig-img-lista .ig-mes-grupo').forEach(gp => {
        gp.classList.remove('cerrado');
        try { igImgMesesAbiertos.add(gp.dataset.mes); } catch (e) {}
        try { igImgLlenarMes(gp); } catch (e) {}
      });
      await esp(300);
    }
    const th = Array.from(document.querySelectorAll('#ig-img-lista .ig-img-th'));
    R.celdas = th.length;
    const L = (typeof _igGalOrden !== 'undefined' && _igGalOrden) ? _igGalOrden : [];
    R.lista = L.length;
    R.listaUuids = L.map(t => (t.band ? ('B:' + t.band.slice(-1) + ':' + t.bandK) : (String(t.uuid || '').slice(-6) + ':' + t.idx))).join(',');
    /* La ULTIMA imagen del primer dia de la lista. */
    const mios = L.map((t, i) => ({ t, i })).filter(x => DIAS.some(d => d.u === x.t.uuid) || String(x.t.band || '').indexOf('clnkb_l43_') === 0);
    if (!mios.length) { R.error = 'no hay imagenes mias en la lista'; return R; }
    const clave = t => t.band ? ('B:' + t.band) : ('I:' + t.uuid);
    const primerU = clave(mios[0].t);
    const delPrimero = mios.filter(x => clave(x.t) === primerU);
    const ult = delPrimero[delPrimero.length - 1];
    R.primerDia = primerU;
    R.posUltimaDelPrimerDia = ult.i;
    R.largoLista = L.length;
    igImgVisorAbrir(ult.t.uuid, ult.t.idx, ult.t.n, false);
    await esp(600);
    const ant = g('ig-imgv-ant'), sig = g('ig-imgv-sig');
    R.abrio = !!(g('ig-imgv-ov') && g('ig-imgv-ov').classList.contains('open'));
    R.pos = (typeof _igVisorPos === 'function') ? _igVisorPos() : -99;
    R.sigVisible = vis(sig); R.sigApagado = sig ? sig.getAttribute('aria-disabled') : '?';
    R.antVisible = vis(ant);
    R.fechaEnVisor = (() => { const e = document.querySelector('#ig-imgv-ov .ig-imgv-meta, #ig-imgv-ov [id*=meta]');
                              return e ? String(e.textContent || '').slice(0, 90) : '(sin meta)'; })();
    R.tituloVisor = (() => { const e = g('ig-imgv-tit'); return e ? String(e.textContent || '').slice(0, 90) : '(sin tit)'; })();
    /* Y se toca el triangulo de adelante. */
    const _V0 = (typeof _igVisor !== 'undefined' && _igVisor) ? _igVisor : {};
    const antesUuid = String(_V0.band || _V0.uuid || '');
    const antesIdx = (_V0.band ? _V0.bandK : _V0.idx);
    if (sig) sig.click();
    await esp(1200);
    const _V1 = (typeof _igVisor !== 'undefined' && _igVisor) ? _igVisor : {};
    const despUuid = String(_V1.band || _V1.uuid || '');
    const despIdx = (_V1.band ? _V1.bandK : _V1.idx);
    R.antes = String(antesUuid).slice(-6) + ':' + antesIdx;
    R.despues = String(despUuid).slice(-6) + ':' + despIdx;
    R.cambio = (antesUuid !== despUuid) || (antesIdx !== despIdx);
    R.cruzoDeDia = antesUuid !== despUuid;
    R.tituloDespues = (() => { const e = g('ig-imgv-tit'); return e ? String(e.textContent || '').slice(0, 90) : '(sin tit)'; })();
    R.posDespues = (typeof _igVisorPos === 'function') ? _igVisorPos() : -99;
    /* Y si en algun lado se ve de QUE DIA es la imagen que quedo abierta. */
    R.textoVisor = (() => { const o = g('ig-imgv-ov'); return o ? String(o.textContent || '').replace(/\s+/g, ' ').slice(0, 220) : ''; })();
    /* ══ Y EL RECORRIDO ENTERO, PASO POR PASO: donde se traba, si se traba ══════════════════ */
    const clv = () => { const V = (typeof _igVisor !== 'undefined' && _igVisor) ? _igVisor : null;
      const o = g('cine-ov');
      if (o && o.style.display !== 'none') {
        const q = (typeof _cineNav !== 'undefined' && _cineNav) ? _cineNav : null;
        return 'LOOP@' + (q ? q.i : '?');
      }
      if (!V) return '(sin visor)';
      const dd = g('ig-imgv-dia');
      const cart = (dd && dd.style.display !== 'none' && String(dd.textContent || '')) ? ('  <' + dd.textContent + '>') : '';
      return (V.band ? ('B:' + String(V.band).slice(-1) + ':' + V.bandK) : (String(V.uuid || '').slice(-6) + ':' + V.idx)) + cart; };
    try { if (typeof igImgVisorCerrar === 'function') igImgVisorCerrar(); } catch (e) {}
    await esp(300);
    const t0 = L[0];
    igImgVisorAbrir(t0.uuid, t0.idx, t0.n, false);
    await esp(600);
    R.caminata = [clv()];
    for (let k = 1; k < L.length + 2; k++) {
      const ov = g('cine-ov');
      const enLoop = !!(ov && ov.style.display !== 'none');
      /* En el visor de cineloop el triangulo es el suyo --cine-imgsig, con el prefijo de la
         vista A— y no el del visor de imagenes, que quedo cerrado. */
      const b = enLoop ? (g('cine-imgsig') || g('b-cine-imgsig')) : g('ig-imgv-sig');
      const apagado = b ? b.getAttribute('aria-disabled') === 'true' : true;
      const invis = !b || b.style.display === 'none' || !b.offsetParent;
      if (invis) { R.caminata.push('[sin triangulo' + (enLoop ? ' en el visor de cineloop' : '') + ']'); break; }
      if (apagado) { R.caminata.push('[apagado en pos ' + (typeof _igVisorPos === 'function' ? _igVisorPos() : '?') + ']'); break; }
      b.click();
      await esp(900);
      R.caminata.push(clv());
    }
  } catch (e) { R.excepcion = String(e && e.message); }
  return R;
})()`);
console.log(JSON.stringify(out, null, 1).replace(/\n\s+/g, ' '));
await nav.close(); srv.close(); process.exit(0);
