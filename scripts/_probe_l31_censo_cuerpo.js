/* LOTE 31 TAREA 1c - censo de TODOS los globos de la app: de quien es el contenedor flotante que
   los aloja y con que z-index, para saber cual otra nota puede quedar debajo por el MISMO
   mecanismo (empate o ventaja de z-index del contenedor contra los 320 de #vinfo-card).
   SOLO MIDE. Sin un dato de ningun paciente. */
(() => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const Z_NOTA = 320;
  /* el ancestro posicionado mas cercano que declare un z-index numerico */
  const contenedor = n => {
    let p = n.parentElement;
    while (p && p !== document.body) {
      const s = getComputedStyle(p);
      const z = parseInt(s.zIndex, 10);
      if ((s.position === 'fixed' || s.position === 'absolute' || s.position === 'sticky')
          && isFinite(z)) {
        return { sel: p.tagName.toLowerCase() + (p.id ? '#' + p.id : '')
                   + (p.getAttribute('data-ori-cajon') ? '[data-ori-cajon]' : '')
                   + (!p.id && p.className ? '.' + String(p.className).split(/\s+/)[0] : ''),
                 z: z, pos: s.position };
      }
      p = p.parentElement;
    }
    return null;
  };
  window.__l31censo = {
    /* abre todo lo que se pueda para que existan los globos; el panel de Evidencia y el de
       orientacion se abren a mano porque sus globos no existen cerrados */
    barrer: async () => {
      const tabs = ['informe','aivi','vd','valvulas','diastolica','hemo','otros','congenitas',
                    'contractilidad','referencias','laboratorio','imagenes','guardados','config'];
      for (const t of tabs) { try { showTab(t); } catch (e) {} await esp(60); }
      document.querySelectorAll('details').forEach(d => { try { d.open = true } catch (e) {} });
      await esp(300);
      /* el panel de Evidencia */
      try { if (typeof indicAbrir === 'function') indicAbrir(); } catch (e) {}
      await esp(400);
      /* el panel de orientacion: hace falta una fila */
      try { window._diastResult = { clave: 'g2', algoritmo: 'ase2025', ritmo: 'sinusal',
        texto: 'siembra', textoSuma: null, badge: '' }; } catch (e) {}
      try { const e = document.getElementById('im_grado'); if (e) { e.value = '2';
        e.dispatchEvent(new Event('change', { bubbles: true })); } } catch (e) {}
      try { oriSync(); } catch (e) {}
      try { if (typeof oriAbrir === 'function' && !document.querySelector('[data-ori-cajon]')) oriAbrir(); } catch (e) {}
      await esp(400);
      const gs = document.querySelectorAll('[data-vinfo]');
      const porCont = Object.create(null);
      let sueltos = 0;
      gs.forEach(g => {
        const c = contenedor(g);
        if (!c) { sueltos++; return; }
        const k = c.sel + ' | z=' + c.z + ' | ' + c.pos;
        porCont[k] = (porCont[k] || 0) + 1;
      });
      const filas = Object.keys(porCont).map(k => ({ cont: k, globos: porCont[k],
        z: parseInt(k.split('z=')[1], 10) })).sort((a, b) => b.z - a.z);
      return {
        globosTotales: gs.length,
        sinContenedorFlotante: sueltos,
        contenedores: filas,
        enRiesgo: filas.filter(f => f.z >= Z_NOTA),
        zDeLaNota: Z_NOTA
      };
    }
  };
  return { listo: true };
})();

/* CONTROL NEGATIVO del diagnostico: el globo del panel de Evidencia (#indic-overlay, z=300) usa
   EL MISMO motor de nota, y su contenedor NO empata con los 320 de la tarjeta. Si la sonda dijera
   "tapada" tambien aca, estaria diciendo si a todo. */
(() => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const rc = n => { if (!n) return null; const r = n.getBoundingClientRect();
    return { l: Math.round(r.left), t: Math.round(r.top), w: Math.round(r.width),
             h: Math.round(r.height), r: Math.round(r.right), b: Math.round(r.bottom) }; };
  const clic = n => { ['mousedown','mouseup','click'].forEach(t => {
    try { n.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true })); } catch (e) {} }); };
  window.__l31censo.evidencia = async () => {
    try { oriCerrar(); } catch (e) {}
    try { vInfoCerrar(true); } catch (e) {}
    await esp(160);
    try { if (typeof indicAbrir === 'function') indicAbrir(); } catch (e) {}
    await esp(420);
    const ov = document.getElementById('indic-overlay');
    const g = ov && ov.querySelector('[data-vinfo]');
    if (!g) return { ERROR: 'sin globo en Evidencia', ovVisible: !!(ov && !ov.hidden) };
    clic(g); await esp(340);
    const c = document.getElementById('vinfo-card');
    if (!c || getComputedStyle(c).display === 'none') return { ERROR: 'la nota no se abrio' };
    const rn = rc(c);
    const pts = {};
    [[0.5,0.5,'centro'],[0.1,0.1,'arrIzq'],[0.9,0.1,'arrDer'],[0.1,0.9,'abaIzq'],
     [0.9,0.9,'abaDer'],[0.5,0.08,'arriba'],[0.5,0.92,'abajo'],[0.06,0.5,'izq'],[0.94,0.5,'der']]
      .forEach(([fx, fy, nom]) => {
        const e = document.elementFromPoint(Math.round(rn.l + rn.w * fx), Math.round(rn.t + rn.h * fy));
        pts[nom] = e ? (e.closest('#vinfo-card') ? 'NOTA' : (e.closest('#indic-overlay') ? 'PANEL-EV' : 'otro')) : 'nada';
      });
    const gana = Object.keys(pts).filter(k => pts[k] === 'NOTA').length;
    return { nota: rn, notaZ: getComputedStyle(c).zIndex,
             contZ: getComputedStyle(ov).zIndex,
             dentroDeVentana: rn.l >= 0 && rn.t >= 0 && rn.r <= innerWidth && rn.b <= innerHeight,
             puntosQueGanaLaNota: gana + '/9', puntos: pts };
  };
})()
