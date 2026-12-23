/*
 * SONDA DEL LOTE 49, PARTE B — las imagenes sin paciente: donde quedan hoy.
 * Mide los puntos (a) y (b) del pedido ANTES de tocar nada, y el estado de las cinco
 * superficies: la pantalla Imagenes del estudio, la galeria de Guardados, el panel lateral,
 * los dos visores y el flujo en vivo. Sirve para los DOS arboles. Imagenes FICTICIAS.
 * (Sin acentos graves en todo el archivo: el cuerpo viaja en un template.)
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
const pg = await (await nav.newContext({ viewport: { width: 1500, height: 980 } })).newPage();
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(3000);

const R = await pg.evaluate(`(async () => {
  const out = {}; const esp = ms => new Promise(r => setTimeout(r, ms));

  out.ARBOL = {
    clnkbRender:      typeof window.clnkbRender,
    igBandejaRender:  typeof window.igBandejaRender,
    clnkbVer:         typeof window.clnkbVer,
    igSelSidePintar:  typeof window.igSelSidePintar,
    GRUPO_SINPAC:     (function () { try { return IG_GRUPO_SINPAC; } catch (e) { return 'undefined'; } })()
  };

  /* Una imagen ficticia de 2x2 en PNG: sin un byte de nadie. */
  const PX = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAFElEQVR42mP8z8BQz0AEYBxVSF+FABJOAv7FW7gkAAAAAElFTkSuQmCC';
  const envio = (id, equipo, cuando, n) => {
    const imgs = [];
    for (let i = 0; i < n; i++) imgs.push({ dataURL: PX, thumb: PX, clnkId: '' });
    return { id: id, origen: 'pendrive', equipo: equipo, recibida: cuando, ts: cuando,
             imgs: imgs, loops: [] };
  };

  /* ── SEMBRADO: dos envios, de dos dias distintos, con 3 y 2 imagenes ────────────────── */
  try {
    const prev = await clnkbListar();
    for (const p of prev) { try { await clnkbBorrar(p.id); } catch (e) {} }
  } catch (e) {}
  const ok1 = await clnkbGuardar(envio('clnkb_L49A', 'Del pendrive', '2026-12-01T10:00:00.000Z', 3));
  const ok2 = await clnkbGuardar(envio('clnkb_L49B', 'Del pendrive', '2026-11-20T18:30:00.000Z', 2));
  out.sembrado = { ok1: ok1, ok2: ok2 };
  try { igImgInvalidar(); } catch (e) {}
  await esp(300);

  /* ── (a1) LA PANTALLA «IMAGENES» DEL ESTUDIO ABIERTO ────────────────────────────────── */
  const nomEl = document.getElementById('nombre');
  if (nomEl) { nomEl.value = 'Prueba Ficticia'; nomEl.dispatchEvent(new Event('input', { bubbles: true })); }
  await esp(300);
  showTab('imagenes');
  try { imgRender(); } catch (e) {}
  try { await clnkbRender(); } catch (e) {}
  await esp(600);
  const secE = document.getElementById('clnkb-sec');
  const lisE = document.getElementById('clnkb-lista');
  const botonesDe = (n) => n ? [].slice.call(n.querySelectorAll('button'))
      .map(b => String(b.textContent || '').trim()).filter(t => t) : [];
  out.pantallaImagenes = {
    visible: !!secE && getComputedStyle(secE).display !== 'none',
    cuenta: (document.getElementById('clnkb-cnt') || {}).textContent || '',
    filas: lisE ? lisE.querySelectorAll('[data-clnkb-borrar]').length : 0,
    botones: botonesDe(lisE),
    miniaturas: lisE ? lisE.querySelectorAll('img').length : 0,
    /* y lo que el estudio abierto tiene de su propio lado */
    slotsDelEstudio: (function () { try { return (window.imgSlots || []).filter(x => x && x.dataURL).length; } catch (e) { return 'n/d'; } })()
  };

  /* ── (a2) «NUEVO ESTUDIO» ───────────────────────────────────────────────────────────── */
  try { window._ettEditandoId = null; limpiarCampos(true); } catch (e) {}
  await esp(500);
  showTab('imagenes');
  try { imgRender(); } catch (e) {}
  try { await clnkbRender(); } catch (e) {}
  await esp(500);
  out.trasNuevoEstudio = {
    visible: !!document.getElementById('clnkb-sec') &&
             getComputedStyle(document.getElementById('clnkb-sec')).display !== 'none',
    filas: document.getElementById('clnkb-lista')
      ? document.getElementById('clnkb-lista').querySelectorAll('[data-clnkb-borrar]').length : 0
  };

  /* ── (a3) GUARDADOS -> IMAGENES GUARDADAS ───────────────────────────────────────────── */
  showTab('guardados');
  try { renderInformesGuardados(); } catch (e) {}
  await esp(500);
  const bv = document.getElementById('ig-vista-img');
  if (bv) bv.click();
  await esp(900);
  const band = document.getElementById('ig-bandeja');
  const bandL = document.getElementById('ig-bandeja-lista');
  out.guardados = {
    bandejaVisible: !!band && getComputedStyle(band).display !== 'none',
    bandejaCuenta: (document.getElementById('ig-bandeja-cnt') || {}).textContent || '',
    bandejaFilas: bandL ? bandL.querySelectorAll('[data-clnkb-borrar]').length : 0,
    bandejaBotones: botonesDe(bandL),
    bandejaMiniaturas: bandL ? bandL.querySelectorAll('img').length : 0,
    /* los grupos de la galeria y donde cayeron las sin estudio */
    grupos: [].slice.call(document.querySelectorAll('#ig-img-lista .ig-mes-grupo'))
      .map(g => ({ rot: String((g.querySelector('.ig-mes-txt') || {}).textContent || '').trim().slice(0, 60),
                   abierto: !g.classList.contains('cerrado'),
                   celdas: g.querySelectorAll('.ig-img-th').length,
                   sinPac: g.querySelectorAll('.ig-img-th[data-ig-band]').length,
                   numeros: [].slice.call(g.querySelectorAll('.ig-img-th[data-ig-band]'))
                              .map(b => b.dataset.igN).join(','),
                   equipos: [].slice.call(g.querySelectorAll('.ig-img-th[data-ig-band] .ig-img-eq'))
                              .map(e => String(e.textContent || '')).join('|') })),
    pie: (document.getElementById('ig-img-contador') || {}).textContent || ''
  };
  /* El panel lateral: ¿al costado o debajo del bloque de «Sin estudio»? */
  const aside = document.getElementById('ig-img-side');
  const lista = document.getElementById('ig-img-lista');
  const rb = band ? band.getBoundingClientRect() : null;
  const ra = aside ? aside.getBoundingClientRect() : null;
  const rl = lista ? lista.getBoundingClientRect() : null;
  out.panelLateral = {
    aside: ra ? { x: Math.round(ra.x), y: Math.round(ra.y), w: Math.round(ra.width) } : null,
    lista: rl ? { x: Math.round(rl.x), y: Math.round(rl.y), w: Math.round(rl.width) } : null,
    bandeja: rb ? { x: Math.round(rb.x), y: Math.round(rb.y), w: Math.round(rb.width), h: Math.round(rb.height) } : null,
    /* el panel empieza DEBAJO del bloque de sin estudio si su borde superior esta por debajo */
    empiezaDebajoDeLaBandeja: !!(ra && rb && ra.top >= rb.bottom - 2)
  };

  /* ── (b) EL FLUJO EN VIVO: ¿escribir en la biblioteca toca el estudio abierto? ───────── */
  const antesSlots = (function () { try { return (window.imgSlots || []).filter(x => x && x.dataURL).length; } catch (e) { return -1; } })();
  await clnkbGuardar(envio('clnkb_L49C', 'Ecografo de prueba', '2026-12-23T09:00:00.000Z', 1));
  try { igImgInvalidar(); } catch (e) {}
  await esp(400);
  const despSlots = (function () { try { return (window.imgSlots || []).filter(x => x && x.dataURL).length; } catch (e) { return -1; } })();
  out.enVivo = {
    slotsAntes: antesSlots, slotsDespues: despSlots,
    tocaElEstudio: antesSlots !== despSlots,
    /* las dos pantallas muestran EL MISMO almacen */
    envios: (await clnkbListar()).map(x => ({ id: x.id, n: x.n, equipo: x.equipo })),
    /* y las acciones de las dos son las mismas */
    mismasAcciones: null
  };

  /* ── (5) LOS DOS VISORES DE UNA IMAGEN SIN ESTUDIO ──────────────────────────────────── */
  out.visorGaleria = null;
  try {
    if (typeof igImgVisorAbrirBandeja === 'function') {
      igImgVisorAbrirBandeja('clnkb_L49A', 0);
      await esp(600);
      const vis = id => { const e = document.getElementById(id); return !!e && getComputedStyle(e).display !== 'none'; };
      out.visorGaleria = {
        titulo: (document.getElementById('ig-imgv-tit') || {}).textContent || '',
        info: (document.getElementById('ig-imgv-info') || {}).textContent || '',
        pie: String((document.getElementById('ig-imgv-pie') || {}).textContent || '').slice(0, 130),
        medir: vis('ig-imgv-medir'), asignar: vis('ig-imgv-asig'),
        irAlEstudio: vis('ig-imgv-ir'), adjuntar: vis('ig-imgv-adj'),
        borrar: vis('ig-imgv-del'),
        borrarRot: String((document.getElementById('ig-imgv-del') || {}).textContent || ''),
        cerrar: vis('ig-imgv-cerrar'),
        triangulos: { ant: vis('ig-imgv-ant'), sig: vis('ig-imgv-sig') }
      };
      try { igImgVisorCerrar(); } catch (e) {}
      await esp(200);
    }
  } catch (e) { out.visorGaleria = { error: String(e) }; }

  out.visorBandeja = null;
  try {
    if (typeof clnkbVer === 'function') {
      await clnkbVer('clnkb_L49A', 'fija', 0);
      await esp(600);
      const ov = document.getElementById('clnkb-ver');
      out.visorBandeja = {
        hay: !!ov,
        botones: botonesDe(ov),
        medirApagado: !!(ov && ov.querySelector('[data-clnkb-medir][aria-disabled="true"]')),
        nota: String(((ov || {}).querySelector ? (ov.querySelector('[data-clnkb-medir-nota]') || {}).textContent : '') || '').slice(0, 110)
      };
      try { _clnkbVerCerrar(); } catch (e) {}
    }
  } catch (e) { out.visorBandeja = { error: String(e) }; }

  /* ── «Desde imagenes guardadas», que es la via que el punto 1 dice que ya existe ────── */
  out.desdeGuardadas = { boton: !!document.getElementById('img-desde-guardadas'),
                         fn: typeof window.imgDesdeGuardadas };

  /* ── LIMPIEZA: la base queda como estaba ────────────────────────────────────────────── */
  for (const id of ['clnkb_L49A', 'clnkb_L49B', 'clnkb_L49C']) { try { await clnkbBorrar(id); } catch (e) {} }
  try { igImgInvalidar(); } catch (e) {}
  return out;
})()`);

console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
