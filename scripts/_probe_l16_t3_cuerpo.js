/* TAREA 3 del lote 16: las siete filas nuevas, con su control negativo por fila. */
(() => {
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const limpio = () => { try { limpiarCampos(true); } catch (e) {} };
  const filas = () => oriFilas().map(f => f.e.clave + '|' + f.dato);
  const claves = () => oriFilas().map(f => f.e.clave);
  window.__L16T3 = {
    /* el catalogo y los globos, de una sola lectura */
    censo: () => {
      const R = {};
      R.nCat = ORI_CAT.length;
      R.clavesCat = ORI_CAT.map(e => e.clave).join(',');
      R.grupos = ORI_CAT.map(e => e.grupo).filter((g,i,a) => a.indexOf(g) === i).join(' | ');
      R.nFuentes = Object.keys(ORI_FUENTES).length;
      R.fuentes = Object.keys(ORI_FUENTES).join(',');
      /* cada fila tiene su globo registrado, y el globo cita su fuente */
      R.sinGlobo = ORI_CAT.map(e => e.clave).filter(k => !VINFO['ori-' + k]).join(',') || '(ninguna)';
      R.sinFuente = ORI_CAT.filter(e => !ORI_FUENTES[e.f]).map(e => e.clave).join(',') || '(ninguna)';
      R.nVinfo = Object.keys(VINFO).length;
      R.nOriVinfo = Object.keys(VINFO).filter(k => k.indexOf('ori-') === 0).length;
      /* ninguna fila nombra una guia, un folio, una clase ni una conducta */
      const PROH = ['ASE ', 'AHA', 'ESC ', 'EACVI', 'folio', 'Tabla ', 'Clase I', 'Clase II',
                    'nivel de evidencia', 'se recomienda', 'está indicad', 'esta indicad',
                    'indicada', 'tratamiento', 'anticoagul', 'debe iniciar', 'conducta',
                    'no se encontró', 'no se encontro', 'ninguna guía', 'ninguna fuente',
                    'discrepan', 'no coinciden', 'difieren', 'sin resolver', 'J Am Soc',
                    'Lang', 'Baumgartner', 'Mukherjee', 'Zoghbi'];
      const hits = [];
      ORI_CAT.forEach(e => {
        const t = [e.hall, e.causas, e.preg, e.eco].join(' · ');
        PROH.forEach(p => { if (t.indexOf(p) >= 0) hits.push(e.clave + ':' + p); });
      });
      R.textosProhibidos = hits.join(' | ') || '(cero)';
      /* el pie del cajon, palabra por palabra */
      R.pieEsperado = 'No constituye recomendación terapéutica. No forma parte del informe ni del PDF.';
      return R;
    },
    /* el estado limpio: ninguna fila, el boton no existe */
    vacio: async () => {
      limpio();
      try { oriSync(); } catch (e) {}
      await esperar(140);
      const b = document.getElementById('ori-btn');
      return { nFilas: oriFilas().length, botonExiste: !!b, botonOculto: b ? !!b.hidden : null,
               cajonExiste: !!document.querySelector('[data-ori-cajon]') };
    },
    /* siembra UNA fila y mide que aparezca ELLA y ninguna otra de las nuevas */
    una: async (quien) => {
      const R = { err: [] };
      try {
        limpio();
        await esperar(80);
        R.antes = claves().join(',') || '(ninguna)';
        const set = (id, val) => { const e = document.getElementById(id); if (!e) { R.err.push('no existe ' + id); return; }
          e.value = val; e.dispatchEvent(new Event('change', { bubbles: true }));
          e.dispatchEvent(new Event('input', { bubbles: true })); };
        if (quien === 'em') set('em_grado', 'severa');
        else if (quien === 'et') set('et_grado', 'Significativa');
        else if (quien === 'ep') set('ep_grado', 'Moderada');
        else if (quien === 'ip') set('ip_grado', 'Moderada');
        else if (quien === 'ip-leve') set('ip_grado', 'Leve');
        else if (quien === 'sect') { contrEstado['7'] = 1; }
        else if (quien === 'sect-normal') { contrEstado['7'] = 0; }
        else if (quien === 'ai-dil') { set('ai_vol', '95'); set('peso', '70'); set('talla', '170'); }
        else if (quien === 'ai-normal') { set('ai_vol', '40'); set('peso', '70'); set('talla', '170'); }
        else if (quien === 'ai-area') { set('ai_area', '28'); }
        else if (quien === 'ai-diam') { set('ai_diam', '48'); set('sexo', 'M'); }
        else if (quien === 'ad-dil') set('ad_area', '26');
        else if (quien === 'ad-normal') set('ad_area', '15');
        await esperar(320);
        try { oriSync(); } catch (e) {}
        await esperar(120);
        R.despues = filas().join(' || ') || '(ninguna)';
        R.claves = claves();
        const b = document.getElementById('ori-btn');
        R.botonVisible = !!(b && !b.hidden);
        R.titulo = b ? b.title : null;
        return R;
      } catch (e) { R.err.push('una(' + quien + '): ' + String(e && e.message || e)); return R; }
    },
    /* el cajon dibujado: filas, columnas, globos y pie */
    cajon: async () => {
      const R = { err: [] };
      try {
        limpio();
        const set = (id, val) => { const e = document.getElementById(id); if (!e) return;
          e.value = val; e.dispatchEvent(new Event('change', { bubbles: true }));
          e.dispatchEvent(new Event('input', { bubbles: true })); };
        /* las SIETE nuevas a la vez */
        set('em_grado', 'severa'); set('et_grado', 'Significativa'); set('ep_grado', 'Severa');
        set('ip_grado', 'Severa'); set('ad_area', '26');
        set('ai_vol', '95'); set('peso', '70'); set('talla', '170');
        contrEstado['7'] = 2;
        await esperar(360);
        oriSync();
        await esperar(140);
        R.claves = claves();
        oriAbrir();
        await esperar(220);
        const cj = document.querySelector('[data-ori-cajon]');
        R.abrio = !!cj;
        if (cj) {
          R.nFilasDOM = cj.querySelectorAll('tbody tr').length;
          R.nTablas = cj.querySelectorAll('table').length;
          R.encabezados = Array.from(cj.querySelectorAll('thead th')).map(t => t.textContent).join('|');
          R.nGlobos = cj.querySelectorAll('[data-vinfo]').length;
          R.globosSinRegistro = Array.from(cj.querySelectorAll('[data-vinfo]'))
            .map(b => b.getAttribute('data-vinfo')).filter(k => !VINFO[k]).join(',') || '(ninguno)';
          R.pie = (cj.querySelector('.ori-pie') || {}).textContent || null;
          R.nControles = cj.querySelectorAll('input,select,textarea').length;
          R.idsAdentro = cj.querySelectorAll('[id]').length;
          R.grupos = Array.from(cj.querySelectorAll('.ori-grupo')).map(g => g.textContent).join(' | ');
          /* celdas con texto en las cuatro columnas */
          R.celdasVacias = Array.from(cj.querySelectorAll('tbody tr'))
            .filter(tr => Array.from(tr.children).some(td => !String(td.textContent || '').trim())).length;
        }
        /* el censo de controles con id del documento, antes y despues de abrir */
        R.censoIds = document.querySelectorAll('input[id],select[id],textarea[id]').length;
        oriCerrar();
        await esperar(120);
        R.cerro = !document.querySelector('[data-ori-cajon]');
        /* «Nuevo estudio» lo deja inexistente */
        limpiarCampos(true);
        await esperar(320);
        const b2 = document.getElementById('ori-btn');
        R.trasNuevoEstudio = { nFilas: oriFilas().length, botonOculto: b2 ? !!b2.hidden : null,
                               cajon: !!document.querySelector('[data-ori-cajon]') };
      } catch (e) { R.err.push('cajon: ' + String(e && e.message || e)); }
      return R;
    },
    /* el cuerpo del globo de cada fila nueva */
    globos: () => {
      const out = {};
      ['sect','ai-dil','ad-dil','em','et','ep','ip'].forEach(k => {
        try {
          const n = VINFO['ori-' + k].dyn();
          out[k] = { tit: VINFO['ori-' + k].tit, txt: n.textContent.slice(0, 260) };
        } catch (e) { out[k] = { err: String(e && e.message || e) }; }
      });
      return out;
    }
  };
})();
