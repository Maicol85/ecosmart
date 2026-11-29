/* Cuerpo de _probe_l17_t4.mjs — LOTE 17 TAREA 4: el volumen de la AI.
   Archivo aparte: los acentos graves son codigo. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);
  const jpg = new Uint8Array([255,216,255,217]);
  const R2D  = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:240, tipo:1 };
  const RDOP = { ux:4, uy:7, dx:0.004, dy:-0.5, ry0:420, rvy:0, x0:0, y0:250, x1:600, y1:500, tipo:2 };
  const mk = (n,c) => ({ nombre:n, cuadros:(c||1), d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:[R2D,RDOP] } });
  const trazarEn = async (pfx, pts) => {
    const cv = document.getElementById(pfx + 'cine-med'); if (!cv) { o.err.push('sin canvas'); return false; }
    const ac = (x,y) => { const r = cv.getBoundingClientRect();
      return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
    cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x, pts[0].y))));
    for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x, pts[i].y))));
    document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
    const z = pts[pts.length-1];
    cv.dispatchEvent(new MouseEvent('click', Object.assign({bubbles:true}, ac(z.x, z.y))));
    await esp(150); return true;
  };
  const tri = (cx,yb,W,H) => { const p=[],paso=12,x0=cx-W/2,x1=cx+W/2,ya=yb-H;
    const n1=Math.ceil(Math.hypot(W/2,H)/paso);
    for (let i=0;i<=n1;i++) p.push({x:x0+(cx-x0)*i/n1,y:yb+(ya-yb)*i/n1});
    for (let i=1;i<=n1;i++) p.push({x:cx+(x1-cx)*i/n1,y:ya+(yb-ya)*i/n1});
    return p.map(q=>({x:Math.round(q.x),y:Math.round(q.y)})); };
  const CX=300, YB=235, H=150;
  const tinta = pfx => { try { const cv=document.getElementById(pfx+'cine-med'); if(!cv||!cv.width) return -1;
    const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let n=0;
    for (let i=3;i<d.length;i+=4) if (d[i]>8) n++; return n; } catch(e){ return 'ERR'; } };
  const listoA = () => document.querySelector('[data-aiv-listo]');
  const ventA = k => document.querySelector('[data-aiv-vent="' + k + '"]');
  const tabla = () => { const c=$('cine-aiv-uni'); return c ? (c.textContent||'') : null; };

  o.temaReal = document.documentElement.classList.contains('light-mode') ? 'dia' : 'noche';
  try { const sv=(id,v)=>{const e=$(id); if(e){e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));}};
    sv('peso','70'); sv('talla','170'); } catch(e){}
  o.bsa = (typeof getBSA === 'function') ? getBSA() : null;
  try { cfgToggleGuardarImagenes(true); } catch(e){}
  o.censoAntes = document.querySelectorAll('input[id], select[id], textarea[id]').length;
  o.aiVolAntes = ($('ai_vol')||{}).value || '';

  /* == EL CONTRATO NUMERICO, sobre insumos sembrados y no sobre el gesto ==================== */
  o.num = (function () {
    try {
      const N = SIMP_N;
      const ramp = (a,b) => { const v=[]; for(let i=0;i<N;i++) v.push(a+(b-a)*i/(N-1)); return v; };
      const d4 = ramp(5.0,1.4), d2 = ramp(4.2,1.1);
      const mono4 = _simpVolumenML(d4,d4,6.0), mono2 = _simpVolumenML(d2,d2,5.6);
      const bi = _simpVolumenML(d4,d2,Math.max(6.0,5.6));
      return { mono4:+mono4.toFixed(6), mono2:+mono2.toFixed(6), bi:+bi.toFixed(6),
               ejeMasLargo: 6.0, discos: N,
               /* La clasificacion sale del dueño que la app YA tiene, sobre el INDEXADO */
               clasBandas: (typeof AI_VOL_BANDAS !== 'undefined') ? AI_VOL_BANDAS.map(b=>b.clave+':'+b.hasta) : null,
               clas34: (aiVolClasificar(34)||{}).clave, clas42: (aiVolClasificar(42)||{}).clave,
               clas49: (aiVolClasificar(49)||{}).clave };
    } catch (e) { return 'ERR ' + e.message; }
  })();

  try { _cineAbrir([mk('A4C-fix',8), mk('A2C-fix',8)]); } catch(e){ o.err.push('abrir: '+e.message); return o; }
  await esp(500);
  try { if (!_vistaA.medOn) $('cine-medir').click(); } catch(e){}
  await esp(360);

  /* == (A) EL BOTON, ENTRE «Area» y «Simpson» ============================================== */
  o.a = (function () {
    const ids = ['cine-med-dist','cine-med-area','cine-med-aiv','cine-med-simp'];
    const pos = ids.map(id => { const e = $(id); if (!e) return { id:id, falta:true };
      const r = e.getBoundingClientRect();
      return { id:id, rot:(e.textContent||'').trim(), x:Math.round(r.x), y:Math.round(r.y),
               w:Math.round(r.width), h:Math.round(r.height) }; });
    const orden = pos.filter(p=>!p.falta).sort((a,b)=> (a.y-b.y) || (a.x-b.x)).map(p=>p.rot);
    return { pos: pos, orden: orden,
             registro: (typeof _MED_HERRS !== 'undefined')
               ? _MED_HERRS.filter(t=>t.g==='2d').map(t=>t.h) : null };
  })();

  /* == (B) UNA VENTANA: monoplanar, parcial, SIN circulo =================================== */
  try { $('cine-med-aiv').click(); } catch(e){ o.err.push('clic herr: '+e.message); }
  await esp(340);
  o.b0 = { herr: _medHerr, almacen: !!_vistaA.aiv, vent: _vistaA.aiv ? _vistaA.aiv.vent : null,
           panelTieneSelector: !!ventA('a4c'), panelTieneListo: !!listoA() };
  await trazarEn('', tri(CX,YB,210,H));
  o.b1 = { pend: !!(_vistaA.aiv && _vistaA.aiv.pendiente), tinta: tinta('') };
  try { listoA().click(); } catch(e){ o.err.push('listo1: '+e.message); }
  await esp(260);
  o.b = {
    trazos: _vistaA.aiv ? Object.keys(_vistaA.aiv.trazos).filter(k=>_vistaA.aiv.trazos[k]) : null,
    filas: (typeof _aivFilas==='function') ? _aivFilas().map(f=>({rot:f.rot, ml:+f.ml.toFixed(3), mono:f.mono, parcial:!!f.parcial})) : null,
    bi: (typeof _aivVolBi==='function') ? _aivVolBi() : 'sin fn',
    tablaPadre: $('cine-aiv-uni') && $('cine-aiv-uni').parentElement ? $('cine-aiv-uni').parentElement.id : null,
    tablaVisible: !!($('cine-aiv-uni') && $('cine-aiv-uni').style.display !== 'none'),
    tieneParcial: (tabla()||'').indexOf('parcial') > -1,
    circulos: $('cine-aiv-uni') ? $('cine-aiv-uni').querySelectorAll('[data-med-circ]').length : -1,
    aiVol: ($('ai_vol')||{}).value || '',
    tinta: tinta('')
  };

  /* == (C) LA SEGUNDA VENTANA EN OTRO CINELOOP: biplano + circulo ========================== */
  try { cineLoop(1); } catch(e){} await esp(500);
  o.c0 = { tintaTrasCambio: tinta(''), avisoImagen: !!(_vistaA.aiv && _vistaA.aiv.avisoImagen) };
  try { ventA('a2c').click(); } catch(e){ o.err.push('vent a2c: '+e.message); }
  await esp(260);
  await trazarEn('', tri(CX,YB,176,H));
  try { listoA().click(); } catch(e){ o.err.push('listo2: '+e.message); }
  await esp(300);
  const uni = $('cine-aiv-uni');
  o.c = {
    trazos: _vistaA.aiv ? Object.keys(_vistaA.aiv.trazos).filter(k=>_vistaA.aiv.trazos[k]) : null,
    filas: (typeof _aivFilas==='function') ? _aivFilas().map(f=>({rot:f.rot, ml:+f.ml.toFixed(3), mono:f.mono, parcial:!!f.parcial})) : null,
    biMl: (typeof _aivVolBi==='function' && _aivVolBi()) ? +_aivVolBi().ml.toFixed(3) : null,
    biImgs: (typeof _aivVolBi==='function' && _aivVolBi()) ? _aivVolBi().imgs : null,
    tieneParcial: (tabla()||'').indexOf('parcial') > -1,
    circulos: uni ? Array.from(uni.querySelectorAll('[data-med-circ]')).map(b=>({
      campo: b.getAttribute('data-med-circ'), v: b.getAttribute('data-med-circ-v'),
      h: Math.round(b.getBoundingClientRect().height) })) : -1,
    /* la clasificacion, que sale de aiVolClasificar sobre el indexado */
    textoTabla: (tabla()||'').slice(0,400),
    globo: uni ? uni.querySelectorAll('[data-med-info]').length : -1,
    globoClave: uni ? Array.from(uni.querySelectorAll('[data-med-info]')).map(b=>b.getAttribute('data-med-info')) : null,
    globoAlto: uni ? Array.from(uni.querySelectorAll('[data-med-info]')).map(b=>Math.round(b.getBoundingClientRect().height)) : null,
    cuadrosGuardados: _vistaA.aiv ? Object.keys(_vistaA.aiv.trazos).filter(k=>_vistaA.aiv.trazos[k])
      .map(k=>({k:k, loop:_vistaA.aiv.trazos[k].loop, cuadro:_vistaA.aiv.trazos[k].cuadro, img:_vistaA.aiv.trazos[k].imagen})) : null
  };

  /* == (D) EL CIRCULO ESCRIBE EN ai_vol, Y SOLO EL BIPLANO ================================= */
  o.d = { antes: ($('ai_vol')||{}).value || '' };
  try { const b = uni.querySelector('[data-med-circ="aiv.bi"]'); if (b) b.click(); else o.err.push('sin circulo biplano'); } catch(e){ o.err.push('circ: '+e.message); }
  await esp(400);
  o.d.despues = ($('ai_vol')||{}).value || '';
  o.d.estadoTrasCargar = (typeof _medCircEstado==='function') ? _medCircEstado('aiv.bi', o.c.biMl) : null;
  /* y tocarlo otra vez lo BORRA del informe */
  try { const b2 = $('cine-aiv-uni').querySelector('[data-med-circ="aiv.bi"]'); if (b2) b2.click(); } catch(e){}
  await esp(380);
  o.d.trasBorrar = ($('ai_vol')||{}).value || '';

  /* == (E) REHACER UNA VENTANA NO TOCA LA OTRA ============================================= */
  try { document.querySelector('[data-aiv-rehacer]').click(); } catch(e){ o.err.push('rehacer: '+e.message); }
  await esp(300);
  o.e = { trazos: _vistaA.aiv ? Object.keys(_vistaA.aiv.trazos).filter(k=>_vistaA.aiv.trazos[k]) : null,
          filas: (typeof _aivFilas==='function') ? _aivFilas().map(f=>f.rot+(f.parcial?'/parcial':'')) : null };

  /* == (F) PLAY esconde el contorno, PAUSA lo devuelve ===================================== */
  try { ventA('a4c').click(); } catch(e){} await esp(200);
  try { cineLoop(1); } catch(e){} await esp(480);
  o.f = { tintaQuieto: tinta('') };
  try { cineToggle(); } catch(e){ o.err.push('toggle: '+e.message); }
  await esp(260);
  o.f.tintaCorriendo = tinta('');
  try { cineToggle(); } catch(e){}
  await esp(300);
  o.f.cuadroTrasPausa = _cineDatos ? _cineDatos.cuadro : null;
  o.f.tintaPausadoOtroCuadro = tinta('');
  /* Y VOLVIENDO AL CUADRO DONDE SE TRAZO, la marca tiene que reaparecer: eso es lo que prueba
     que play/pausa esconde y no borra. Sin esta vuelta, la tinta en cero despues de pausar se
     lee como «se perdio» cuando en realidad el video dejo el cineloop en otro cuadro. */
  try { cineIr(0); } catch(e){ o.err.push('cineIr: '+e.message); }
  await esp(380);
  o.f.cuadroFinal = _cineDatos ? _cineDatos.cuadro : null;
  o.f.tintaEnSuCuadro = tinta('');
  o.f.trazoSigue = !!(_vistaA.aiv && _vistaA.aiv.trazos['a4c']);

  /* == (G) CENSO Y «Nuevo estudio» ========================================================= */
  o.g = { censoConVisor: document.querySelectorAll('input[id], select[id], textarea[id]').length };
  try { cineCerrar(); } catch(e){} await esp(320);
  o.g.censoCerrado = document.querySelectorAll('input[id], select[id], textarea[id]').length;
  try { limpiarCampos(); } catch(e){ o.err.push('limpiar: '+e.message); }
  await esp(420);
  o.g.uniVisible = !!($('cine-aiv-uni') && $('cine-aiv-uni').style.display !== 'none');
  o.g.uniTexto = ($('cine-aiv-uni')||{}).textContent || '';
  o.g.aiVol = ($('ai_vol')||{}).value || '';
  o.g.censoFinal = document.querySelectorAll('input[id], select[id], textarea[id]').length;
  o.g.nExcel = (typeof LAB_XLS_MAP==='object' && LAB_XLS_MAP) ? Object.keys(LAB_XLS_MAP).length : null;
  /* El globo y sus notas: la guia va DENTRO del globo y nunca en la pantalla */
  o.g.notas = (typeof _AIV_NOTAS !== 'undefined') ? { n:_AIV_NOTAS.length,
    tieneVenas: _AIV_NOTAS.join(' ').indexOf('venas pulmonares') > -1,
    tieneOrejuela: _AIV_NOTAS.join(' ').indexOf('orejuela') > -1,
    tieneSistole: _AIV_NOTAS.join(' ').indexOf('final de la sístole') > -1,
    tieneFuente: _AIV_NOTAS.join(' ').indexOf('Lang') > -1,
    tieneFolio: /folio|p\.\s*\d|28:1-39/.test(_AIV_NOTAS.join(' ')) } : 'sin';
  return o;
})()
