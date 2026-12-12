#!/usr/bin/env node
/**
 * _probe_l37.mjs — Lote 37: las escenas en Chrome real contra el conector falso.
 *
 *   A1 · adjuntar un cine desde CeiboLink NO abre el visor (y el pendrive SI: control negativo)
 *   A4 · con el visor MINIMIZADO el aviso del ecografo SALE y responde
 *   B2 · el boton «Agregar solo las nuevas (0)»: azul y muerto, o gris y explicado
 *   L38 · MEDICION PARA UN LOTE FUTURO: burbuja con tanda pendiente + segunda tanda
 *
 *     node _probe_l37.mjs [ruta/index.html]
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { servirConectorFalso } from '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/scripts/_conector_falso.mjs';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const AQUI = dirname(new URL(import.meta.url).pathname);
const FILE = process.argv[2] || '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart/index.html';
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.json':'application/json' };
const { srv, port } = await new Promise(res => {
  const s = createServer(async (req, rq) => {
    try { const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/,'') || nom;
      const p = join(raiz, rel); if (!p.startsWith(raiz)) { rq.writeHead(403).end(); return; }
      const cuerpo = await readFile(p);
      rq.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'}).end(cuerpo);
    } catch { rq.writeHead(404).end('no'); }
  });
  s.listen(0,'127.0.0.1',()=>res({srv:s,port:s.address().port}));
});
const F = await servirConectorFalso({ origenes: 'http://127.0.0.1:' + port });
const BASE = 'http://127.0.0.1:' + F.port;
const nav = await _pw.chromium.launch({ channel: 'chrome' });
const ctx = await nav.newContext({ viewport:{width:1400,height:950} });
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push(String(e && e.message || e).slice(0,200)));

/* El fetch crudo se guarda ANTES del codigo de la pagina: la sonda habla con /_control y baja
   el archivo del conector sin que eso cuente como un pedido de la app. */
await pg.addInitScript('window.__l37fetch = window.fetch.bind(window);');

await pg.goto('http://127.0.0.1:'+port+'/'+nom, { waitUntil:'load', timeout:180000 });
await pg.waitForTimeout(2800);
const cuerpo = await readFile(join(AQUI, '_l37_cuerpo.js'), 'utf8');
console.log('inyeccion del cuerpo:', await pg.evaluate(cuerpo));

const EV = async (js) => pg.evaluate('(async()=>{ ' + js + ' })()');
let n = 0, mal = 0;
const q = (t, ok, det) => { n++; if (!ok) mal++;
  console.log((ok ? '  ok  ' : '  MAL ') + t + (det !== undefined ? '   [' + JSON.stringify(det) + ']' : '')); };

/* ════ PREPARACION ════ */
const prep = await EV(`return await window.__L37.prep(${JSON.stringify(BASE)}, ${JSON.stringify(F.codigo)});`);
console.log('\n== PREPARACION ==');
q('vinculado por el flujo real', prep.vinculado === true, prep);
q('DENOMINADOR: Configuracion quedo CERRADA', prep.cfgAbierta === false, prep);

/* ════ A1 — ADJUNTAR UN CINE DESDE CeiboLink NO ABRE EL VISOR ════ */
console.log('\n== A1 · adjuntar un cine desde CeiboLink ==');
await EV(`return await window.__L37.ctrl({ reset: true, equipos: 1, escena: 'nativoCineloop' });`);
await EV('return await window.__L37.sondear(900);');
const ids = await EV('return (await window.__L37.ctrl({})).escenario.imagenes;');
q('DENOMINADOR: el conector tiene el cineloop en espera', Array.isArray(ids) && ids.length >= 1, ids);
const v0 = await EV('return window.__L37.visor();');
q('DENOMINADOR: el visor arranca cerrado', v0.aLaVista === false && v0.datos === false, v0);
/* El cartel de llegada se cierra para que no tape nada: lo que se mide es el adjuntado. */
await EV('try { clnkAvisoCerrar(false); } catch (e) {} return 1;');
const A1 = await EV(`return await window.__L37.adjuntar(${JSON.stringify(ids)});`);
console.log('     adjuntar(ceibolink) ->', JSON.stringify(A1));
q('el visor NO se abre', A1.aLaVista === false, { aLaVista: A1.aLaVista, datos: A1.datos });
q('y no deja un visor minimizado ni cartelito', A1.oculto === false && A1.cartelito === false, A1);
q('pero el cineloop SI entro: quedo en la cola del estudio', A1.enCola === true, A1.enCola);

console.log('\n== A1 CONTROL NEGATIVO · el MISMO archivo, como del pendrive ==');
const A1n = await EV(`return await window.__L37.adjuntarPendrive(${JSON.stringify(ids[0])});`);
console.log('     adjuntar(pendrive) ->', JSON.stringify(A1n));
q('se bajaron bytes de verdad', (A1n.bytes || 0) > 0, A1n.bytes);
q('CONTROL: desde el pendrive el visor SI se abre', A1n.aLaVista === true, { aLaVista: A1n.aLaVista, err: A1n.err });

/* ════ A4 — CON EL VISOR MINIMIZADO EL AVISO SALE ════ */
console.log('\n== A4 · visor MINIMIZADO y llega un aviso ==');
await EV('try { cineSoltarTodo(); } catch (e) {} try { clnkAvisoCerrar(false); } catch (e) {} return 1;');
await EV(`return await window.__L37.ctrl({ reset: true, equipos: 1, imagenes: [] });`);
await EV('return await window.__L37.abrirVisor();');
const v1 = await EV('return window.__L37.visor();');
q('DENOMINADOR: el visor esta ABIERTO y bloquea el aviso', v1.aLaVista === true && v1.bloqueante === 'cine-ov', v1);
const v2 = await EV('return await window.__L37.minimizar();');
q('el «—» lo minimiza y deja el cartelito', v2.aLaVista === false && v2.oculto === true && v2.cartelito === true, v2);
q('Y UN VISOR MINIMIZADO NO BLOQUEA: no hay bloqueante', v2.bloqueante === '', v2.bloqueante);
await EV(`return await window.__L37.ctrl({ escena: 'unEnvio' });`);
await EV('return await window.__L37.sondear(1400);');
const c1 = await EV('return window.__L37.cartel();');
console.log('     cartel con visor minimizado ->', JSON.stringify(c1).slice(0, 420));
q('el aviso SALE con el visor minimizado', c1.abierto === true, { abierto: c1.abierto, titulo: c1.titulo });
q('y su primer boton responde: esta habilitado y tiene funcion detras',
  !!c1.b1 && c1.b1.disabled === false && c1.b1.hayFn === true, c1.b1);
const trasClic = await EV('var r = await window.__L37.clicB1(); return { r: r, cartel: window.__L37.cartel() };');
q('el clic sobre el primer boton HACE algo: el cartel avanza',
  trasClic.cartel.titulo !== c1.titulo || trasClic.cartel.abierto === false,
  { antes: c1.titulo, despues: trasClic.cartel.titulo, abierto: trasClic.cartel.abierto });

/* ════ B2/B3 — EL BOTON CON CERO NUEVAS ════ */
console.log('\n== B2/B3 · el boton «Agregar solo las nuevas (0)» ==');
await EV('try { cineSoltarTodo(); } catch (e) {} try { clnkAvisoCerrar(false); } catch (e) {} try { limpiarCampos(true); } catch (e) {} return 1;');
await EV(`return await window.__L37.ctrl({ reset: true, equipos: 1, escena: 'unEnvio' });`);
/* Se marcan las imagenes como YA VISTAS en un estudio: asi el reparto las cuenta como
   repetidas y el cartel sale con cero nuevas, que es la escena del medico. */
const ids2 = await EV('return (await window.__L37.ctrl({})).escenario.imagenes;');
await EV(`try { _clnkVistasMarcar(${JSON.stringify(ids2)}, 'estudio'); } catch (e) {} return 1;`);
/* Camino 1: FORZADO, que es «Ver lo que espera». Aca el apagado SI corre. */
await EV('try { await clnkRevisarImagenes(true); } catch (e) {} return 1;');
await pg.waitForTimeout(900);
const B1 = await EV('return window.__L37.cartel();');
console.log('     camino FORZADO ->', JSON.stringify(B1.b1));
q('CAMINO FORZADO: el cartel sale con cero nuevas', B1.abierto === true && /\(0\)/.test(B1.b1 ? B1.b1.txt : ''), B1.b1 && B1.b1.txt);
q('y el boton queda APAGADO y explicado', !!B1.b1 && B1.b1.disabled === true && B1.b1.off === true &&
  B1.b1.ariaDis === 'true' && /No hay ninguna nueva/.test(B1.b1.title), B1.b1);
/* Camino 2: una PREGUNTA ANIDADA sobre el mismo cartel, y volver. Es el camino que
   `_clnkAvisoReponer` atiende, y el unico que repone `disabled` SIN reponer la clase. */
const B2 = await EV([
  "var antes = window.__L37.cartel();",
  "var p = clnkAvisoPreguntar('Una pregunta', 'texto', [{ clave: 'si', txt: 'Si' }]);",
  "await new Promise(function (r) { setTimeout(r, 400); });",
  "var durante = window.__L37.cartel();",
  "var b = document.getElementById('clnkav-b1'); if (b) b.click();",
  "await p.catch(function () {});",
  "await new Promise(function (r) { setTimeout(r, 600); });",
  "return { antes: antes.b1, durante: durante.b1, despues: window.__L37.cartel().b1 };"
].join(' '));
console.log('     PREGUNTA ANIDADA ->', JSON.stringify(B2));
q('PREGUNTA ANIDADA: antes del ir y volver el boton estaba apagado',
  !!B2.antes && B2.antes.disabled === true && B2.antes.off === true, B2.antes);
q('AL VOLVER sigue deshabilitado', !!B2.despues && B2.despues.disabled === true, B2.despues);
q('AL VOLVER sigue con su aspecto apagado (clase clnk-av-off)',
  !!B2.despues && B2.despues.off === true, B2.despues);
q('AL VOLVER sigue con su aria-disabled y su motivo en el title',
  !!B2.despues && B2.despues.ariaDis === 'true' && /No hay ninguna nueva/.test(B2.despues.title), B2.despues);

/* ════ L38 — MEDICION PARA UN LOTE FUTURO ════ */
console.log('\n== L38 (SOLO MEDIR) · burbuja con tanda pendiente + SEGUNDA tanda ==');
await EV('try { clnkAvisoCerrar(false); } catch (e) {} try { limpiarCampos(true); } catch (e) {} return 1;');
/* El registro de lo ya avisado se vacia: las escenas de arriba usaron estas mismas imagenes,
   asi que sin esto el filtro del sondeo las descarta y el DENOMINADOR sale en falso --es lo
   que paso en la primera corrida de esta sonda--. */
/* Y el registro PERSISTIDO de vistas: la escena de B2/B3 marco estas mismas imagenes como
   ya vistas en un estudio, asi que el reparto las cuenta repetidas, el lote 35 no abre el
   cartel --pone la nota-- y el denominador sale en falso. Es la conducta correcta: lo que
   estaba mal era la escena. */
await EV("try { window._clnkAvisadas = {}; _clnkEnPuente = Object.create(null); _clnkAvisoGrupo = null; "
  + "_clnkDescartadas = Object.create(null); localStorage.removeItem('ett_clnk_vistas'); "
  + "_clnkVistas = null; } catch (e) {} return 1;");
await EV(`return await window.__L37.ctrl({ reset: true, equipos: 1, escena: 'unEnvio' });`);
await EV('return await window.__L37.sondear(1400);');
const L1 = await EV('return window.__L37.cartel();');
q('DENOMINADOR: la primera tanda abrio su cartel', L1.abierto === true, { abierto: L1.abierto, titulo: L1.titulo });
/* Se cierra con la X, que es lo que el medico hizo: eso levanta la burbuja. */
await EV("try { clnkAvisoCerrar(true); } catch (e) {} await new Promise(function(r){setTimeout(r,700);}); return 1;");
const L2 = await EV('return window.__L37.cartel();');
console.log('     tras cerrar con X ->', JSON.stringify({ abierto: L2.abierto, burbuja: L2.burbuja }));
q('DENOMINADOR: quedo la burbuja con la tanda pendiente', !!(L2.burbuja && L2.burbuja.aLaVista), L2.burbuja);
/* Y AHORA LLEGA LA SEGUNDA TANDA. */
await EV(`return await window.__L37.ctrl({ escena: 'masNuevas' });`);
await EV('return await window.__L37.sondear(1600);');
const L3 = await EV('return window.__L37.cartel();');
console.log('\n  >>> MEDICION L38 <<<');
console.log('     se abrio un cartel nuevo:', L3.abierto);
console.log('     titulo del cartel:       ', JSON.stringify(L3.titulo));
console.log('     texto del cartel:        ', JSON.stringify(String(L3.texto).slice(0, 180)));
console.log('     burbuja a la vista:      ', !!(L3.burbuja && L3.burbuja.aLaVista));
console.log('     texto de la burbuja:     ', JSON.stringify(L3.burbuja ? L3.burbuja.txt : null));
console.log('     primer boton:            ', JSON.stringify(L3.b1));
const L4 = await EV("return { pend: (await window.__L37.ctrl({})).escenario.imagenes_pendientes, ids: (await window.__L37.ctrl({})).escenario.imagenes };");
console.log('     el conector tiene en espera:', L4.pend, L4.ids);

/* ════ CIERRE ════ */
console.log('\n== CIERRE ==');
q('cero errores de pagina', errs.length === 0, errs);
console.log('\n' + (mal ? '  ' + mal + ' DE ' + n + ' MAL' : '  ' + n + '/' + n + ' ok'));
await nav.close(); try { F.srv.close(); } catch (e) {} srv.close();
process.exit(0);
