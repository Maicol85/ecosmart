/* Cuerpo de _probe_l19_t0.mjs — LOTE 19 TAREA 0: reproducir los cinco defectos ANTES de tocar.
   Archivo aparte: los acentos graves son codigo y no sobreviven a un template literal. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);
  const jpg = new Uint8Array([255,216,255,217]);
  const R2D  = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:240, tipo:1 };
  const RDOP = { ux:4, uy:7, dx:0.004, dy:-0.5, ry0:420, rvy:0, x0:0, y0:250, x1:600, y1:500, tipo:2 };
  const mk = (n,c) => ({ nombre:n, cuadros:(c||1), d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:[R2D,RDOP] } });

  const trazarEn = async (pfx, pts) => {
    const cv = document.getElementById(pfx + 'cine-med'); if (!cv) { o.err.push('sin canvas ' + pfx); return false; }
    const ac = (x,y) => { const r = cv.getBoundingClientRect();
      return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
    cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x, pts[0].y))));
    for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x, pts[i].y))));
    document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
    const z = pts[pts.length-1];
    cv.dispatchEvent(new MouseEvent('click', Object.assign({bubbles:true}, ac(z.x, z.y))));
    await esp(150); return true;
  };
  /* Triangulo simetrico: el caso facil. */
  const tri = (cx,yb,W,H) => { const p=[],paso=12,x0=cx-W/2,x1=cx+W/2,ya=yb-H;
    const n1=Math.ceil(Math.hypot(W/2,H)/paso);
    for (let i=0;i<=n1;i++) p.push({x:x0+(cx-x0)*i/n1,y:yb+(ya-yb)*i/n1});
    for (let i=1;i<=n1;i++) p.push({x:cx+(x1-cx)*i/n1,y:ya+(yb-ya)*i/n1});
    return p.map(q=>({x:Math.round(q.x),y:Math.round(q.y)})); };
  /* ASIMETRICO: el lado izquierdo recto y el derecho panzon. Es donde el eje NO es el bisector
     de la cuerda de cada disco, que es justo lo que el dibujo de hoy supone. */
  const asim = (cx,yb,H) => {
    const p = [], n = 22, ya = yb - H;
    for (let i=0;i<=n;i++) { const t=i/n; p.push({ x: Math.round(cx-20), y: Math.round(yb+(ya-yb)*t) }); }
    for (let i=1;i<=n;i++) { const t=i/n;
      p.push({ x: Math.round(cx-20 + 130*Math.sin(Math.PI*(1-t))), y: Math.round(ya+(yb-ya)*t) }); }
    return p;
  };
  /* CONCAVO: una escotadura en el lado derecho. */
  const conc = (cx,yb,H) => {
    const p = [], n = 20, ya = yb - H;
    for (let i=0;i<=n;i++) { const t=i/n; p.push({ x: Math.round(cx-70), y: Math.round(yb+(ya-yb)*t) }); }
    const der = [[70,0],[70,-0.25],[8,-0.42],[70,-0.58],[70,-0.80],[0,-1]];
    der.forEach(([dx,ft]) => p.push({ x: Math.round(cx+dx), y: Math.round(yb + H*ft) }));
    return p;
  };
  const tinta = pfx => { try { const cv=document.getElementById(pfx+'cine-med'); if(!cv||!cv.width) return -1;
    const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let n=0;
    for (let i=3;i<d.length;i+=4) if (d[i]>8) n++; return n; } catch(e){ return 'ERR'; } };
  const vis = n => { try { if (!n) return false; if (n.offsetParent === null) return false;
    const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; } catch(e){ return false; } };
  const circ = () => document.querySelector('[data-med-circ="aiv.bi"]');
  const circCol = () => { const b = circ(); if (!b) return null;
    const s = b.querySelector('span'); return s ? getComputedStyle(s).backgroundColor : null; };

  o.temaReal = document.documentElement.classList.contains('light-mode') ? 'dia' : 'noche';
  try { const sv=(id,v)=>{const e=$(id); if(e){e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));}};
    sv('peso','70'); sv('talla','170'); } catch(e){}
  o.bsa = (typeof getBSA === 'function') ? getBSA() : null;

  /* ══ TAREA 4 — EL CONTRATO NUMERICO, sobre insumos sembrados ══════════════════════════════
     Reproduce los DOS casos que llamaron la atencion y dice de donde sale cada numero. */
  o.t4 = (function () {
    try {
      const N = SIMP_N;
      const ramp = (a,b) => { const v=[]; for(let i=0;i<N;i++) v.push(a+(b-a)*i/(N-1)); return v; };
      /* VI: el A4C con diametros algo MENORES y eje mas CORTO que el A2C. */
      const d4 = ramp(4.55,1.25), d2 = ramp(4.62,1.30), L4 = 7.30, L2 = 7.55;
      const m4 = _simpVolumenML(d4,d4,L4), m2 = _simpVolumenML(d2,d2,L2);
      const bMax = _simpVolumenML(d4,d2,Math.max(L4,L2)), bMin = _simpVolumenML(d4,d2,Math.min(L4,L2));
      /* AI: el A4C con diametros MAYORES y eje mas CORTO -- asi su monoplanar sale MENOR y el
         termino cruzado sale MAYOR, que es exactamente lo que el medico vio. */
      const a4 = ramp(4.10,1.05), a2 = ramp(3.95,1.00), La4 = 5.05, La2 = 5.35;
      const am4 = _simpVolumenML(a4,a4,La4), am2 = _simpVolumenML(a2,a2,La2);
      const abMax = _simpVolumenML(a4,a2,Math.max(La4,La2)), abMin = _simpVolumenML(a4,a2,Math.min(La4,La2));
      return { discos:N,
        vi: { monoA4C:+m4.toFixed(1), monoA2C:+m2.toFixed(1), biConMax:+bMax.toFixed(1), biConMin:+bMin.toFixed(1),
              L_A4C:L4, L_A2C:L2, cualUsaElCodigo:'max' },
        ai: { monoA4C:+am4.toFixed(1), monoA2C:+am2.toFixed(1), biConMax:+abMax.toFixed(1), biConMin:+abMin.toFixed(1),
              L_A4C:La4, L_A2C:La2, cualUsaElCodigo:'max' } };
    } catch (e) { return 'ERR ' + e.message; }
  })();

  /* ══ TAREA 2 — LAS RAYAS CONTRA EL CONTORNO, en geometria pura ════════════════════════════
     Se usan las funciones de la app: `_simpEje` y `_simpDiametros`. Lo que se mide es si los dos
     extremos de cada raya, COMO LOS DIBUJA HOY el pintor (centrados en el eje), caen dentro del
     poligono cerrado por la recta del anillo. */
  o.t2 = (function () {
    try {
      const dentro = (pts, q) => {
        let c = false;
        for (let i=0, j=pts.length-1; i<pts.length; j=i++) {
          const xi=pts[i].x, yi=pts[i].y, xj=pts[j].x, yj=pts[j].y;
          if (((yi>q.y)!==(yj>q.y)) && (q.x < (xj-xi)*(q.y-yi)/(yj-yi)+xi)) c = !c;
        }
        return c;
      };
      const borde = (pts, q, tol) => {
        for (let i=0, j=pts.length-1; i<pts.length; j=i++) {
          const a=pts[j], b=pts[i], dx=b.x-a.x, dy=b.y-a.y, L2=dx*dx+dy*dy;
          if (!L2) continue;
          let t = ((q.x-a.x)*dx + (q.y-a.y)*dy)/L2; t = Math.max(0, Math.min(1, t));
          const px=a.x+t*dx, py=a.y+t*dy;
          if (Math.hypot(q.x-px, q.y-py) <= tol) return true;
        }
        return false;
      };
      /* `modo` es 'viejo' -la cuerda CENTRADA en el eje, como el pintor dibujaba hasta el lote
         17- o 'nuevo' -de un cruce al otro, `lo` a `hi`-. El control positivo y el arreglo se
         miden con la MISMA funcion y el mismo poligono. */
      const medir = (pts, rot, modo) => {
        const eje = _simpEje(pts); if (!eje) return { rot:rot, err:'sin eje' };
        const T = (typeof _simpDiamTramos === 'function') ? _simpDiamTramos(pts, eje, SIMP_N) : null;
        if (!T) return { rot:rot, err:'sin _simpDiamTramos' };
        const cerr = pts.concat([pts[0]]);
        let fuera = 0, peor = 0, det = [];
        for (let i=0;i<SIMP_N;i++) {
          const t = T[i], d = t.d; if (!d) continue;
          const uu = t.u;
          const cx = eje.M.x + eje.ux*uu, cy = eje.M.y + eje.uy*uu;
          const px = -eje.uy, py = eje.ux;
          const vA = (modo === 'nuevo') ? t.lo : -d/2, vB = (modo === 'nuevo') ? t.hi : d/2;
          const A = { x: cx + px*vA, y: cy + py*vA }, B = { x: cx + px*vB, y: cy + py*vB };
          [A,B].forEach(q => {
            const ok = dentro(cerr, q) || borde(cerr, q, 1.2);
            if (!ok) { fuera++;
              /* cuanto sobresale: distancia al borde mas cercano */
              let dmin = Infinity;
              for (let k=0, j=cerr.length-1; k<cerr.length; j=k++) {
                const a=cerr[j], b=cerr[k], ddx=b.x-a.x, ddy=b.y-a.y, L2=ddx*ddx+ddy*ddy;
                if (!L2) continue;
                let t=((q.x-a.x)*ddx+(q.y-a.y)*ddy)/L2; t=Math.max(0,Math.min(1,t));
                dmin = Math.min(dmin, Math.hypot(q.x-(a.x+t*ddx), q.y-(a.y+t*ddy)));
              }
              peor = Math.max(peor, dmin);
              if (det.length < 3) det.push({ disco:i, x:Math.round(q.x), y:Math.round(q.y), px:+dmin.toFixed(1) });
            }
          });
        }
        return { rot:rot, extremos:SIMP_N*2, fuera:fuera, peorPx:+peor.toFixed(1), muestra:det };
      };
      const P = { sim: tri(300,235,210,150), asi: asim(300,235,150), con: conc(300,235,150) };
      /* La longitud de cada raya NO cambia: es lo que el volumen usa. */
      const mismaD = (function(){
        let max = 0;
        [P.sim,P.asi,P.con].forEach(pts => { const e=_simpEje(pts);
          const a=_simpDiametros(pts,e,SIMP_N), b=_simpDiamTramos(pts,e,SIMP_N).map(t=>t.d);
          for (let i=0;i<SIMP_N;i++) max = Math.max(max, Math.abs(a[i]-b[i])); });
        return +max.toFixed(12); })();
      return { mayorDiffDeLargo: mismaD,
               viejo: { simetrico: medir(P.sim,'simetrico','viejo'),
                        asimetrico: medir(P.asi,'asimetrico','viejo'),
                        concavo:    medir(P.con,'concavo','viejo') },
               nuevo: { simetrico: medir(P.sim,'simetrico','nuevo'),
                        asimetrico: medir(P.asi,'asimetrico','nuevo'),
                        concavo:    medir(P.con,'concavo','nuevo') } };
    } catch (e) { return 'ERR ' + e.message; }
  })();

  /* ══ ABRIR EL VISOR CON DOS VISTAS ════════════════════════════════════════════════════════ */
  try { _cineAbrir([mk('A4C-fix',8), mk('A2C-fix',8)]); } catch(e){ o.err.push('abrir: '+e.message); return o; }
  await esp(520);
  try { if (!_vistaA.medOn) $('cine-medir').click(); } catch(e){}
  await esp(320);
  /* La vista B por la puerta REAL. El selector lista los cineloops del ESTUDIO -de IndexedDB-,
     asi que hace falta el uuid puesto y la lista sustituida: es el molde de _probe_medir4b. */
  try {
    const b64 = btoa(String.fromCharCode.apply(null, jpg));
    const UU = 'estudio-de-prueba-l19';
    const reg = { id:'c-l19-1', uuid:UU, nombre:'A2C-fix', cuadros:8, bytes:9000,
      tipo:'loop', poster:'data:image/jpeg;base64,' + b64 };
    if (typeof CeiboCine === 'object' && CeiboCine) {
      CeiboCine.listar = async () => [reg]; CeiboCine.indice = async () => [reg]; }
    window._cineLoopDeDisco = async () => mk('A2C-fix', 8);
    if (typeof CeiboImg === 'object' && CeiboImg) CeiboImg.leer = async () => [];
    try { cfgToggleGuardarImagenes(true); } catch (e) {}
    await esp(160);
    await imgRestaurar(UU);
    await esp(240);
    const pr = vistaBAbrir();
    await esp(700);
    o.picker = Array.prototype.slice.call(document.querySelectorAll('[data-vpick-i]'))
      .map(c => c.getAttribute('data-vpick-i') + ':' + (c.textContent||'').slice(0,28));
    const th = document.querySelector('[data-vpick-i]');
    if (th) { th.click(); await esp(900); } else o.err.push('picker vacio');
    try { await pr; } catch (e) {}
    await esp(500);
  } catch(e){ o.err.push('vistaB: '+e.message); }
  o.dosVistas = { b: !!_vistaB, colA: vis($('cine-col')), colB: vis($('b-cine-col')) };
  try { if (_vistaB && !_vistaB.medOn) { const m = $('b-cine-medir'); if (m) m.click(); } } catch(e){}
  await esp(320);

  /* ══ TAREA 1 — SIMPSON: A2C en una vista y A4C en la otra ═════════════════════════════════ */
  try { $('cine-med-simp').click(); } catch(e){ o.err.push('simp A: '+e.message); }
  await esp(300);
  try { const b = $('b-cine-med-simp'); if (b) b.click(); } catch(e){}
  await esp(300);
  o.t1simp0 = { herrA:_vistaA.medHerr, herrB:_vistaB?_vistaB.medHerr:null,
                ventA:_vistaA.simp?_vistaA.simp.nombres:null,
                ventB:(_vistaB&&_vistaB.simp)?_vistaB.simp.nombres:null };
  /* la A: la ventana que le toca, par completo (diastole y sistole) */
  for (const esc of [{W:210},{W:170}]) {
    await trazarEn('', tri(300,235,esc.W,150));
    try { const L = document.querySelector('#cine-panel [data-simp-listo]')
      || document.querySelector('[data-simp-listo]') || $('cine-simp-conf-u');
      if (L) L.click(); else o.err.push('sin Listo simpson A'); } catch(e){}
    await esp(260);
  }
  o.t1simpA = { pares: _vistaA.simp ? _vistaA.simp.pares.map(p=>p?Object.keys(p).filter(k=>p[k]).join('+'):null) : null };
  /* la B: la OTRA ventana */
  try { const sb = document.querySelector('#b-cine-panel [data-simpuni-vista="a2c"]')
      || document.querySelector('[data-simpuni-vista="a2c"]'); if (sb) sb.click(); } catch(e){}
  await esp(300);
  for (const esc of [{W:200},{W:160}]) {
    await trazarEn('b-', tri(300,235,esc.W,150));
    try { const L = document.querySelector('#b-cine-panel [data-simp-listo]')
        || $('cine-simp-conf-u'); if (L) L.click(); else o.err.push('sin Listo simpson B'); } catch(e){}
    await esp(260);
  }
  const donde = id => { const n = $(id); if (!n) return 'NO EXISTE';
    const col = n.closest ? n.closest('.cine-col-der') : null;
    return { ranura: n.parentElement ? n.parentElement.id : null,
             enColumna: col ? col.id : null, visible: vis(n),
             display: n.style.display, texto: (n.textContent||'').slice(0,60) }; };
  const espejos = () => Array.prototype.slice.call(document.querySelectorAll('[data-med-res-esp]'))
    .map(e => e.id + '@' + (e.parentElement?e.parentElement.id:'?') + (vis(e)?' VISIBLE':' oculto'));
  const resPorColumna = () => ({
    A: document.querySelectorAll('#cine-panel .cine-col-der [id$="cine-simp-uni"], #cine-panel .cine-col-der [id$="cine-biplano"], #cine-panel .cine-col-der [id$="cine-aiv-uni"]').length,
    B: document.querySelectorAll('#b-cine-panel .cine-col-der [id$="cine-simp-uni"], #b-cine-panel .cine-col-der [id$="cine-biplano"], #b-cine-panel .cine-col-der [id$="cine-aiv-uni"]').length });
  o.t1simp = { uni: donde('cine-simp-uni'), bip: donde('cine-biplano'), porColumna: resPorColumna(),
               espejos: espejos(), vistosEnB: document.querySelectorAll('#b-cine-panel [data-med-res-esp]').length,
               filas: (typeof _simpFilasVivas==='function') ? _simpFilasVivas().length : null,
               textoPanelB: (($('b-cine-med-barra')||{}).textContent||'').slice(0,220) };
  /* la columna de la A, escondida: ¿se ve el resultado en algun lado? */
  try { cinePanelToggle(); } catch(e){ o.err.push('sinpanel: '+e.message); }
  await esp(260);
  o.t1sinPanel = { uni: donde('cine-simp-uni'), bip: donde('cine-biplano'), espejos: espejos() };
  o.t1sinPanelVisible = (function(){ let n=0;
    document.querySelectorAll('[data-med-res-esp]').forEach(e=>{ if (vis(e)) n++; }); return n; })();
  try { cinePanelToggle(); } catch(e){}
  await esp(240);

  /* ══ TAREA 1 y 3 — VOLUMEN AI: las dos ventanas, el circulo y el campo ════════════════════ */
  try { $('cine-med-aiv').click(); } catch(e){ o.err.push('aiv A: '+e.message); }
  await esp(300);
  try { const b = $('b-cine-med-aiv'); if (b) b.click(); } catch(e){}
  await esp(300);
  const listoEn = pfx => document.querySelector('#' + (pfx?'b-cine-panel':'cine-panel') + ' [data-aiv-listo]')
    || document.querySelector('[data-aiv-listo]');
  const ventEn = (pfx,k) => document.querySelector('#' + (pfx?'b-cine-panel':'cine-panel') + ' [data-aiv-vent="'+k+'"]')
    || document.querySelector('[data-aiv-vent="'+k+'"]');
  await trazarEn('', tri(300,235,205,150));
  try { listoEn('').click(); } catch(e){ o.err.push('aiv listo A: '+e.message); }
  await esp(280);
  try { const v2 = ventEn('b-','a2c'); if (v2) v2.click(); } catch(e){}
  await esp(280);
  await trazarEn('b-', tri(300,235,190,150));
  try { listoEn('b-').click(); } catch(e){ o.err.push('aiv listo B: '+e.message); }
  await esp(300);
  o.t1aiv = { uni: donde('cine-aiv-uni'), porColumna: resPorColumna(), espejos: espejos(),
              vistosEnB: document.querySelectorAll('#b-cine-panel [data-med-res-esp]').length,
              bi: (typeof _aivVolBi==='function' && _aivVolBi()) ? +_aivVolBi().ml.toFixed(1) : null,
              filas: (typeof _aivFilas==='function') ? _aivFilas().map(f=>f.rot+'='+f.ml.toFixed(1)) : null,
              textoPanelB: (($('b-cine-med-barra')||{}).textContent||'').slice(0,200) };

  /* el circulo DEL ESPEJO de la vista B: tiene que existir y funcionar sin ids */
  o.t1espejoB = (function(){
    const e = document.querySelector('#b-cine-panel [data-med-res-esp]');
    if (!e) return 'SIN ESPEJO EN B';
    return { id:e.id, visible:vis(e), conIds:e.querySelectorAll('[id]').length,
             texto:(e.textContent||'').slice(0,70),
             circulos:e.querySelectorAll('[data-med-circ]').length,
             botones:e.querySelectorAll('[data-simpu],[data-bipinteg]').length };
  })();

  /* ══ TAREA 3 — EL CIRCULO: app vacia -> rojo -> tocar -> ¿se refresca? ════════════════════ */
  o.t3 = {};
  o.t3.appAntes = ($('ai_vol')||{}).value || '';
  o.t3.hayCirculo = !!circ();
  o.t3.colorAntes = circCol();
  o.t3.estadoAntes = (typeof _medCircEstado==='function') ? _medCircEstado('aiv.bi', (_aivVolBi()||{}).ml) : null;
  const toasts = [];
  try { const _t = window.toast; window.toast = function (m) { toasts.push(String(m)); try { return _t.apply(this, arguments); } catch(e){} }; } catch(e){}
  o.t3.circuloEnEspejoB = document.querySelectorAll('#b-cine-panel [data-med-circ="aiv.bi"]').length;
  try { circ().click(); } catch(e){ o.err.push('clic circ: '+e.message); }
  await esp(420);
  o.t3.tras1erToque = { app: ($('ai_vol')||{}).value || '', color: circCol(),
                        toast: toasts.slice(), ariaPressed: circ() ? circ().getAttribute('aria-pressed') : null,
                        estadoRecalculado: (typeof _medCircEstado==='function') ? _medCircEstado('aiv.bi', (_aivVolBi()||{}).ml) : null };
  /* el SEGUNDO toque: el circulo sigue viendose rojo, asi que el medico vuelve a tocar */
  try { circ().click(); } catch(e){ o.err.push('clic circ 2: '+e.message); }
  await esp(420);
  o.t3.tras2doToque = { app: ($('ai_vol')||{}).value || '', color: circCol(), toast: toasts.slice() };
  /* repintar a mano: ¿con eso el color se cura? */
  try { _aivUniPintar(); } catch(e){}
  await esp(200);
  o.t3.trasRepintarAMano = { app: ($('ai_vol')||{}).value || '', color: circCol() };

  /* ══ TAREA 5 — LA FILA «Severidad IAo (orientativo)» ══════════════════════════════════════ */
  try { medHerramienta('vel'); } catch(e){ o.err.push('herr vel: '+e.message); }
  await esp(260);
  try { const b = $('cine-est-ao'); if (b) b.click(); else o.err.push('sin cine-est-ao'); } catch(e){}
  await esp(300);
  o.t5est = { herr:_medHerr, grupo:(typeof _medGrupo!=='undefined')?_medGrupo:null,
              est:(typeof _medEstDop!=='undefined')?_medEstDop:null };
  o.t5 = (function () {
    try {
      const E = _dopEstado(); E.ao.pht = 320; E.ao.vmax = 4.1;
      _dopRender();
      const caj = $('cine-dop-slot');
      const trs = caj ? Array.prototype.slice.call(caj.querySelectorAll('tbody tr')) : [];
      const out = [];
      trs.forEach(tr => {
        const tds = tr.querySelectorAll('td'); if (tds.length < 2) return;
        const nom = (tds[0].textContent||'').trim();
        const val = (tds[1].textContent||'').trim();
        if (val.indexOf('orientativo') < 0 && nom.indexOf('Severidad') < 0) { out.length; return; }
        const sp = tds[1].querySelector('span');
        out.push({ nombre:nom, valor:val,
                   ws: getComputedStyle(tds[1]).whiteSpace,
                   celdaW: Math.round(tds[1].getBoundingClientRect().width),
                   celdaScrollW: tds[1].scrollWidth,
                   spanW: sp ? Math.round(sp.getBoundingClientRect().width) : null,
                   recorta: sp ? (Math.round(sp.getBoundingClientRect().width) > Math.round(tds[1].getBoundingClientRect().width) + 1) : null,
                   fuente: sp ? getComputedStyle(sp).fontSize : null });
      });
      return { filas: out, nFilas: trs.length,
               todas: trs.map(tr => { const t=tr.querySelectorAll('td');
                 return t.length>1 ? ((t[0].textContent||'').trim()+' = '+(t[1].textContent||'').trim()) : '?'; }),
               anchoTabla: caj ? Math.round(caj.getBoundingClientRect().width) : null };
    } catch (e) { return 'ERR ' + e.message; }
  })();
  return o;
})()
