/* Cuerpo de _probe_l17_dos.mjs — LOTE 17 en dos motores, cuatro anchos y los dos temas REALES.
   Archivo aparte: los acentos graves son codigo y no cierran ningun template. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);
  const caja = el => { if (!el) return null; const r = el.getBoundingClientRect();
    return { x:Math.round(r.x), y:Math.round(r.y), w:Math.round(r.width), h:Math.round(r.height) }; };

  /* El tema que de verdad quedo puesto, DEVUELTO: es lo que impide informar «dos temas» habiendo
     medido dos veces el mismo. El tema de esta app NO es prefers-color-scheme. */
  o.temaReal = document.documentElement.classList.contains('light-mode') ? 'dia' : 'noche';
  o.ancho = window.innerWidth;

  const jpg = new Uint8Array([255,216,255,217]);
  const R2D  = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:240, tipo:1 };
  const RDOP = { ux:4, uy:7, dx:0.004, dy:-0.5, ry0:420, rvy:0, x0:0, y0:250, x1:600, y1:500, tipo:2 };
  const mk = n => ({ nombre:n, cuadros:8, d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:[R2D,RDOP] } });

  try { const sv = (id,v) => { const e = $(id); if (e) { e.value = v;
    e.dispatchEvent(new Event('input',{bubbles:true})); } }; sv('peso','70'); sv('talla','170'); } catch (e) {}
  try { cfgToggleGuardarImagenes(true); } catch (e) {}
  o.censoCerrado = document.querySelectorAll('input[id], select[id], textarea[id]').length;

  try { _cineAbrir([mk('A4C-fix'), mk('A2C-fix')]); } catch (e) { o.err.push('abrir: '+e.message); return o; }
  await esp(520);
  try { if (!_vistaA.medOn) $('cine-medir').click(); } catch (e) {}
  await esp(380);

  const trazar = async (pfx, pts) => {
    const cv = document.getElementById(pfx+'cine-med'); if (!cv) return false;
    const ac = (x,y) => { const r = cv.getBoundingClientRect();
      return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
    cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
    for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
    document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
    await esp(160); return true;
  };
  const tri = (W,H) => { const p=[],cx=300,yb=235,x0=cx-W/2,x1=cx+W/2,ya=yb-H;
    const n1=Math.ceil(Math.hypot(W/2,H)/12);
    for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
    for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
    return p; };
  const padre = id => { const n=$(id); return n&&n.parentElement ? (n.parentElement.id||'') : null; };
  /* Contraste WCAG, el mismo calculo de siempre */
  const rgb = s2 => { const m=/rgba?\(([^)]+)\)/.exec(String(s2)); if(!m) return null;
    const n=m[1].split(',').map(x=>parseFloat(x));
    return {r:n[0],g:n[1],b:n[2],a:(n.length>3?n[3]:1)}; };
  const lum = c => { const f=v=>{v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
    return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b); };
  const mezcla = (fg,bg)=>({r:fg.r*fg.a+bg.r*(1-fg.a),g:fg.g*fg.a+bg.g*(1-fg.a),b:fg.b*fg.a+bg.b*(1-fg.a),a:1});
  const fondoDe = el => { let n=el; while(n&&n.nodeType===1){ const c=rgb(getComputedStyle(n).backgroundColor);
    if(c&&c.a>0.05) return c; n=n.parentElement; } return {r:255,g:255,b:255,a:1}; };
  const contraste = el => { try { const f0=rgb(getComputedStyle(el).color); if(!f0) return null;
    const bg=fondoDe(el); const fg=f0.a<1?mezcla(f0,bg):f0; const L1=lum(fg),L2=lum(bg);
    return Math.round(((Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05))*100)/100; } catch(e){ return null; } };

  /* ══ (A) SIMPSON: el panel a la derecha, el selector arriba ══════════════════════════════ */
  try { if (typeof __t==='object'&&__t&&__t.herr) __t.herr('cine-med-simp'); else medHerramienta('simpson'); } catch (e) {}
  await esp(340);
  const sels = () => Array.from(document.querySelectorAll('[data-simpuni-vista]'));
  const bar = () => $('cine-med-barra');
  const h0 = bar() ? bar().innerHTML : '';
  o.a = {
    uniPadre: padre('cine-simp-uni'), bipPadre: padre('cine-biplano'), calcPadre: padre('cine-calc'),
    nSel: sels().length,
    selEnBarra: sels().every(b => { const c=b.closest('[id]'); return c && c.id === 'cine-med-barra'; }),
    selEnPanelAbajo: $('cine-simp-uni') ? $('cine-simp-uni').querySelectorAll('[data-simpuni-vista]').length : -1,
    selPrimero: (function(){ const i=h0.indexOf('data-simpuni-vista'), j=h0.indexOf('data-simp-paso'),
      k=h0.indexOf('data-simp-listo'); return (i>-1&&j>-1&&k>-1&&i<j&&j<k); })(),
    altosSel: sels().map(b=>Math.round(b.getBoundingClientRect().height)),
    peorContrasteSel: (function(){ const v=sels().map(contraste).filter(x=>x!=null);
      return v.length?Math.min.apply(null,v):null; })()
  };
  await trazar('', tri(200,200)); { const b=document.querySelector('[data-simp-listo]'); if(b) b.click(); } await esp(200);
  await trazar('', tri(120,200)); { const b=document.querySelector('[data-simp-listo]'); if(b) b.click(); } await esp(240);
  try { cineLoop(1); } catch(e){} await esp(500);
  const tinta = () => { try { const cv=$('cine-med'); if(!cv||!cv.width) return -1;
    const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let n=0;
    for(let i=3;i<d.length;i+=4) if(d[i]>8) n++; return n; } catch(e){ return 'ERR'; } };
  o.a.tintaOtraImagen = tinta();
  try { document.querySelector('[data-simpuni-vista="a2c"]').click(); } catch(e){}
  await esp(260);
  await trazar('', tri(180,200)); { const b=document.querySelector('[data-simp-listo]'); if(b) b.click(); } await esp(200);
  await trazar('', tri(126,200)); { const b=document.querySelector('[data-simp-listo]'); if(b) b.click(); } await esp(260);
  const uni = $('cine-simp-uni');
  o.a.filas = (function(){ try { return _simpFilasVivas().map(f=>f.rot+'='+f.m.fevi.toFixed(1)); } catch(e){ return 'ERR'; } })();
  o.a.uniCaja = caja(uni); o.a.colCaja = caja($('cine-der-slot'));
  o.a.circulosSimpson = uni ? uni.querySelectorAll('[data-med-circ]').length : -1;
  o.a.diceMonoplanar = uni ? ((uni.textContent||'').indexOf('No se integra al informe') > -1) : null;

  /* ══ (B) VOLUMEN DE LA AI ════════════════════════════════════════════════════════════════ */
  try { $('cine-med-aiv').click(); } catch(e){ o.err.push('clic aiv: '+e.message); }
  await esp(340);
  const bAiv=$('cine-med-aiv'), bArea=$('cine-med-area'), bSimp=$('cine-med-simp');
  o.b = {
    ordenBotones: [bArea,bAiv,bSimp].map(b=>b?Math.round(b.getBoundingClientRect().left):null),
    ordenOK: !!(bArea&&bAiv&&bSimp) &&
      bArea.getBoundingClientRect().left < bAiv.getBoundingClientRect().left &&
      bAiv.getBoundingClientRect().left < bSimp.getBoundingClientRect().left,
    altosVent: Array.from(document.querySelectorAll('[data-aiv-vent]')).map(b=>Math.round(b.getBoundingClientRect().height)),
    peorContrasteVent: (function(){ const v=Array.from(document.querySelectorAll('[data-aiv-vent]')).map(contraste).filter(x=>x!=null);
      return v.length?Math.min.apply(null,v):null; })()
  };
  await trazar('', tri(210,150)); { const b=document.querySelector('[data-aiv-listo]'); if(b) b.click(); } await esp(280);
  o.b.unaVentana = (function(){ try { return _aivFilas().map(f=>f.rot+(f.parcial?'/parcial':'')); } catch(e){ return 'ERR'; } })();
  o.b.circulosUna = $('cine-aiv-uni') ? $('cine-aiv-uni').querySelectorAll('[data-med-circ]').length : -1;
  try { cineLoop(1); } catch(e){} await esp(500);
  o.b.tintaOtraImagen = tinta();
  try { document.querySelector('[data-aiv-vent="a2c"]').click(); } catch(e){}
  await esp(250);
  await trazar('', tri(176,150)); { const b=document.querySelector('[data-aiv-listo]'); if(b) b.click(); } await esp(300);
  const au = $('cine-aiv-uni');
  o.b.filas = (function(){ try { return _aivFilas().map(f=>f.rot+'='+f.ml.toFixed(1)); } catch(e){ return 'ERR'; } })();
  o.b.biMl = (function(){ try { const B=_aivVolBi(); return B?+B.ml.toFixed(3):null; } catch(e){ return 'ERR'; } })();
  o.b.aivPadre = padre('cine-aiv-uni');
  o.b.aivCaja = caja(au);
  o.b.circulos = au ? Array.from(au.querySelectorAll('[data-med-circ]')).map(b=>b.getAttribute('data-med-circ')) : -1;
  o.b.globo = au ? Array.from(au.querySelectorAll('[data-med-info]')).map(b=>b.getAttribute('data-med-info')) : -1;
  o.b.nombraGuia = au ? ((au.textContent||'').indexOf('Lang')>-1 || (au.textContent||'').indexOf('ASE')>-1) : null;
  o.b.diceFolio = au ? ((au.textContent||'').indexOf('folio')>-1) : null;

  /* ══ (C) LO GENERAL: nada recortado, nada por debajo de 44 px tactiles, nada fuera ═══════ */
  o.c = (function () {
    const scope = ['cine-med-barra','cine-simp-uni','cine-aiv-uni','cine-biplano']
      .map(id=>$(id)).filter(Boolean);
    let recort=0, chicos=[], fuera=0;
    scope.forEach(n => {
      n.querySelectorAll('*').forEach(e => {
        const cs=getComputedStyle(e);
        if (cs.display==='none'||cs.visibility==='hidden') return;
        if (e.scrollWidth > e.clientWidth + 1 && cs.overflowX !== 'auto' && cs.overflowX !== 'scroll') recort++;
      });
      Array.from(n.querySelectorAll('button')).forEach(b => {
        const r=b.getBoundingClientRect();
        if (r.height===0) return;
        /* El globo se ve de 18 px y se toca en 44 por su ::after: no se cuenta por su caja */
        if (b.hasAttribute('data-med-info')) return;
        if (r.height < 44) chicos.push(((b.textContent||'').trim().slice(0,14))+'='+Math.round(r.height));
        if (r.right > window.innerWidth + 1 || r.left < -1) fuera++;
      });
    });
    return { recortados: recort, botonesChicos: chicos, botonesFuera: fuera,
             desplHorizDoc: Math.max(0, document.documentElement.scrollWidth - window.innerWidth) };
  })();

  /* ══ (D) EL CENSO CON EL VISOR ABIERTO Y «Nuevo estudio» ═════════════════════════════════ */
  o.d = { censoAbierto: document.querySelectorAll('input[id], select[id], textarea[id]').length };
  try { cineCerrar(); } catch(e){} await esp(320);
  try { limpiarCampos(true); } catch(e){} await esp(440);
  o.d.censoFinal = document.querySelectorAll('input[id], select[id], textarea[id]').length;
  o.d.uniVacio = !!($('cine-simp-uni') && $('cine-simp-uni').style.display==='none'
    && ($('cine-simp-uni').textContent||'').trim()==='');
  o.d.aivVacio = !!($('cine-aiv-uni') && $('cine-aiv-uni').style.display==='none'
    && ($('cine-aiv-uni').textContent||'').trim()==='');
  o.d.nExcel = (typeof LAB_XLS_MAP==='object'&&LAB_XLS_MAP) ? Object.keys(LAB_XLS_MAP).length : null;
  return o;
})()
