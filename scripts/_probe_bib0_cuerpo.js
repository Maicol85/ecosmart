/* Cuerpo de la sonda de diagnostico de la biblioteca. Solo MIDE. Imagenes SINTETICAS:
   nada del pendrive entra aca. */
(async () => {
  const R = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  try {
    try { const o = document.getElementById('login-overlay'); if (o) o.style.display = 'none'; } catch (e) {}
    /* -- JPEG sintetico: un canvas con un color y un numero grande, para distinguir a ojo -- */
    const jpg = (txt, col) => {
      const cv = document.createElement('canvas'); cv.width = 64; cv.height = 48;
      const g = cv.getContext('2d');
      g.fillStyle = col; g.fillRect(0, 0, 64, 48);
      g.fillStyle = '#fff'; g.font = 'bold 20px sans-serif'; g.fillText(String(txt), 8, 32);
      const du = cv.toDataURL('image/jpeg', 0.7);
      const bin = atob(du.split(',')[1]);
      const u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return { bytes: u, dataURL: du };
    };
    /* -- un estudio guardado, para que la tira lea de disco. Se usa la API de la app: esta
          sonda corre sobre la pagina pelada y no tiene el arnes de la suite. -- */
    const toastOrig = window.toast, confOrig = window.confirm, alertOrig = window.alert;
    window.toast = () => {}; window.confirm = () => true; window.alert = () => {};
    localStorage.setItem('cfg-guardar-imagenes', '1');
    if (typeof imgVaciar === 'function') imgVaciar();
    if (typeof limpiarCampos === 'function') limpiarCampos(true);
    const poner = (id, v) => { const e = document.getElementById(id); if (!e) return false;
      e.value = v; e.dispatchEvent(new Event('input', { bubbles:true }));
      e.dispatchEvent(new Event('change', { bubbles:true })); return true; };
    R.campos = [poner('nombre', 'BIB-DIAG'), poner('ci', '9090909-0'), poner('edad', '44')].join(',');
    window._ettEditandoId = null;
    const antes = new Set(getInformes().map(i => i.estudioId));
    await new Promise(res => {
      try { guardarInforme(() => res(1)); } catch (e) { res(0); }
      const cf = document.getElementById('rev-confirm'); if (cf) cf.click();
      setTimeout(() => res(0), 4000);
    });
    await esp(400);
    const inf = getInformes().find(i => !antes.has(i.estudioId));
    if (!inf) { R.err.push('no se pudo guardar el estudio'); return R; }
    R.uuid = inf.uuid;
    await imgRestaurar(inf.uuid);
    await esp(300);

    /* -- SE SIEMBRAN SEIS registros con ids ELEGIDOS para que el indice de IndexedDB los
          devuelva INTERCALADOS: el orden de `listar` es el de la clave primaria. -- */
    const sembrar = async (id, nombre, cuadros, tipo, col) => {
      const im = jpg(nombre, col);
      const frags = [];
      for (let k = 0; k < cuadros; k++) frags.push(im.bytes);
      let total = 0; frags.forEach(f => { total += f.length; });
      const datos = new Uint8Array(total);
      const offs = new Int32Array(frags.length);
      let p = 0; frags.forEach((f, i) => { offs[i] = p; datos.set(f, p); p += f.length; });
      await CeiboCine.guardar({ id, uuid: inf.uuid, nombre, cuadros, tipo,
        ms: 33, cols: 64, filas: 48, datos, offs, poster: im.dataURL,
        bytes: total, regiones: [], ts: new Date().toISOString() });
    };
    /* ids alfabeticos alternados: a-fija, b-cine, c-fija, d-cine, e-doc, f-cine */
    await sembrar('aaaaaaaa-0001-0001-0001-000000000001', 'FIJA-1',  1, 'fija', '#1565c0');
    await sembrar('bbbbbbbb-0002-0002-0002-000000000002', 'CINE-1', 11, 'loop', '#2e7d32');
    await sembrar('cccccccc-0003-0003-0003-000000000003', 'FIJA-2',  1, 'fija', '#6a1b9a');
    await sembrar('dddddddd-0004-0004-0004-000000000004', 'CINE-2', 22, 'loop', '#ef6c00');
    await sembrar('eeeeeeee-0005-0005-0005-000000000005', 'DOC-1',   1, 'doc',  '#455a64');
    await sembrar('ffffffff-0006-0006-0006-000000000006', 'CINE-3', 33, 'loop', '#c62828');
    const recs = await CeiboCine.listar(inf.uuid);
    R.sembrados = recs.length;
    R.ordenListar = recs.map(r => r.nombre).join(',');

    /* -- pintar la tira -- */
    /* ** showTab lee el window.event GLOBAL y despues de escribir en IndexedDB ese global es el
       `success` de la transaccion, cuyo target no tiene classList: es el P30-d que CLAUDE.md
       declara, preexistente. Un turno del bucle de eventos lo limpia. */
    await esp(250);
    try { showTab('imagenes'); } catch (e) { R.err.push('showTab: ' + String(e && e.message || e).slice(0,60)); }
    await esp(300);
    await cineStripRender();
    await esp(400);
    const cont = document.getElementById('cine-strip');
    R.hayTira = !!(cont && cont.innerHTML);
    if (!R.hayTira) { R.err.push('la tira no se pinto: denominador vacio'); return R; }

    /* -- QUE DICE CADA TARJETA Y QUE INDICE LLEVA -- */
    const cards = [...cont.querySelectorAll('[data-strip-i]')];
    R.nCards = cards.length;
    R.tarjetas = cards.map(c => ({
      i: c.getAttribute('data-strip-i'),
      id: c.getAttribute('data-cine-id') || '',
      rot: (c.querySelector('b') ? c.querySelector('b').textContent : '').trim(),
      nom: (c.textContent.match(/(FIJA-\d|CINE-\d|DOC-\d)/) || [''])[0]
    }));
    /* indices DUPLICADOS: dos tarjetas que resuelven a la MISMA ficha */
    const vistos = {}; let dup = 0;
    cards.forEach(c => { const k = c.getAttribute('data-strip-i');
      if (vistos[k]) dup++; vistos[k] = 1; });
    R.indicesDuplicados = dup;

    /* -- QUE ABRE CADA UNA: se intercepta el camino de apertura y se compara con su propio id -- */
    const abiertos = [];
    const oCine = window.cineAbrirGuardado, oFija = window.medFijaAbrirGuardada,
          oDoc = window._docVer, oAbrir = window._cineAbrir, oMedIm = window.medImagenAbrir,
          oVid = window.videoAbrir, oToast = window.toast;
    window.cineAbrirGuardado = id => { abiertos.push({ via:'cine', id }); };
    window.medFijaAbrirGuardada = id => { abiertos.push({ via:'fija', id }); };
    window._docVer = id => { abiertos.push({ via:'doc', id }); };
    window._cineAbrir = (ls) => { abiertos.push({ via:'memoria', id:(ls && ls[0] && ls[0].nombre) || '?' }); };
    window.medImagenAbrir = idx => { abiertos.push({ via:'slot', id:'idx' + idx }); };
    window.videoAbrir = idx => { abiertos.push({ via:'video', id:'idx' + idx }); };
    window.toast = m => { abiertos.push({ via:'toast', id:String(m).slice(0, 40) }); };
    try {
      for (const c of cards) {
        abiertos.length = 0;
        const b = c.querySelector('.cine-abrir');
        if (!b) { R.err.push('tarjeta sin .cine-abrir'); continue; }
        b.click();
        await esp(60);
        const propio = c.getAttribute('data-cine-id') || '';
        const abrio = abiertos.length ? abiertos[0] : null;
        R.tarjetas[cards.indexOf(c)].abrio = abrio ? (abrio.via + ':' + String(abrio.id).slice(0, 40)) : 'NADA';
        R.tarjetas[cards.indexOf(c)].coincide = !!(abrio && String(abrio.id) === propio);
      }
    } finally {
      window.cineAbrirGuardado = oCine; window.medFijaAbrirGuardada = oFija;
      window._docVer = oDoc; window._cineAbrir = oAbrir; window.medImagenAbrir = oMedIm;
      window.videoAbrir = oVid; window.toast = oToast;
    }
    R.correctas = R.tarjetas.filter(t => t.coincide).length;
    R.equivocadas = R.tarjetas.filter(t => !t.coincide).length;
    /* ── geometria de la tira, por ancho ── */
    R.secciones = [...cont.querySelectorAll('div')]
      .filter(d => /^(IM.GENES FIJAS|CINELOOPS)$/i.test((d.textContent || '').trim()))
      .map(d => (d.textContent || '').trim()).join(' | ');
    R.anchoTarjeta = cards.length ? Math.round(cards[0].getBoundingClientRect().width) : 0;
    R.altoTarjeta = cards.length ? Math.round(cards[0].getBoundingClientRect().height) : 0;
    R.filas = (function () { const ys = {}; cards.forEach(c => {
        ys[Math.round(c.getBoundingClientRect().top)] = 1; }); return Object.keys(ys).length; })();
    R.scrollXdoc = Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth);
    R.tarjetasFuera = cards.filter(c => { const b = c.getBoundingClientRect();
      return b.right > document.documentElement.clientWidth + 1 || b.left < -1; }).length;
    R.botonesChicos = (function () { let n = 0;
      cont.querySelectorAll('button').forEach(b => { const r = b.getBoundingClientRect();
        if (r.width > 0 && (r.width < 44 || r.height < 44)) n++; }); return n; })();
  } catch (e) { R.err.push('EXC ' + String(e && e.message || e).slice(0, 300)); }
  try { if (typeof toastOrig !== 'undefined') { window.toast = toastOrig; window.confirm = confOrig; window.alert = alertOrig; } } catch (e) {}
  return R;
})()
