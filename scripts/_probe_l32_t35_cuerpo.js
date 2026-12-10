/* LOTE 32 - TAREAS 3 y 5: cuerpo de la sonda de verificacion. Valores SEMBRADOS, sin un dato
   de ningun paciente. Lee las filas que el pintor de CALCULADOS emite y los pares de banda. */
(() => {
  const lim = t => String(t == null ? '' : t).replace(/\s+/g, ' ').trim();
  const filasDe = modo => {
    const E = _dopEstado();
    E.modo = modo;
    const html = _dopCalcHTML();
    const d = document.createElement('div');
    d.innerHTML = html;
    const out = [];
    d.querySelectorAll('table tr').forEach(tr => {
      const td = tr.querySelectorAll('td');
      if (td.length < 4) return;
      out.push(lim(td[0].textContent) + ' = ' + lim(td[1].textContent) + ' ' +
               lim(td[2].textContent) + ' || ' + lim(td[3].textContent));
    });
    return { filas: out, botones: d.querySelectorAll('button').length };
  };
  const limpiarEstado = () => {
    const E = _dopEstado();
    ['ao', 'mit', 'tri', 'pul'].forEach(g => {
      Object.keys(E[g]).forEach(k => { if (k !== 'pvc') E[g][k] = null; });
    });
  };
  const sembrarMitral = () => {
    limpiarEstado();
    const E = _dopEstado();
    Object.assign(E.mit, { pisa: 9, vmaxAlias: 40, vmaxIm: 5, vtiIm: 150 });
    Object.assign(E.ao, { diam: 20, vtiTsvi: 22 });
  };
  const sembrarTri = () => {
    limpiarEstado();
    const E = _dopEstado();
    Object.assign(E.tri, { pisa: 9, vmaxAlias: 40, vmaxIt: 5, vtiIt: 150 });
  };
  const API = {
    /* (1) la cadena mitral completa */
    mitralCompleta: () => { sembrarMitral(); return filasDe('mit'); },
    /* (2) sin el VTI del jet: sale el EROA y nada mas */
    mitralSinVti: () => { sembrarMitral(); _dopEstado().mit.vtiIm = null; return filasDe('mit'); },
    /* (3) sin el TSVI: sale EROA y Vol-R, sin FR */
    mitralSinTsvi: () => { sembrarMitral(); _dopEstado().ao.diam = null;
                           _dopEstado().ao.vtiTsvi = null; return filasDe('mit'); },
    /* (4) CONTROL NEGATIVO: sin un dato del PISA, ninguna de las tres */
    mitralVacia: () => { limpiarEstado(); return filasDe('mit'); },
    /* (5) la tricuspide completa: DOS filas, sin FR */
    triCompleta: () => { sembrarTri(); return filasDe('tri'); },
    triSinVti: () => { sembrarTri(); _dopEstado().tri.vtiIt = null; return filasDe('tri'); },
    triVacia: () => { limpiarEstado(); return filasDe('tri'); },
    /* (6) las bandas: el par que cada campo resuelve */
    bandas: () => {
      const o = {};
      ['mit.pht', 'tri.thpVt', 'tri.ondaE', 'tri.ondaA', 'ao.pht', 'mit.ondaE', 'mit.ondaA',
       'mit.tde', 'tri.tde', 'tri.vmaxIt', 'pul.vmaxIp'].forEach(c => {
        const b = _dopBanda(c);
        o[c] = b ? (b[0] + '-' + b[1]) : 'SIN-BANDA';
      });
      return o;
    },
    /* (7) el rechazo: lo que _dopNormalizar hace con un valor fuera de banda */
    normaliza: () => {
      const pr = (c, v) => { const r = _dopNormalizar(c, v); return c + '(' + v + ')=' + (r === null ? 'RECHAZA' : r); };
      return [pr('mit.pht', 45), pr('mit.pht', 15), pr('mit.pht', 700), pr('mit.pht', 600),
              pr('tri.thpVt', 200), pr('tri.thpVt', 40), pr('tri.thpVt', 500),
              pr('tri.ondaE', 86), pr('tri.ondaE', 3), pr('tri.ondaE', 250),
              pr('tri.ondaA', 54), pr('tri.ondaA', 250),
              pr('mit.tde', 2000), pr('tri.tde', 2000)].join(' | ');
    },
    /* (8) el dueño es PURO: no toca un nodo del documento */
    duenoPuro: () => {
      const censo = () => { const o = {};
        document.querySelectorAll('input[id], select[id], textarea[id]').forEach(e => {
          o[e.id] = (e.type === 'checkbox' || e.type === 'radio') ? String(e.checked) : String(e.value); });
        return o; };
      const a = censo();
      const r1 = _pisaCadena({ rMm: 9, valiasCms: 40, vmaxCms: 500, vtiCm: 150, vsMl: 69.1, frDenom: 'mas-vs' });
      const r2 = _pisaCadena({ rMm: 9, valiasCms: 40, vmaxCms: 500, vtiCm: 150, vsMl: 69.1, frDenom: 'vs' });
      const r3 = _pisaCadena({ rMm: 9, valiasCms: 40, vmaxCms: 500, vtiCm: 150, vsMl: 69.1 });
      const b = censo();
      const ka = Object.keys(a), kb = Object.keys(b);
      const cambios = ka.filter(k => a[k] !== b[k]);
      return { campos: ka.length, mismosCampos: ka.length === kb.length, cambios: cambios,
               masVs: r1.frPct, soloVs: r2.frPct, sinFrDenom: r3.frPct,
               eroa: r1.eroaMm2, volr: r1.volrMl };
    }
  };
  window.__l32t35 = API;
  return { api: Object.keys(API).length, hayDueno: typeof window._pisaCadena === 'function' };
})()
