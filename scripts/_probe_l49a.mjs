/*
 * SONDA DEL LOTE 49, PARTE A — el boton «Imprimir» de Documentos.
 * Mide: que hace hoy cada boton (bajar un PDF o llamar a la impresion), con cuantas hojas,
 * con paciente y sin paciente, y si hay una salida cuando el dialogo no se puede abrir.
 * Sirve para los DOS arboles: el base y el vivo. Paciente FICTICIO.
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
const pg = await (await nav.newContext({ viewport: { width: 1400, height: 950 } })).newPage();
await pg.addInitScript("try { sessionStorage.setItem('ett_auth','1'); } catch (e) {}");
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil: 'load', timeout: 180000 });
await pg.waitForTimeout(2600);

const R = await pg.evaluate(`(async () => {
  const out = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  const CLAVES = ['constancia', 'cve', 'ete', 'burb'];

  out.ARBOL = {
    docImprimir:      typeof window.docImprimir,
    docPdfBajar:      typeof window.docPdfBajar,
    docImprimirPuede: typeof window.docImprimirPuede,
    docImprimirHoja:  typeof window.docImprimirHoja,
    docSinPaciente:   typeof window.docSinPaciente
  };

  const fijar = (id, v) => { const e = document.getElementById(id); if (e) { e.value = v; try { e.dispatchEvent(new Event('input', {bubbles:true})); } catch (x) {} } };

  /* ESPIA: el constructor de jsPDF -- asi cubre save venga de donde venga-- mas window.print,
     mas los iframes que la app cree mientras corre el boton, mas el texto del estado. */
  function conEspia(fn) {
    const r = { save: null, print: 0, iframes: [], estado: null, autoprint: 0, props: null };
    const pr = window.print; window.print = function () { r.print++; };
    const JP = window.jspdf ? window.jspdf.jsPDF : null;
    const antes = document.querySelectorAll('iframe').length;
    if (JP) {
      window.jspdf.jsPDF = function () {
        const d = new JP(arguments[0]);
        d.save = function (n) { r.save = n; return d; };
        const oap = d.autoPrint;
        if (oap) d.autoPrint = function () { r.autoprint++; return oap.apply(d, arguments); };
        const osp = d.setProperties;
        if (osp) d.setProperties = function (p) { r.props = p; return osp.apply(d, arguments); };
        return d;
      };
    }
    try { fn(); } catch (e) { r.error = String(e); }
    if (JP) window.jspdf.jsPDF = JP;
    window.print = pr;
    r.iframesNuevos = document.querySelectorAll('iframe').length - antes;
    const es = document.getElementById('doc-estado');
    r.estado = es ? String(es.textContent || '') : null;
    return r;
  }

  /* Lo que el iframe de impresion dejo en el documento, y el renglon de estado DESPUES de que
     el iframe termino de cargar: que diga «Se abrio» prueba que el onload corrio y que
     contentWindow.print() no tiro -- es la unica observacion que no pelea con el realm del PDF. */
  const trasImprimir = async () => {
    await esp(1800);
    const i = document.querySelector('[data-doc-imp]');
    const es = document.getElementById('doc-estado');
    return {
      ifr: !!i,
      src: i ? String(i.getAttribute('src') || '').slice(0, 12) : null,
      oculto: i ? (getComputedStyle(i).visibility + '/' + i.getBoundingClientRect().width) : null,
      estado: es ? String(es.textContent || '') : null,
      estadoVis: es ? !es.hidden : null
    };
  };

  /* El cartel de salida: cualquier nodo visible que ofrezca bajar el PDF. */
  const salida = () => {
    const n = document.querySelector('[data-doc-impfall]');
    if (!n) return null;
    const b = n.querySelector('button');
    return { hay: true, txt: String(n.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 160),
             boton: b ? String(b.textContent || '').trim() : null };
  };

  /* ── (A) CON PACIENTE ─────────────────────────────────────────────────────────────── */
  fijar('nombre', 'Prueba Ficticia');
  fijar('ci', '1234567-8');
  fijar('fecha_estudio', '2026-12-23');
  await esp(420);
  out.conPaciente = {};
  for (const k of CLAVES) {
    try { docAbrir(k); } catch (e) { out.conPaciente[k] = { error: String(e) }; continue; }
    await esp(260);
    const def = (typeof docDefActual === 'function') ? docDefActual() : null;
    const D = (typeof docDatosHoja === 'function') ? docDatosHoja() : null;
    const maq = (def && D) ? docMaquetar(def, D, docBloquesHoja(k, D)) : null;
    const imp = conEspia(() => docImprimir());
    const tras = await trasImprimir();
    const sal = salida();
    const des = conEspia(() => docDescargar());
    out.conPaciente[k] = {
      hojas: maq ? maq.n : null,
      ops: maq ? maq.hojas.reduce((a, h) => a + h.length, 0) : null,
      imprimir: { save: imp.save, print: imp.print, ifr: imp.iframesNuevos, autoprint: imp.autoprint,
                  props: imp.props, estado: imp.estado, error: imp.error || null },
      tras: tras,
      salida: sal,
      descargar: { save: des.save, print: des.print, estado: des.estado }
    };
    try { docCerrar(); } catch (e) {}
    await esp(200);
  }

  /* ── (B) SIN PACIENTE ─────────────────────────────────────────────────────────────── */
  fijar('nombre', ''); fijar('ci', '');
  await esp(420);
  out.sinPaciente = {};
  for (const k of CLAVES) {
    try { docAbrir(k); } catch (e) { out.sinPaciente[k] = { error: String(e) }; continue; }
    await esp(260);
    const def = (typeof docDefActual === 'function') ? docDefActual() : null;
    const D = (typeof docDatosHoja === 'function') ? docDatosHoja() : null;
    const maq = (def && D) ? docMaquetar(def, D, docBloquesHoja(k, D)) : null;
    const imp = conEspia(() => docImprimir());
    const tras = await trasImprimir();
    out.sinPaciente[k] = {
      tras: tras,
      hojas: maq ? maq.n : null,
      ops: maq ? maq.hojas.reduce((a, h) => a + h.length, 0) : null,
      sinP: (typeof window.docSinPaciente === 'function' && D) ? !!docSinPaciente(D) : null,
      imprimir: { save: imp.save, print: imp.print, ifr: imp.iframesNuevos, estado: imp.estado },
      salida: salida()
    };
    try { docCerrar(); } catch (e) {}
    await esp(200);
  }

  /* ── (C) LA RUTA DE FALLA: la impresion del iframe tira ───────────────────────────── */
  fijar('nombre', 'Prueba Ficticia'); fijar('ci', '1234567-8');
  await esp(300);
  try { docAbrir('cve'); } catch (e) {}
  await esp(260);
  /* La ruta de falla SIN una puerta de prueba en la app: se hace tirar a doc.output, que es
     exactamente lo que pasa cuando el navegador no deja armar la URL del PDF. */
  const fall = (function () {
    const r = { save: null, print: 0 };
    const JP = window.jspdf.jsPDF;
    window.jspdf.jsPDF = function () {
      const d = new JP(arguments[0]);
      d.save = function (n2) { r.save = n2; return d; };
      d.output = function () { throw new Error('prueba: el navegador no deja armar el PDF'); };
      return d;
    };
    const pr = window.print; window.print = function () { r.print++; };
    try { docImprimir(); } catch (e) { r.error = String(e); }
    window.jspdf.jsPDF = JP; window.print = pr;
    return r;
  })();
  await esp(700);
  const es2 = document.getElementById('doc-estado');
  out.falla = { save: fall.save, print: fall.print, error: fall.error || null,
                estado: es2 ? String(es2.textContent || '') : null,
                estadoVis: es2 ? !es2.hidden : null,
                ifr: !!document.querySelector('[data-doc-imp]'),
                salida: salida() };
  /* Y el boton del cartel tiene que bajar el PDF. */
  out.fallaBoton = (function () {
    const n2 = document.querySelector('[data-doc-impfall]');
    if (!n2) return null;
    const b = n2.querySelector('button');
    if (!b) return { sinBoton: true };
    const r = { save: null };
    const JP = window.jspdf.jsPDF;
    window.jspdf.jsPDF = function () { const d = new JP(arguments[0]);
      d.save = function (x) { r.save = x; return d; }; return d; };
    try { b.click(); } catch (e) { r.error = String(e); }
    window.jspdf.jsPDF = JP;
    return r;
  })();
  try { docCerrar(); } catch (e) {}

  return out;
})()`);

console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
