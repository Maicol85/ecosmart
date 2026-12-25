/*
 * SONDA DEL LOTE 50 -- funcion diastolica y fibrilacion auricular en el informe.
 * Mide, para SIETE escenas de datos FICTICIOS, que dice cada superficie de papel:
 *   _diastResult.texto / .textoSuma / .clave, el cuerpo del informe (#informe_texto),
 *   el EN SUMA (#en_suma) y los TEXTOS DEL PDF (espia sobre el constructor de jsPDF).
 * Sirve para los DOS arboles: el base y el vivo.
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

  /* detector de que son dos arboles */
  let mono = 'undefined'; try { mono = typeof DIAST_FA_MONOFASICO; } catch (e) {}
  out.ARBOL = { faFrase: typeof window._diastFAFrase, monofasico: mono };

  const set = (id, v) => { const e = document.getElementById(id); if (!e) return 'SIN ' + id;
    e.value = v; try { e.dispatchEvent(new Event('input', {bubbles:true})); } catch (x) {}
    try { e.dispatchEvent(new Event('change', {bubbles:true})); } catch (x) {} return null; };

  /* El PDF por su generador REAL, con el constructor de jsPDF envuelto: nada se baja. */
  const pdfTextos = () => {
    if (typeof window.jspdf === 'undefined') return ['SIN jsPDF'];
    const orig = window.jspdf.jsPDF; const t = [];
    function Env(){ const d = new orig(arguments[0]); const oT = d.text;
      d.text = function(x){ t.push(typeof x === 'string' ? x : (Array.isArray(x) ? x.join(' ') : String(x)));
        return oT.apply(d, arguments) };
      d.save = function(){ return d }; return d }
    Env.API = orig.API; Env.version = orig.version;
    window.jspdf.jsPDF = Env;
    try { generarPDFReal(); } catch (e) { t.push('ERROR PDF: ' + (e && e.message || e)); }
    finally { window.jspdf.jsPDF = orig; }
    return t;
  };

  const NEG = ['no se puede calcular', 'No se puede graduar', 'No se puede estimar',
               'no estimable', 'Datos insuficientes para clasificar', 'no clasificable',
               'no valorada por datos insuficientes', 'Completar', 'No se valor',
               'no cumple criterios de grado'];

  const escena = async (nombre, algo, ritmo, campos) => {
    window._ettEditandoId = null;
    try { limpiarCampos(true); } catch (e) {}
    await esp(300);
    set('nombre', 'Paciente de prueba'); set('ci', '0000000');
    set('peso', '70'); set('talla', '170');
    set('diast_algoritmo', algo); set('diast_ritmo', ritmo);
    for (const k in campos) set(k, campos[k]);
    try { calcDiastol(); } catch (e) {}
    await esp(420);
    const d = window._diastResult || {};
    try { generarInforme({ silencioso: true }); } catch (e) {}
    await esp(500);
    const cuerpo = (document.getElementById('informe_texto') || {}).value || '';
    const suma   = (document.getElementById('en_suma') || {}).value || '';
    const pt = pdfTextos(); const pdf = pt.join(' | ');
    const donde = {};
    NEG.forEach(f => { const en = [];
      if (String(d.texto || '').indexOf(f) >= 0) en.push('texto');
      if (String(d.textoSuma || '').indexOf(f) >= 0) en.push('suma');
      if (cuerpo.indexOf(f) >= 0) en.push('cuerpo');
      if (suma.indexOf(f) >= 0) en.push('ensuma');
      if (pdf.indexOf(f) >= 0) en.push('pdf');
      if (en.length) donde[f] = en.join(','); });
    /* el renglon de la diastolica tal como sale en el cuerpo */
    const reng = cuerpo.split('\\n').filter(l => /diast|llenado|monof/i.test(l));
    const bdg = (document.getElementById('dd-interp') || {}).textContent || '';
    /* LA FILA DEL PPT (L50-d). crudo es lo que el emisor publicaba en el arbol base --el badge
       sin el nombre de la guia-- y ppt lo que publica hoy. Cadena vacia = la fila NO sale,
       porque el helper de fila del PPT no empuja un valor vacio.
       (SIN ACENTOS GRAVES: esto viaja dentro de un template literal.) */
    let crudo = 'SIN _pptSinGuia', fppt = 'SIN _pptDiastFila';
    try { const _el = document.getElementById('dd-interp');
          const _v = _el && _el.querySelector('.calc-val, .badge');
          let _t = String((_v ? _v.textContent : (_el ? _el.textContent : '')) || '').replace(/\\s+/g, ' ').trim();
          if (_t === '\u2014' || _t === '-') _t = '';
          crudo = window._pptSinGuia(_t); } catch (e) { crudo = 'ERR ' + e.message; }
    try { fppt = (typeof window._pptDiastFila === 'function') ? window._pptDiastFila() : crudo; } catch (e) { fppt = 'ERR ' + e.message; }
    out[nombre] = { badge: bdg.trim(), clave: d.clave || null, ritmo: d.ritmo || null, algo: d.algoritmo || null,
                    texto: d.texto, suma: d.textoSuma, faSinFrase: !!d.faSinFrase,
                    pptCrudo: crudo, ppt: fppt, pptTxt: d.pptTxt || null,
                    renglon: reng, nPdf: pt.length, negativas: donde };
  };

  await escena('S1_sinusal_grado',   'ase2025', 'sinusal', { onda_e:'120', onda_a:'80', e_sep:'5', e_lat:'6', vmax_it:'3.0', ai_vol:'80' });
  await escena('S1b_sinusal_indet',  'ase2025', 'sinusal', { onda_e:'120', onda_a:'50', e_sep:'8', e_lat:'10', vmax_it:'3.0', ai_vol:'80' });
  await escena('S1c_normal_total',   'ase2025', 'sinusal', { onda_e:'80', onda_a:'70', e_sep:'10', e_lat:'12', vmax_it:'2.0', ai_vol:'40' });
  await escena('S2_sinusal_insuf',   'ase2025', 'sinusal', { e_sep:'5', e_lat:'6' });
  await escena('S3_normal_singrado', 'ase2025', 'sinusal', { e_sep:'5', e_lat:'6', onda_e:'55', vmax_it:'2.0', triv:'90' });
  await escena('S4_no_estimable',    'ase2025', 'sinusal', { e_sep:'5', e_lat:'6', onda_e:'55', vmax_it:'2.0' });
  await escena('S5_sin_nada',        'ase2025', 'sinusal', {});
  await escena('S6_fa_sin_datos',    'ase2025', 'fa',      {});
  await escena('S7_fa_elevada',      'ase2025', 'fa',      { onda_e:'110', e_sep:'8', vmax_it:'3.0', tde:'150' });
  await escena('S8_fa_normal',       'ase2025', 'fa',      { onda_e:'80', e_sep:'10', vmax_it:'2.0', tde:'220' });
  await escena('S9_fa16_1pos',       'ase2016', 'fa',      { vmax_it:'3.1' });
  await escena('S10_fa16_0pos',      'ase2016', 'fa',      { vmax_it:'2.0' });
  await escena('S11_fa16_sin_datos', 'ase2016', 'fa',      {});
  await escena('S12_fa_bse_indet',   'bse2024', 'fa',      { onda_e:'110', e_sep:'8' });
  await escena('S13_bse_sin_eprima', 'bse2024', 'sinusal', { onda_e:'70', onda_a:'60', e_sep:'9', e_lat:'11', vmax_it:'2.0', ai_vol:'40' });
  await escena('S14_bse_discord',    'bse2024', 'sinusal', { onda_e:'70', onda_a:'60', e_sep:'9', e_lat:'11', vmax_it:'3.2' });
  await escena('S15_a16_insuf',      'ase2016', 'sinusal', {});
  await escena('S16_a16_indet',      'ase2016', 'sinusal', { onda_e:'70', onda_a:'70', e_sep:'9', e_lat:'11', vmax_it:'3.2' });
  return out;
})()`);
console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
