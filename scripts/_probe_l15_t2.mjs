#!/usr/bin/env node
/**
 * _probe_l15_t2.mjs - TAREA 2: el boton visible, el modo solo video y la franja.
 *     node scripts/_probe_l15_t2.mjs <ruta-absoluta/index.html>
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
const _pw = (await import(process.env.HOME + '/.pwtmp/node_modules/playwright/index.js')).default;
const FILE = process.argv[2];
if (!FILE) { console.error('falta la ruta ABSOLUTA del index.html'); process.exit(2); }
const raiz = dirname(FILE), nom = FILE.slice(raiz.length + 1);
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css' };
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
const CUERPO = await readFile(new URL('./_probe_l15_t2_cuerpo.js', import.meta.url), 'utf8');
const nav = await _pw.chromium.launch({ channel:'chrome', headless:false });
const ctx = await nav.newContext({ viewport: null });
const pg = await ctx.newPage();
const errs = []; pg.on('pageerror', e => errs.push(String(e&&e.message||e).slice(0,160)));
await pg.goto('http://127.0.0.1:' + port + '/' + nom, { waitUntil:'load' });
await pg.waitForTimeout(1800);
await pg.evaluate(() => { try { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; } catch (e) {} });
const OUT = { errsPagina: errs };
const pix = async (etiq) => {
  const png = await pg.screenshot();
  const b64 = png.toString('base64');
  return pg.evaluate(`(async () => {
    const img = new Image();
    await new Promise(r => { img.onload = r; img.onerror = r; img.src = 'data:image/png;base64,' + ` + JSON.stringify(b64) + `; });
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const p = (x,y) => { const d = g.getImageData(x,y,1,1).data; return d[0]+','+d[1]+','+d[2]; };
    const W = img.width, H = img.height;
    return { w: W, h: H, centro: p(W>>1, H>>1), arribaIzq: p(60, 60), abajoIzq: p(60, H-60),
             bordeIzq: p(6, H>>1), bordeDer: p(W-6, H>>1) };
  })()`);
};
try {
  await pg.evaluate(CUERPO);
  await pg.bringToFront();
  OUT.prep = await pg.evaluate('__L15.prep(1016,708)');
  OUT.numColorNormal = await pg.evaluate('__L15.numColorNormal()');
  /* la medicion se siembra con CLICS REALES: un `click` sintetico con clientX no entero se
     trunca al pixel y los dos puntos pueden caer en el mismo */
  await pg.evaluate(`(() => { if (!_medOn) medToggle(); medHerramienta('dist'); return true; })()`);
  await pg.waitForTimeout(260);
  const q1 = await pg.evaluate(`(() => { const c = document.getElementById('cine-med'), r = c.getBoundingClientRect();
    return { x: Math.round(r.left + 100*(r.width/c.width)), y: Math.round(r.top + 100*(r.height/c.height)) }; })()`);
  const q2 = await pg.evaluate(`(() => { const c = document.getElementById('cine-med'), r = c.getBoundingClientRect();
    return { x: Math.round(r.left + 400*(r.width/c.width)), y: Math.round(r.top + 100*(r.height/c.height)) }; })()`);
  await pg.mouse.click(q1.x, q1.y); await pg.waitForTimeout(240);
  await pg.mouse.click(q2.x, q2.y); await pg.waitForTimeout(420);
  /* ⚠️ EL ORDEN IMPORTA: desde P11 las medidas quedan atadas a SU CUADRO, asi que cambiar de
     cuadro despues de medir las guarda y deja el cuadro nuevo vacio -que es la conducta
     correcta y no un defecto-. Se va al cuadro PRIMERO y se siembra despues. */
  await pg.evaluate(`(() => { _vCon(_vistaA, function () { cineIr(5); }); return true; })()`);
  await pg.waitForTimeout(320);
  OUT.sembrado = await pg.evaluate('__L15.sembrarMedido()');
  await pg.waitForTimeout(200);
  OUT.antes = await pg.evaluate('__L15.estado()');
  /* ── 2.3 · PRIMER CICLO: entrar y salir SIN TOCAR NADA ── */
  const ptoSolo = async () => pg.evaluate(`(() => { const b = document.getElementById('cine-solo'); if (!b) return null;
    const r = b.getBoundingClientRect(); return { x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2) }; })()`);
  let pb = await ptoSolo();
  OUT.puntoSolo = pb;
  if (pb) await pg.mouse.click(pb.x, pb.y);
  await pg.waitForTimeout(1100);
  OUT.solo = await pg.evaluate('__L15.medirSolo()');
  OUT.pixSolo = await pix('solo');
  OUT.dentroSinTocar = await pg.evaluate('__L15.estado()');
  await pg.keyboard.press('Escape');
  await pg.waitForTimeout(800);
  OUT.despues = await pg.evaluate('__L15.estado()');
  OUT.trasEsc = await pg.evaluate(`(() => ({ activo: cineSoloActivo(), capa: !!document.querySelector('[data-cine-solo]'),
    visorAbierto: document.getElementById('cine-ov').style.display !== 'none', fsActiva: cineFsActiva() }))()`);
  /* ── SEGUNDO CICLO: las teclas y el ocultado ── */
  pb = await ptoSolo();
  if (pb) await pg.mouse.click(pb.x, pb.y);
  await pg.waitForTimeout(1000);
  await pg.keyboard.press('ArrowRight');
  await pg.waitForTimeout(300);
  OUT.trasFlecha = await pg.evaluate('__L15.estado()');
  await pg.keyboard.press('Space');
  await pg.waitForTimeout(420);
  OUT.trasEspacio = await pg.evaluate(`(() => ({ corre: !!(_vistaA.datos && _vistaA.datos.timer) }))()`);
  await pg.keyboard.press('Space');
  await pg.waitForTimeout(320);
  OUT.trasEspacio2 = await pg.evaluate(`(() => ({ corre: !!(_vistaA.datos && _vistaA.datos.timer) }))()`);
  OUT.ocultos = await pg.evaluate('__L15.esperarOcultos()');
  await pg.keyboard.press('Escape');
  await pg.waitForTimeout(700);
  /* ── el denominador de 2.3: volviendo al cuadro 5 lo medido REAPARECE, o sea que no se borro:
       se guardo por cuadro, que es la funcion de P11 ── */
  await pg.evaluate(`(() => { _vCon(_vistaA, function () { cineIr(5); }); return true; })()`);
  await pg.waitForTimeout(400);
  OUT.vueltaAlCuadro5 = await pg.evaluate('__L15.estado()');
  /* ── 2.4 · la franja en pantalla completa ── */
  const pfs = await pg.evaluate(`(() => { const b = document.getElementById('cine-fs'); if (!b) return null;
    const r = b.getBoundingClientRect(); return { x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2) }; })()`);
  if (pfs) await pg.mouse.click(pfs.x, pfs.y);
  await pg.waitForTimeout(900);
  OUT.franja = await pg.evaluate(`(() => {
    const rc = n => { if (!n) return null; const r = n.getBoundingClientRect();
      return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; };
    const cv = document.getElementById('cine-cv'), ctl = document.getElementById('cine-ctrl');
    const num = document.getElementById('cine-num');
    const g = num ? getComputedStyle(num) : null;
    const gc = ctl ? getComputedStyle(ctl) : null;
    const rCv = rc(cv), rCt = rc(ctl);
    const ct = (c,f) => { try { return Math.round(_medContraste(_medLumDe(c).L, _medLumDe(f).L)*100)/100; } catch(e){ return null; } };
    const comp = (a,b,al) => 'rgb(' + Math.round(a[0]*al+b[0]*(1-al)) + ',' + Math.round(a[1]*al+b[1]*(1-al)) + ',' + Math.round(a[2]*al+b[2]*(1-al)) + ')';
    return { fsActiva: cineFsActiva(), rCv: rCv, rCtrl: rCt,
             posCtrl: gc ? gc.position : null, fondoCtrl: gc ? gc.backgroundColor : null,
             numColor: g ? g.color : null, numTxt: num ? num.textContent : null,
             tapa: (rCv && rCt) ? Math.max(0, (rCv.y + rCv.h) - rCt.y) : null,
             seSuperpone: (rCv && rCt) ? !(rCt.y >= rCv.y + rCv.h || rCt.y + rCt.h <= rCv.y) : null,
             contrasteNegro: g ? ct(g.color, comp([8,10,14],[0,0,0],0.92)) : null,
             contrasteBlanco: g ? ct(g.color, comp([8,10,14],[255,255,255],0.92)) : null,
             vp: { w: window.innerWidth, h: window.innerHeight },
             imgh: getComputedStyle(document.getElementById('cine-ov')).getPropertyValue('--cine-imgh') };
  })()`);
  await pg.evaluate('document.exitFullscreen && document.exitFullscreen()');
  await pg.waitForTimeout(600);
  /* ── 2.5 · sin API ── */
  OUT.sinApi = await pg.evaluate('__L15.sinApi()');
} catch (e) { OUT.fatal = String(e && e.message || e).slice(0, 500); }
await ctx.close(); await nav.close(); srv.close();
console.log(JSON.stringify(OUT, null, 1));
process.exit(0);
