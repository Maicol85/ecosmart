/* LOTE 31 TAREA 1 - diagnostico del panel de orientacion y de su nota. SOLO MIDE.
   Sin un dato de ningun paciente: los valores son sembrados. */
(() => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const sel = (id, v) => { const e = document.getElementById(id); if (!e) return;
    e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); };
  const rc = n => { if (!n) return null; const r = n.getBoundingClientRect();
    return { l: Math.round(r.left), t: Math.round(r.top), w: Math.round(r.width),
             h: Math.round(r.height), r: Math.round(r.right), b: Math.round(r.bottom) }; };
  const clic = n => { if (!n) return false;
    ['mousedown','mouseup','click'].forEach(t => {
      try { n.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true })); } catch (e) {} });
    return true; };
  const zi = n => n ? getComputedStyle(n).zIndex : null;
  const quien = (x, y) => { const e = document.elementFromPoint(x, y); if (!e) return 'nada';
    const p = e.closest('[data-ori-cajon]') ? 'PANEL' : (e.closest('#vinfo-card') ? 'NOTA' : 'otro');
    return p + ':' + e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') ; };

  window.__l31t1 = {
    preparar: async () => {
      try { showTab('informe'); } catch (e) {}
      await esp(200);
      try { window._diastResult = { clave: 'g2', algoritmo: 'ase2025', ritmo: 'sinusal',
        texto: 'siembra', textoSuma: null, badge: '' }; } catch (e) {}
      try { limpiarCampos(true); } catch (e) {}
      await esp(260);
      try { window._diastResult = { clave: 'g2', algoritmo: 'ase2025', ritmo: 'sinusal',
        texto: 'siembra', textoSuma: null, badge: '' }; } catch (e) {}
      sel('im_grado', '2'); sel('ia_grado', '3'); sel('it_grado', '2');
      try { oriSync(); } catch (e) {}
      await esp(260);
      const f = (typeof oriFilas === 'function') ? oriFilas() : [];
      return { filas: f.length, claves: f.map(x => x.e.clave),
               grupos: f.map(x => x.e.grupo).filter((g, i, a) => a.indexOf(g) === i),
               botonOculto: (document.getElementById('ori-btn') || {}).hidden };
    },

    /* abre el panel con el gesto real y mide */
    abrir: async () => {
      const b = document.getElementById('ori-btn');
      clic(b); await esp(300);
      const cj = document.querySelector('[data-ori-cajon]');
      const cuerpo = cj && cj.querySelector('.ori-cuerpo');
      return { panel: rc(cj), panelZ: zi(cj), panelPos: cj ? getComputedStyle(cj).position : null,
               panelOverflow: cj ? getComputedStyle(cj).overflow : null,
               cuerpoOverflow: cuerpo ? getComputedStyle(cuerpo).overflow : null,
               envOverflowX: (function(){ const e = cj && cj.querySelector('.ori-tabla-env');
                 return e ? getComputedStyle(e).overflowX : null; })(),
               globos: cj ? cj.querySelectorAll('[data-vinfo]').length : 0,
               vw: innerWidth, vh: innerHeight };
    },

    /* toca el ⓘ de la fila i y mide la nota contra el panel y contra la ventana */
    nota: async (i) => {
      const cj = document.querySelector('[data-ori-cajon]');
      if (!cj) return { ERROR: 'sin panel' };
      const gs = cj.querySelectorAll('[data-vinfo]');
      const g = gs[i || 0];
      if (!g) return { ERROR: 'sin globo ' + i };
      const rg = rc(g);
      clic(g); await esp(320);
      const c = document.getElementById('vinfo-card');
      const vis = c && getComputedStyle(c).display !== 'none';
      if (!vis) return { ERROR: 'la nota no se abrio', globo: rg };
      const rn = rc(c), rp = rc(cj);
      /* el orden en el DOM decide con z-index igual */
      const pos = c.compareDocumentPosition(cj);
      const panelDespues = !!(pos & Node.DOCUMENT_POSITION_FOLLOWING);
      /* cuanta superficie de la nota cae ENCIMA del panel */
      const ix = Math.max(0, Math.min(rn.r, rp.r) - Math.max(rn.l, rp.l));
      const iy = Math.max(0, Math.min(rn.b, rp.b) - Math.max(rn.t, rp.t));
      const areaN = rn.w * rn.h, solape = ix * iy;
      /* quien gana el toque en nueve puntos de la nota */
      const pts = {};
      [[0.5,0.5,'centro'],[0.1,0.1,'arrIzq'],[0.9,0.1,'arrDer'],[0.1,0.9,'abaIzq'],
       [0.9,0.9,'abaDer'],[0.5,0.08,'arriba'],[0.5,0.92,'abajo'],[0.06,0.5,'izq'],[0.94,0.5,'der']]
        .forEach(([fx, fy, nom]) => {
          pts[nom] = quien(Math.round(rn.l + rn.w * fx), Math.round(rn.t + rn.h * fy)); });
      const ganaNota = Object.keys(pts).filter(k => pts[k].indexOf('NOTA') === 0).length;
      return {
        clave: c.getAttribute('data-ev-dyn') || g.getAttribute('data-vinfo'),
        globo: rg, nota: rn, panel: rp, notaZ: zi(c), panelZ: zi(cj),
        panelDespuesEnDOM: panelDespues,
        chars: (c.textContent || '').length,
        textoCompleto: /Zoghbi|Lang|Pieske|Japp|Arbelo|Thomas|Mukherjee|Baumgartner/.test(c.textContent || ''),
        solapePct: areaN ? Math.round(solape * 1000 / areaN) / 10 : 0,
        dentroDeVentana: rn.l >= 0 && rn.t >= 0 && rn.r <= innerWidth && rn.b <= innerHeight,
        desborde: { izq: Math.min(0, rn.l), arr: Math.min(0, rn.t),
                    der: Math.max(0, rn.r - innerWidth), aba: Math.max(0, rn.b - innerHeight) },
        scrollInterno: c.scrollHeight > c.clientHeight + 1,
        puntos: pts, puntosQueGanaLaNota: ganaNota + '/9'
      };
    },

    cerrarTodo: async () => {
      try { vInfoCerrar(true); } catch (e) {}
      try { oriCerrar(); } catch (e) {}
      await esp(120);
      return { panel: !!document.querySelector('[data-ori-cajon]') };
    },

    /* el censo de 1c: quien mas puede quedar debajo del mismo modo */
    censoZ: () => {
      const out = [];
      document.querySelectorAll('*').forEach(n => {
        const s = getComputedStyle(n);
        if (s.position !== 'fixed' && s.position !== 'absolute') return;
        const z = parseInt(s.zIndex, 10);
        if (!isFinite(z) || z < 300) return;
        const tiene = n.querySelectorAll('[data-vinfo]').length;
        out.push({ sel: n.tagName.toLowerCase() + (n.id ? '#' + n.id : '')
          + (n.getAttribute('data-ori-cajon') ? '[data-ori-cajon]' : ''),
          z: z, pos: s.position, globosAdentro: tiene,
          visible: s.display !== 'none' && !n.hidden });
      });
      return out.sort((a, b) => b.z - a.z);
    }
  };
  return { listo: true, vw: innerWidth, vh: innerHeight };
})()
