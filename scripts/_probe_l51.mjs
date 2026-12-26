/*
 * SONDA DEL LOTE 51 -- la aorta en el informe.
 * Para cada escena de datos FICTICIOS mide: el cuerpo del informe en los TRES estilos,
 * el EN SUMA, la fila de aorta del PPT y los textos del PDF (espia sobre jsPDF).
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
  let pap = 'undefined'; try { pap = typeof aoPapel; } catch (e) {}
  out.ARBOL = { aoPapel: pap, aoSegFrase: typeof window.aoSegFrase };

  const set = (id, v) => { const e = document.getElementById(id); if (!e) return 'SIN ' + id;
    e.value = v; try { e.dispatchEvent(new Event('input', {bubbles:true})); } catch (x) {}
    try { e.dispatchEvent(new Event('change', {bubbles:true})); } catch (x) {} return null; };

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

  /* Las frases por la NEGATIVA que esta casa prohibe, mas las de la aorta. */
  const NEG = ['no se puede', 'No se puede', 'datos insuficientes', 'Datos insuficientes',
               'no clasificable', 'no se pudo', 'No se pudo', 'sin clasificar',
               'verificar la medici', 'fuera de rango', 'no valorad', 'No valorad',
               'Completar', 'no estimable', 'No estimable'];

  const RENG = /aorta|a[oó]rtic|sinusal|sinotubular|cayado|senos de Valsalva/i;

  const estilos = ['conciso', 'estandar', 'narrativo'];
  const cuerpoPorEstilo = async () => {
    const o = {};
    /* ⚠️ \`estiloInforme\` es un \`let\` de nivel de script y NO vive en window: asignarle
       window.estiloInforme crea otra propiedad y estiloPick sigue leyendo la lexica, asi que
       los tres estilos salian IDENTICOS -el estandar- y el A/B comparaba una sola redaccion.
       El unico dueño que la escribe es setEstiloInforme. */
    for (const e of estilos) {
      try { setEstiloInforme(e); } catch (x) {}
      try { generarInforme({ silencioso: false }); } catch (x) { o[e] = 'ERR ' + x.message; continue; }
      await esp(260);
      o[e] = (document.getElementById('informe_texto') || {}).value || '';
    }
    try { setEstiloInforme('estandar'); } catch (x) {}
    return o;
  };

  const escena = async (nombre, campos) => {
    window._ettEditandoId = null;
    try { limpiarCampos(true); } catch (e) {}
    await esp(300);
    set('nombre', 'Paciente de prueba'); set('ci', '0000000');
    for (const k in campos) set(k, campos[k]);
    try { calcBSA(); } catch (e) {}
    try { calcAorta(); } catch (e) {}
    await esp(380);

    const cue = await cuerpoPorEstilo();
    const suma = (document.getElementById('en_suma') || {}).value || '';
    const pt = pdfTextos(); const pdf = pt.join(' | ');

    /* Los renglones del informe que hablan de la aorta, por estilo. */
    const reng = {};
    estilos.forEach(e => { reng[e] = String(cue[e]).split('\\n').filter(l => RENG.test(l)); });
    const sumaAo = suma.split('\\n').filter(l => RENG.test(l));
    const pdfAo  = pt.filter(l => RENG.test(l));

    /* negativas: en que superficie aparece cada frase prohibida, mirando SOLO lo de la aorta */
    const donde = {};
    NEG.forEach(f => { const en = [];
      estilos.forEach(e => { if (reng[e].join(' ').indexOf(f) >= 0) en.push('cuerpo:' + e); });
      if (sumaAo.join(' ').indexOf(f) >= 0) en.push('ensuma');
      if (pdfAo.join(' ').indexOf(f) >= 0) en.push('pdf');
      if (en.length) donde[f] = en.join(','); });

    /* el estado que decidio la frase, para poder leer el resultado */
    let med = 'SIN aoSegsMedidos';
    try { med = aoSegsMedidos().map(m => m.sg.k + ':' + m.val + ':' + m.grado +
            (m.porIda ? ':porIda' : '')).join(' '); } catch (e) { med = 'ERR ' + e.message; }
    let papel = 'SIN aoPapel';
    try { papel = (typeof aoPapel === 'function') ? JSON.stringify({ txt: aoPapel() && aoPapel().txt,
            nar: aoPapel() && aoPapel().nar, n: aoPapel() ? aoPapel().dil.length : null }) : 'SIN aoPapel';
    } catch (e) { papel = 'ERR ' + e.message; }

    /* la fila de aorta del PPT: es numerica y no debe moverse */
    let pptAo = 'SIN _pptNum';
    try { pptAo = String(window._pptNum ? window._pptNum('ao_sin') : 'SIN'); } catch (e) { pptAo = 'ERR'; }

    out[nombre] = { medidos: med, papel: papel, renglones: reng, ensuma: sumaAo,
                    pdfAorta: pdfAo, pptSenoValsalva: pptAo, nPdf: pt.length,
                    negativas: donde,
                    cuerpoCompleto: cue.estandar, sumaCompleta: suma };
  };

  const H = { sexo:'M', edad:'70', peso:'80', talla:'175' };   // BSA DuBois ~1,96
  const M = { sexo:'F', edad:'70', peso:'62', talla:'160' };   // BSA ~1,65
  const HJ = { sexo:'M', edad:'25', peso:'80', talla:'175' };
  const MJ = { sexo:'F', edad:'25', peso:'62', talla:'160' };
  const CH = { sexo:'F', edad:'60', peso:'42', talla:'148' };  // BSA ~1,32 -- superficie chica
  const mix = (base, extra) => Object.assign({}, base, extra);

  /* --- normales --- */
  await escena('N1_normal_hombre_mayor', mix(H, { ao_sin:'34', ao_st:'30', ao_tub:'32' }));
  await escena('N2_normal_mujer_mayor',  mix(M, { ao_sin:'30', ao_st:'28', ao_tub:'30' }));
  await escena('N3_normal_hombre_joven', mix(HJ,{ ao_sin:'32', ao_st:'30', ao_tub:'31' }));
  await escena('N4_normal_mujer_joven',  mix(MJ,{ ao_sin:'29', ao_st:'27', ao_tub:'29' }));
  await escena('N5_normal_cinco_segs',   mix(H, { ao_sin:'34', ao_st:'30', ao_tub:'32', diam_cayado:'30', diam_ao_toracica:'25' }));

  /* --- un solo segmento dilatado --- */
  await escena('D1_solo_senos',      mix(H, { ao_sin:'43', ao_st:'30', ao_tub:'32' }));
  await escena('D2_solo_sinotub',    mix(H, { ao_sin:'34', ao_st:'39', ao_tub:'32' }));
  await escena('D3_solo_ascendente', mix(H, { ao_sin:'34', ao_st:'30', ao_tub:'45' }));
  await escena('D4_solo_cayado',     mix(H, { ao_sin:'34', diam_cayado:'44' }));
  await escena('D5_solo_descend',    mix(H, { ao_sin:'34', diam_ao_toracica:'38' }));
  await escena('D6_dos_segmentos',   mix(H, { ao_sin:'43', ao_st:'30', ao_tub:'45' }));
  await escena('D7_tres_segmentos',  mix(H, { ao_sin:'43', ao_st:'39', diam_cayado:'44' }));

  /* --- superficie corporal chica: el indice vota --- */
  await escena('I1_chica_por_indice', mix(CH, { ao_sin:'32', ao_st:'28', ao_tub:'30' }));
  await escena('I2_chica_normal',     mix(CH, { ao_sin:'27', ao_st:'26', ao_tub:'28' }));

  /* --- bordes exactos de cada corte --- */
  await escena('B1_seno_H_39', mix(H, { ao_sin:'39' }));
  await escena('B2_seno_H_40', mix(H, { ao_sin:'40' }));
  await escena('B3_seno_M_35', mix(M, { ao_sin:'35' }));
  await escena('B4_seno_M_36', mix(M, { ao_sin:'36' }));
  await escena('B5_st_H_38',   mix(H, { ao_st:'38' }));
  await escena('B6_st_H_381',  mix(H, { ao_st:'38.1' }));
  await escena('B7_st_M_33',   mix(M, { ao_st:'33' }));
  await escena('B8_st_M_331',  mix(M, { ao_st:'33.1' }));
  await escena('B9_tub_H_40',  mix(H, { ao_tub:'40' }));
  await escena('B10_tub_H_401',mix(H, { ao_tub:'40.1' }));
  await escena('B11_tub_M_36', mix(M, { ao_tub:'36' }));
  await escena('B12_tub_M_361',mix(M, { ao_tub:'36.1' }));
  await escena('B13_cay_40',   mix(H, { diam_cayado:'40' }));
  await escena('B14_cay_401',  mix(H, { diam_cayado:'40.1' }));
  await escena('B15_desc_35',  mix(H, { diam_ao_toracica:'35' }));
  await escena('B16_desc_351', mix(H, { diam_ao_toracica:'35.1' }));

  /* --- faltan datos que la regla necesita --- */
  await escena('F1_sin_sexo_38',     { edad:'70', peso:'80', talla:'175', ao_sin:'38', ao_st:'30' });
  await escena('F2_sin_sexo_34',     { edad:'70', peso:'80', talla:'175', ao_sin:'34', ao_st:'30' });
  await escena('F3_sin_sexo_42',     { edad:'70', peso:'80', talla:'175', ao_sin:'42', ao_st:'30' });
  await escena('F4_sin_bsa',         { sexo:'M', edad:'70', ao_sin:'34', ao_st:'30' });
  await escena('F5_sin_edad',        { sexo:'M', peso:'80', talla:'175', ao_sin:'34', ao_st:'30' });
  await escena('F6_fuera_de_rango',  mix(H, { ao_sin:'5.2', ao_st:'30' }));
  await escena('F7_fuera_y_dilat',   mix(H, { ao_sin:'5.2', ao_tub:'45' }));
  await escena('F8_sin_ningun_diam', mix(H, {}));

  /* --- la bicuspide y su fenotipo --- */
  await escena('V1_bic_feno_normal', mix(H, { ao_sin:'34', va_morf:'Bic\u00faspide', vab_fenotipo:'raiz' }));
  await escena('V2_bic_feno_sin_ao', mix(H, { va_morf:'Bic\u00faspide', vab_fenotipo:'raiz' }));
  await escena('V3_bic_feno_dilat',  mix(H, { ao_sin:'43', va_morf:'Bic\u00faspide', vab_fenotipo:'raiz' }));
  await escena('V4_bic_feno_sinsexo',{ edad:'70', peso:'80', talla:'175', ao_sin:'38',
                                       va_morf:'Bic\u00faspide', vab_fenotipo:'raiz' });
  return out;
})()`);
console.log(JSON.stringify(R, null, 1));
await nav.close(); srv.close(); process.exit(0);
