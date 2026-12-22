/**
 * _probe_l47doc.mjs - lote 47: mide la conducta de los documentos ANTES de tocar nada.
 *
 * Tres cosas:
 *  (A) Con informe EN BLANCO, que fechas de HOY salen en cada documento -- pantalla y papel-.
 *  (B) El clic al costado de la hoja: a que elemento le llega y si cierra.
 *  (C) El boton «Imprimir»: si descarga o si imprime, y con que nombre de archivo.
 *
 * Uso: node scripts/_probe_l47doc.mjs [ruta/index.html]
 */
import { abrir } from './_p30cdp.mjs';

const ARCH = process.argv[2] || new URL('../index.html', import.meta.url).pathname;

const r = await abrir(ARCH, { espera: 4200 });
const out = {};
try {
  await r.viewport(1440, 900);
  /* ⚠️ EL OVERLAY DE LOGIN TAPA LA PAGINA ENTERA y `elementFromPoint` devuelve `login-overlay`
     en todos los puntos: sin esto, la medicion del clic al costado de la hoja sale sobre un
     denominador vacio. Es la trampa que `test_clinico.mjs` ya documenta. */
  await r.ev(() => {
    try { document.getElementById('login-overlay').style.display = 'none'; } catch (e) {}
    try { showTab('informe'); } catch (e) {}
  });
  await r.esperar(500);

  /* Hay un arbol nuevo o el viejo? Detector de A/B. */
  out.detector = await r.ev(() => ({
    sinPac: typeof window.docSinPaciente,
    fechaTxt: typeof window.docFechaTxt,
    btnDescargar: !!document.getElementById('doc-descargar'),
    sello: (document.getElementById('eco-build-sello') || {}).textContent || ''
  }));

  /* ── (A) LAS FECHAS DE HOY, CON EL INFORME EN BLANCO ───────────────────────── */
  out.A = await r.ev(() => {
    const res = {};
    const nom = document.getElementById('nombre'), ci = document.getElementById('ci');
    if (nom) nom.value = ''; if (ci) ci.value = '';
    const D = window.docDatos();
    res.datos = { pac: D.pac, docn: D.docn, fecha: D.fecha, dia: D.dia, mes: D.mes,
                  anio: D.anio, ciudad: D.ciudad, inst: D.inst, logo: !!D.logoD,
                  med: D.med, mat: D.mat, esp: D.esp };
    const hoy = D.fecha;
    res.docs = {};
    ['constancia', 'cve', 'ete', 'burb'].forEach(function (k) {
      try {
        window.docAbrir(k);
        const h = document.getElementById('doc-hoja');
        const txt = h ? String(h.innerText || '') : '';
        const def = window.docDefActual();
        const DD = window.docDatosHoja();
        const maq = window.docMaquetar(def, DD, window.docBloquesHoja(k, DD));
        let papel = [];
        /* ⚠️ UNA LINEA JUSTIFICADA ES UN `tw` Y NO TIENE `o.s`: sus palabras viven en `o.ws`.
           Contando solo `o.s` el papel sale CORTO -- la frase de la constancia no aparecia-. */
        if (maq) maq.hojas.forEach(function (ops) {
          ops.forEach(function (o) {
            if (o.s) papel.push(String(o.s));
            else if (o.ws) papel.push(o.ws.map(function (w) { return String(w.s); }).join(' '));
          });
        });
        const pj = papel.join(' | ');
        /* Cuenta cuantas veces aparece la fecha de hoy y el mes/anio en letras. */
        const cnt = function (s, sub) { if (!sub) return 0; let n = 0, i = 0;
          while (true) { const j = s.indexOf(sub, i); if (j < 0) break; n++; i = j + sub.length; } return n; };
        res.docs[k] = {
          tit: def.tit, hojas: maq ? maq.n : null,
          pantalla_hoy: cnt(txt, hoy), papel_hoy: cnt(pj, hoy),
          papel_dia_mes_anio: cnt(pj, 'a los ' + D.dia + ' días del mes de ' + D.mes + ' de ' + D.anio),
          pacid_papel: papel.filter(function (s) { return s.indexOf('Paciente:') === 0; }),
          tf_fecha: papel.filter(function (s) { return s === hoy; }).length,
          frase_firma: papel.filter(function (s) { return s.indexOf('Se firma el presente') >= 0; })
        };
        window.docCerrar();
      } catch (e) { res.docs[k] = { err: String(e).slice(0, 140) }; }
    });
    return res;
  });

  /* ── (B) EL CLIC AL COSTADO DE LA HOJA ─────────────────────────────────────── */
  out.B = await r.ev(() => {
    const res = {};
    window.docAbrir('cve');
    const ov = document.getElementById('doc-ov');
    const hoja = document.getElementById('doc-hoja');
    const wrap = document.querySelector('.doc-hoja-wrap');
    const rh = hoja.getBoundingClientRect(), rw = wrap.getBoundingClientRect();
    res.rects = { hoja: [Math.round(rh.left), Math.round(rh.top), Math.round(rh.width), Math.round(rh.height)],
                  wrap: [Math.round(rw.left), Math.round(rw.top), Math.round(rw.width), Math.round(rw.height)] };
    /* Un punto a la IZQUIERDA de la hoja, dentro del envoltorio. */
    const px = Math.max(2, Math.round(rh.left / 2)), py = Math.round(rw.top + rw.height / 2);
    const el = document.elementFromPoint(px, py);
    res.punto = [px, py];
    res.elemento = el ? (el.id || el.className || el.tagName) : null;
    res.esOv = !!(el && el.id === 'doc-ov');
    /* Clic de verdad ahi. */
    res.antes = !ov.hidden;
    if (el) el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    res.cerro = !!ov.hidden;
    if (!ov.hidden) window.docCerrar();
    return res;
  });

  /* ── (B2) EL MENU: cierra tocando afuera? ──────────────────────────────────── */
  out.B2 = await r.ev(() => {
    const m = document.getElementById('doc-menu');
    window.docMenuToggle();
    const abierto = !m.hidden;
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    const res = { abrio: abierto, cerroAfuera: !!m.hidden };
    if (!m.hidden) window.docMenuCerrar();
    return res;
  });

  /* ── (C) «IMPRIMIR»: descarga o imprime? ───────────────────────────────────── */
  out.C = await r.ev(() => {
    const res = { botones: [], save: null, print: 0, nombre: null };
    window.docAbrir('cve');
    const acc = document.getElementById('doc-acc-informe');
    res.botones = Array.prototype.slice.call(acc.querySelectorAll('button,label'))
      .map(function (b) { return String(b.textContent || '').trim(); });
    /* Espia: que hace docImprimir? */
    const pr = window.print; let nprint = 0;
    window.print = function () { nprint++; };
    let saveNom = null;
    /* El espia va sobre el CONSTRUCTOR y no sobre el prototipo: asi cubre `save` venga de donde
       venga en la cadena, que es lo que la primera pasada midio mal -- 0 llamadas con el papel
       armandose igual-. */
    const JP = window.jspdf ? window.jspdf.jsPDF : null;
    const origCtor = JP;
    if (JP) {
      window.jspdf.jsPDF = function () {
        const d = new JP(arguments[0]);
        const os = d.save;
        d.save = function (n) { saveNom = n; return d; };
        res.tieneSave = typeof os;
        return d;
      };
    }
    try { window.docImprimir(); } catch (e) { res.err = String(e).slice(0, 140); }
    if (origCtor) window.jspdf.jsPDF = origCtor;
    const origSave = null;
    window.print = pr;
    res.save = saveNom; res.print = nprint;
    window.docCerrar();
    return res;
  });

  /* ── (D) CON PACIENTE CARGADO: TODO IGUAL QUE HOY ──────────────────────────── */
  out.D = await r.ev(() => {
    const res = {};
    const nom = document.getElementById('nombre'), ci = document.getElementById('ci');
    if (nom) nom.value = 'Prueba Apellido';
    if (ci) ci.value = '1234567-8';
    const D = window.docDatos();
    const hoy = D.fecha;
    res.docs = {};
    ['constancia', 'cve', 'ete', 'burb'].forEach(function (k) {
      try {
        window.docAbrir(k);
        const def = window.docDefActual();
        const DD = window.docDatosHoja();
        const maq = window.docMaquetar(def, DD, window.docBloquesHoja(k, DD));
        let papel = [];
        if (maq) maq.hojas.forEach(function (ops) {
          ops.forEach(function (o) {
            if (o.s) papel.push(String(o.s));
            else if (o.ws) papel.push(o.ws.map(function (w) { return String(w.s); }).join(' '));
          });
        });
        const pj = papel.join(' | ');
        const cnt = function (s2, sub) { if (!sub) return 0; let n = 0, i = 0;
          while (true) { const j = s2.indexOf(sub, i); if (j < 0) break; n++; i = j + sub.length; } return n; };
        res.docs[k] = {
          hojas: maq ? maq.n : null,
          papel_hoy: cnt(pj, hoy),
          papel_dia_mes_anio: cnt(pj, 'a los ' + D.dia + ' días del mes de ' + D.mes + ' de ' + D.anio),
          pacid_papel: papel.filter(function (s2) { return s2.indexOf('Paciente:') === 0; }),
          rayas: cnt(pj, '__/__/____') + cnt(pj, '________________________'),
          ops: maq ? maq.hojas.reduce(function (a, o) { return a + o.length; }, 0) : null
        };
        window.docCerrar();
      } catch (e) { res.docs[k] = { err: String(e).slice(0, 140) }; }
    });
    if (nom) nom.value = ''; if (ci) ci.value = '';
    return res;
  });

  /* ── (E) EL BOTON «DESCARGAR» Y SU NOMBRE DE ARCHIVO ────────────────────────── */
  out.E = await r.ev(() => {
    const res = { hay: false, rot: null, nombres: {}, save: null, print: 0, entregado: null };
    const b = document.getElementById('doc-descargar');
    res.hay = !!b;
    if (b) res.rot = String(b.textContent || '').trim();
    if (!window.docDescargar) return res;
    const nom = document.getElementById('nombre'), ci = document.getElementById('ci');
    if (nom) nom.value = 'Prueba Apellido'; if (ci) ci.value = '1234567-8';
    ['constancia', 'cve', 'ete', 'burb'].forEach(function (k) {
      window.docAbrir(k);
      res.nombres[k] = window.docNombreArchivo(window.docDefActual());
      window.docCerrar();
    });
    /* El boton de verdad, con el espia sobre el constructor. */
    window.docAbrir('cve');
    let saveNom = null, nprint = 0;
    const pr = window.print; window.print = function () { nprint++; };
    const JP = window.jspdf.jsPDF;
    window.jspdf.jsPDF = function () { const d = new JP(arguments[0]);
      d.save = function (n) { saveNom = n; return d; }; return d; };
    if (b) b.click();
    window.jspdf.jsPDF = JP; window.print = pr;
    res.save = saveNom; res.print = nprint;
    res.entregado = !window.docSinEntregar();
    /* Nada del paciente en el nombre. */
    res.filtra = !!(saveNom && saveNom.indexOf('Prueba') < 0 && saveNom.indexOf('1234567') < 0);
    window.docCerrar();
    if (nom) nom.value = ''; if (ci) ci.value = '';
    return res;
  });

  /* ── (F) EL CLIC AFUERA, CON Y SIN CORRECCIONES A MANO ─────────────────────── */
  out.F = await r.ev(() => {
    const res = {};
    const ov = document.getElementById('doc-ov');
    const clicFondo = function () {
      const hoja = document.getElementById('doc-hoja');
      const wrap = document.querySelector('.doc-hoja-wrap');
      const rh = hoja.getBoundingClientRect(), rw = wrap.getBoundingClientRect();
      const px = Math.max(2, Math.round(rh.left / 2)), py = Math.round(rw.top + rw.height / 2);
      const el = document.elementFromPoint(px, py);
      const quien = el ? (el.id || el.className || el.tagName) : null;
      if (el) el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      return quien;
    };
    /* (F1) sin editar: cierra directo */
    window.docAbrir('cve');
    res.f1_elem = clicFondo();
    res.f1_cerro = !!ov.hidden;
    res.f1_pregunto = !(document.getElementById('doc-conf') || {}).hidden;
    if (!ov.hidden) window.docCerrar();
    /* (F2) con una correccion a mano: pregunta y NO cierra */
    window.docAbrir('cve');
    const ed = document.getElementById('doc-hoja').querySelector('[contenteditable][data-doc-i]');
    if (ed) { ed.textContent = String(ed.textContent || '') + ' x'; ed.dispatchEvent(new Event('input', { bubbles: true })); }
    res.f2_sinEntregar = window.docSinEntregar();
    res.f2_elem = clicFondo();
    res.f2_cerro = !!ov.hidden;
    res.f2_pregunto = !(document.getElementById('doc-conf') || {}).hidden;
    /* «Seguir editando» deja la hoja abierta */
    window.docConfCerrar();
    res.f2_sigueAbierta = !ov.hidden;
    /* (F3) el clic SOBRE la hoja no cierra */
    const h2 = document.getElementById('doc-hoja');
    h2.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    res.f3_sigueAbierta = !ov.hidden;
    window.docCerrar();
    return res;
  });

  out.errs = r.errs.slice(0, 6);
} finally { r.cerrar(); }

console.log(JSON.stringify(out, null, 1));
process.exit(0);
