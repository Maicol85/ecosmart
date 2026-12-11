#!/usr/bin/env node
/**
 * _probe_l34.mjs — Lote 34: las CINCO escenas en Chrome real contra el conector falso.
 *
 *   C  · Config CERRADA + puente reinstalado  -> LA NUEVA: avisa sin que nadie abra Config
 *   c3 · L33-c: el aviso sobrevive a reabrir Config, y se va al vincular de nuevo
 *   B  · Config ABIERTA + puente reinstalado  -> regresion del CAMBIO 3 del lote 33
 *   N  · 503 (orthancCaido), con Config cerrada Y abierta -> CONTROL NEGATIVO: no es un corte
 *   A  · puente APAGADO, Config abierta       -> regresion del CAMBIO 1 del lote 33
 *
 *     node _probe_l34.mjs [ruta/index.html]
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
      rq.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'}).end(await readFile(p));
    } catch { rq.writeHead(404).end('no'); }
  });
  s.listen(0,'127.0.0.1',()=>res({srv:s,port:s.address().port}));
});
const F = await servirConectorFalso({ origenes: 'http://127.0.0.1:' + port });
const BASE = 'http://127.0.0.1:' + F.port;
const nav = await _pw.chromium.launch({ channel: 'chrome' });
const ctx = await nav.newContext({ viewport:{width:1280,height:900} });
const pg = await ctx.newPage();
const errs = [];
pg.on('pageerror', e => errs.push(String(e && e.message || e).slice(0,200)));

/* El contador de rutas se instala ANTES que el codigo de la pagina, y guarda el `fetch` crudo
   para que el propio `/_control` de la sonda no se cuente como un pedido de la app. */
await pg.addInitScript(`
  window.__l34fetch = window.fetch.bind(window);
  window.__l34rutas = Object.create(null);
  window.fetch = function (u, o) {
    try {
      var s = String(u);
      var m = s.match(/\\/(v1\\/[a-z]+|_control)/);
      var k = m ? m[1] : 'otro';
      if (k !== '_control' || s.indexOf('__sonda') >= 0) {
        window.__l34rutas[k] = (window.__l34rutas[k] || 0) + 1;
      }
    } catch (e) {}
    return window.__l34fetch(u, o);
  };
`);
await pg.goto('http://127.0.0.1:'+port+'/'+nom, { waitUntil:'load', timeout:180000 });
await pg.waitForTimeout(2800);
const cuerpo = await readFile(join(AQUI, '_l34_cuerpo.js'), 'utf8');
console.log('inyeccion del cuerpo:', await pg.evaluate(cuerpo));
await pg.evaluate('(function(){ window.__L34.rutas = window.__l34rutas; ' +
  'window.__L34.reset = function(){ window.__L34.toasts = []; ' +
  'Object.keys(window.__l34rutas).forEach(function(k){ delete window.__l34rutas[k]; }); }; ' +
  'window.__L34.rutasDe = function(){ var o={}; Object.keys(window.__l34rutas).forEach(' +
  'function(k){ o[k]=window.__l34rutas[k]; }); return o; }; return 1; })()');

const EV = async (js) => pg.evaluate('(async()=>{ ' + js + ' })()');
let n = 0, mal = 0;
const q = (t, ok, det) => { n++; if (!ok) mal++;
  console.log((ok ? '  ok  ' : '  MAL ') + t + (det !== undefined ? '   [' + JSON.stringify(det) + ']' : '')); };
const P = o => JSON.stringify(o);

/* ════ PREPARACION ════ */
const prep = await EV(`return await window.__L34.prep(${JSON.stringify(BASE)}, ${JSON.stringify(F.codigo)});`);
console.log('\n== PREPARACION ==');
q('vinculado por el flujo real', prep.vinculado === true, prep);
q('DENOMINADOR: Configuracion quedo CERRADA', prep.cfgAbierta === false, prep);
const base0 = await EV('return window.__L34.estado();');
q('DENOMINADOR: el ayudante nuevo existe', base0.hayAyudante === true, base0.hayAyudante);
q('arranca con token y sondeo vivo', base0.token === true && base0.timerVivo === true, { t: base0.token, tv: base0.timerVivo });
q('arranca con la luz en Conectado', base0.luz.indexOf('Conectado') >= 0, base0.luz);

/* ════ ESCENA C — LA NUEVA: Config CERRADA, puente reinstalado ════ */
console.log('\n== ESCENA C · Config CERRADA + puente reinstalado (LA NUEVA) ==');
await EV('window.__L34.reset(); return 1;');
await EV(`return await window.__L34.ctrl({ tokenInvalido: true, imagenes: window.__L34.imgs || undefined });`);
/* Las imagenes se ponen EN EL MISMO control que el 401, para que el cartel grande no llegue a
   abrirse en un turno bueno: asi el detector es `clnkRevisarImagenes` y nada mas. */
await EV(`return await window.__L34.ctrl({ escena: 'unEnvio' });`);
await pg.waitForTimeout(9000);
const C = await EV('return window.__L34.estado();');
q('la Config siguio CERRADA todo el tiempo', C.cfg === false, C.cfg);
q('AVISA sin abrir Configuracion: salio el toast', C.toasts.length === 1 && /no reconoce este navegador/i.test(C.toasts[0]), C.toasts);
q('el token se borro', C.token === false, C.token);
q('el sondeo se apago', C.sondeoDebe === false && C.timerVivo === false, { sd: C.sondeoDebe, tv: C.timerVivo });
q('la luz quedo en Sin vincular', /Sin vincular/.test(C.luz) && /no reconoce/i.test(C.luz), C.luz);
q('la caja del codigo quedo OFRECIDA', C.cajaCodigo !== false, C.cajaCodigo);
q('el aviso quedo escrito con la frase larga', /no va a avisarte de las imagenes/i.test(C.vmsg.replace(/á|à/g,'a')), C.vmsg.slice(0,70));
q('el corte se declara vigente', C.corteVigente === true, C.corteVigente);
q('DETECTOR: pidio /v1/imagenes', (C.rutas['v1/imagenes'] || 0) >= 1, C.rutas);
q('DETECTOR: NO fue una lectura del panel (cero conexion y cero ajustes)',
  !C.rutas['v1/conexion'] && !C.rutas['v1/ajustes'], C.rutas);
q('el toast salio UNA sola vez (pestillo), no uno por turno', C.toasts.length === 1, C.toasts.length);

/* ════ L33-c — el aviso sobrevive a reabrir Config ════ */
console.log('\n== L33-c · el aviso sobrevive a reabrir Configuracion ==');
await EV('return await window.__L34.abrirCfg();');
const c1 = await EV('return window.__L34.estado();');
q('al ABRIR Config el aviso sigue ahi', /no va a avisarte/i.test(c1.vmsg.replace(/á/g,'a')), c1.vmsg.slice(0,70));
q('y la luz lo acompana', /Sin vincular/.test(c1.luz), c1.luz);
await EV('return await window.__L34.cerrarCfg();');
await EV('return await window.__L34.abrirCfg();');
const c2 = await EV('return window.__L34.estado();');
q('a la SEGUNDA reapertura tambien', /no va a avisarte/i.test(c2.vmsg.replace(/á/g,'a')), c2.vmsg.slice(0,70));
q('UN solo recuadro, no apilados',
  (await EV("var v=document.getElementById('cfg-clnk-vmsg'); return v ? v.children.length : -1;")) === 1,
  await EV("var v=document.getElementById('cfg-clnk-vmsg'); return v ? v.children.length : -1;"));
const rel = await EV(`return await window.__L34.relink(${JSON.stringify(F.codigo)});`);
const c3 = await EV('return window.__L34.estado();');
q('al vincular de nuevo vuelve el token', rel === true && c3.token === true, { rel, t: c3.token });
q('y el corte deja de estar vigente', c3.corteVigente === false, c3.corteVigente);
await EV('return await window.__L34.abrirCfg();');
const c4 = await EV('return window.__L34.estado();');
q('reabrir Config ya NO reescribe el aviso del corte', !/no va a avisarte/i.test(c4.vmsg.replace(/á/g,'a')), c4.vmsg.slice(0,70));
await EV('return await window.__L34.cerrarCfg();');

/* ════ CONTROL NEGATIVO — 503: NO es un corte ════ */
console.log('\n== CONTROL NEGATIVO · 503 (orthancCaido) NO es un corte ==');
await EV('window.__L34.reset(); return 1;');
await EV(`return await window.__L34.ctrl({ orthancCaido: true, escena: 'unEnvio' });`);
await pg.waitForTimeout(9000);
const N1 = await EV('return window.__L34.estado();');
q('Config cerrada: NINGUN toast', N1.toasts.length === 0, N1.toasts);
q('el token SOBREVIVE', N1.token === true, N1.token);
q('el sondeo SIGUE vivo', N1.timerVivo === true, N1.timerVivo);
q('la luz NO dice Sin vincular', !/Sin vincular/.test(N1.luz), N1.luz);
q('DENOMINADOR: el 503 de verdad llego (se pidio /v1/imagenes)', (N1.rutas['v1/imagenes'] || 0) >= 1, N1.rutas);
await EV('return await window.__L34.abrirCfg();');
await pg.waitForTimeout(5000);
const N2 = await EV('return window.__L34.estado();');
q('Config abierta con 503: tampoco hay toast ni corte', N2.toasts.length === 0 && N2.token === true, { t: N2.toasts, k: N2.token });
q('DENOMINADOR: con Config abierta SI se leyo el panel', (N2.rutas['v1/conexion'] || 0) >= 1, N2.rutas);
await EV('return await window.__L34.cerrarCfg();');

/* ════ ESCENA B — Config ABIERTA, puente reinstalado ════ */
console.log('\n== ESCENA B · Config ABIERTA + puente reinstalado (regresion CAMBIO 3) ==');
await EV(`return await window.__L34.relink(${JSON.stringify(F.codigo)});`);
await EV('return await window.__L34.abrirCfg();');
await EV('window.__L34.reset(); return 1;');
await EV(`return await window.__L34.ctrl({ tokenInvalido: true });`);
await pg.waitForTimeout(9000);
const B = await EV('return window.__L34.estado();');
q('la Config estaba ABIERTA', B.cfg === true, B.cfg);
q('la luz paso a Sin vincular', /Sin vincular/.test(B.luz), B.luz);
q('el token se borro', B.token === false, B.token);
q('el sondeo se apago', B.timerVivo === false, B.timerVivo);
q('el aviso quedo escrito', /no va a avisarte/i.test(B.vmsg.replace(/á/g,'a')), B.vmsg.slice(0,70));
q('UN solo recuadro aunque el 401 llega por tres puertas',
  (await EV("var v=document.getElementById('cfg-clnk-vmsg'); return v ? v.children.length : -1;")) === 1,
  await EV("var v=document.getElementById('cfg-clnk-vmsg'); return v ? v.children.length : -1;"));
q('un solo toast', B.toasts.length === 1, B.toasts.length);

/* ════ ESCENA A — puente APAGADO ════ */
console.log('\n== ESCENA A · puente APAGADO (regresion CAMBIO 1) ==');
await EV(`return await window.__L34.relink(${JSON.stringify(F.codigo)});`);
await EV('return await window.__L34.abrirCfg();');
await pg.waitForTimeout(5200);
const A0 = await EV('return window.__L34.estado();');
q('DENOMINADOR: antes de apagar, la luz decia Conectado', /Conectado/.test(A0.luz), A0.luz);
/* El apagado se sincroniza con NADA en vuelo: si cae dentro de la ventana de 400 ms del rebote
   de `clnkRefrescar` se mide el borde equivocado -- lo pago el lote 33. */
await EV('window.__L34.reset(); return 1;');
await pg.waitForTimeout(1500);
await new Promise(r => F.srv.close(r));
const t0 = Date.now();
let luzA = '', msA = -1;
for (let i = 0; i < 12; i++) {
  await pg.waitForTimeout(1000);
  luzA = await EV('return window.__L34.luz();');
  if (/No responde/i.test(luzA)) { msA = Date.now() - t0; break; }
}
q('la luz paso SOLA a No responde, sin apretar Actualizar', /No responde/i.test(luzA), { luzA, msA });
q('y tardo un turno o dos (menos de 9 s)', msA > 0 && msA < 9000, msA);
const A = await EV('return window.__L34.estado();');
q('el token SOBREVIVE a un puente muerto', A.token === true, A.token);
q('el sondeo SIGUE vivo (el puente puede volver)', A.timerVivo === true, A.timerVivo);
q('NINGUN toast de corte: un puente muerto no es un 401', A.toasts.length === 0, A.toasts);
q('el aviso NO se apila: el contenedor del estado tiene un hijo',
  (await EV("var v=document.getElementById('cfg-clnk-estado'); return v ? v.children.length : -1;")) <= 2,
  await EV("var v=document.getElementById('cfg-clnk-estado'); return v ? v.children.length : -1;"));

console.log('\nerrores de pagina: ' + (errs.length ? JSON.stringify(errs.slice(0,5)) : 'ninguno'));
q('cero errores de pagina', errs.length === 0, errs.slice(0,3));
console.log('\nRESULTADO  ' + (n - mal) + '/' + n + (mal ? '   MAL: ' + mal : '   todo verde'));
await nav.close(); srv.close();
process.exit(mal ? 1 : 0);
