/* Cuerpo de `_probe_l23.mjs`, en su propio archivo a proposito: asi los acentos graves son
   codigo y no caracteres que cierran un template literal — la leccion que MEDIR-4b dejo
   escrita y que esta casa pago treinta y nueve tandas seguidas. */
(async () => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const o = { paso: 'arranque' };
  const txt = n => String((n && n.textContent) || '');
  const vis = n => !!(n && n.getBoundingClientRect().width > 0);
  try { sessionStorage.setItem('ett_auth', '1'); } catch (e) {}
  try { if (typeof cerrarAvisoEco === 'function') cerrarAvisoEco(); } catch (e) {}
  const lo = document.getElementById('login-overlay'); if (lo) lo.style.display = 'none';
  window.__clnkBaseTest = BASE;
  /* Los toast se guardan en vez de dibujarse: el ultimo dice que se copio. */
  o.toasts = [];
  window.toast = function (t) { o.toasts.push(String(t)); };
  window.alert = function () {}; window.confirm = function () { return true; };
  const CTRL = async b => {
    const r = await fetch(BASE + '/_control', { method: 'POST',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
    return r.json();
  };
  /* EL CONTADOR DE PEDIDOS A LA RUTA NUEVA. Envuelve `fetch` y cuenta: es la unica forma de
     medir «cero pedidos automaticos» sin confiar en que yo no la llame. */
  o.pedidosComprob = 0;
  const _f = window.fetch;
  window.fetch = function (u) {
    try { if (String(u).indexOf('/v1/comprobacion') >= 0) o.pedidosComprob++; } catch (e) {}
    return _f.apply(this, arguments);
  };
  try { localStorage.setItem('ett_view_mode', 'avanzado');
        if (typeof applyViewMode === 'function') applyViewMode(); } catch (e) {}
  try { localStorage.removeItem('ett_ceibolink_token'); clnkToggle(true); } catch (e) {}

  /* La vinculacion va por el flujo REAL con el codigo en su campo: el token es de EcoSmart y no
     del escenario, asi que `vinculado:true` del falso no alcanza. */
  await CTRL({ reset: true, equipos: 1, version: '1.5.1' });
  showTab('config'); if (window.cfgOnShow) cfgOnShow();
  await esp(700);
  const cod = document.getElementById('cfg-clnk-codigo');
  if (cod) { cod.value = CODIGO; cod.dispatchEvent(new Event('input', { bubbles: true }));
             await clnkVincular(); }
  await esp(1200);
  o.vinculado = clnkVinculado();
  if (!o.vinculado) { o.err = 'no se pudo vincular con el conector falso'; return o; }
  o.paso = 'vinculado';

  const abrir = async () => {
    const d = document.getElementById('cfg-clnk-det-conexion');
    if (d) { try { d.open = true; } catch (e) {} }
    await esp(60);
  };
  const releer = async () => { await clnkLeerEstado(true); await esp(900); await abrir(); };

  /* ══ (A) LA VERSION ══════════════════════════════════════════════════════════════════ */
  o.A = { num: window._clnkVerNum, es15: clnkEs15(),
          /* el comparador, sobre los valores que importan */
          v150: clnkVerNum('1.5.0'), v151: clnkVerNum('1.5.1'), v140: clnkVerNum('1.4.0'),
          v100: clnkVerNum('1.0.0'), v2: clnkVerNum('2.0.0'), vacio: clnkVerNum(''),
          basura: clnkVerNum('no-es-una-version'), nulo: clnkVerNum(null) };

  /* ══ (B) LOS DOS BLOQUES, UNA DIRECCION ══════════════════════════════════════════════ */
  await releer();
  {
    const c = document.getElementById('cfg-clnk-conexion');
    const q1 = c ? c.querySelector('[data-clnk-q1]') : null;
    const be = c ? c.querySelector('[data-clnk-bloque="ecografo"]') : null;
    const bd = c ? c.querySelector('[data-clnk-bloque="destino"]') : null;
    o.B = {
      hayQ1: !!q1, bloques: c ? c.querySelectorAll('[data-clnk-bloque]').length : -1,
      ecografo: !!be, destino: !!bd,
      titEco: be ? txt(be.querySelector('b')) : '',
      titDest: bd ? txt(bd.querySelector('b')) : '',
      /* los valores, en el orden en que se dibujan */
      valEco: be ? Array.prototype.map.call(be.querySelectorAll('code'), txt) : [],
      valDest: bd ? Array.prototype.map.call(bd.querySelectorAll('code'), txt) : [],
      rotEco: be ? txt(be.querySelector('span[style*="999px"]')) : '',
      copiarEco: be ? (be.querySelector('[data-clnk-copiar]') || {}).getAttribute
                      ? be.querySelector('[data-clnk-copiar]').getAttribute('data-clnk-copiar') : '' : '',
      copiarDest: bd ? (bd.querySelector('[data-clnk-copiar]') ?
                        bd.querySelector('[data-clnk-copiar]').getAttribute('data-clnk-copiar') : '') : '',
      rotuloToastEco: be && be.querySelector('[data-clnk-copiar-rot]')
                      ? be.querySelector('[data-clnk-copiar-rot]').getAttribute('data-clnk-copiar-rot') : '',
      /* la nota del puente: TAL CUAL y sin interpretar su marcado */
      nota: q1 ? txt(q1).indexOf('<b>solo</b>') >= 0 : false,
      notaAmpersand: q1 ? txt(q1).indexOf('internet & no hace') >= 0 : false,
      /* CONTROL DE XSS: cero elementos `b` inyectados por la nota */
      bInyectados: q1 ? q1.querySelectorAll('b').length : -1,
      /* el globo de la puerta de enlace */
      globoPuerta: be ? be.querySelectorAll('[data-vinfo="clnk-puerta"]').length : -1,
      globoPuertaTitle: be && be.querySelector('[data-vinfo="clnk-puerta"]')
                        ? (be.querySelector('[data-vinfo="clnk-puerta"]').getAttribute('title') || '') : 'SIN NODO',
      /* y los chips de arriba NO se tocaron */
      chips: c ? c.querySelectorAll('[data-clnk-copiar]:not([data-clnk-copiar-rot])').length : -1
    };
    /* El copiado de verdad, por el gesto real. */
    if (be) { const b = be.querySelector('[data-clnk-copiar]'); if (b) b.click(); await esp(250); }
    o.B.toastCopiar = o.toasts.length ? o.toasts[o.toasts.length - 1] : '';
  }

  /* ══ (C) `ecografo` NULL: no se dibuja el primero Y SE DICE POR QUE ═══════════════════ */
  for (const esc of [
    { k: 'sinMascara', dir: { direccion: '10.0.0.5', interfaz: 'en1', probable: true,
        tipo: 'cable', enlace: true, mascara: null, ecografo: null,
        destino: { aet: 'PUENTE', puerto: 4242, direccion: '10.0.0.5' } } },
    { k: 'autoasignada', dir: { direccion: '169.254.7.9', interfaz: 'en2', probable: false,
        tipo: 'cable', enlace: true, mascara: '255.255.0.0', ecografo: null,
        destino: { aet: 'PUENTE', puerto: 4242, direccion: '169.254.7.9' } } }
  ]) {
    await CTRL({ conexion: { puerto_dicom: 4242, aet_puente: 'PUENTE',
                             direcciones: [esc.dir], aviso: null, carpeta_compartida: null } });
    await releer();
    const c = document.getElementById('cfg-clnk-conexion');
    const sin = c ? c.querySelector('[data-clnk-bloque="sin-ecografo"]') : null;
    o['C_' + esc.k] = {
      ecografo: c ? c.querySelectorAll('[data-clnk-bloque="ecografo"]').length : -1,
      destino: c ? c.querySelectorAll('[data-clnk-bloque="destino"]').length : -1,
      diceporque: !!sin, porque: sin ? txt(sin).slice(0, 180) : ''
    };
  }

  /* ══ (D) DOS DIRECCIONES, CABLE Y WI-FI: TODAS ROTULADAS Y LA PAGINA NO ELIGE ═════════ */
  await CTRL({ conexion: { puerto_dicom: 4242, aet_puente: 'PUENTE', direcciones: [
    { direccion: '192.168.50.10', interfaz: 'en7', probable: true, tipo: 'cable', enlace: true,
      mascara: '255.255.255.0',
      ecografo: { ip: '192.168.50.11', mascara: '255.255.255.0', puerta: '192.168.50.10',
                  nota: 'La puerta no es internet.' },
      destino: { aet: 'PUENTE', puerto: 4242, direccion: '192.168.50.10' } },
    { direccion: '10.20.30.40', interfaz: 'en0', probable: false, tipo: 'wifi', enlace: true,
      mascara: '255.255.0.0',
      ecografo: { ip: '10.20.30.41', mascara: '255.255.0.0', puerta: '10.20.30.40',
                  nota: 'La puerta no es internet.' },
      destino: { aet: 'PUENTE', puerto: 4242, direccion: '10.20.30.40' } }
  ], aviso: null, carpeta_compartida: null } });
  await releer();
  {
    const c = document.getElementById('cfg-clnk-conexion');
    const secs = c ? Array.prototype.slice.call(c.querySelectorAll('[data-clnk-q1-dir]')) : [];
    o.D = {
      secciones: secs.length,
      dirs: secs.map(s => s.getAttribute('data-clnk-q1-dir')),
      /* las dos con sus dos bloques */
      pares: secs.map(s => s.querySelectorAll('[data-clnk-bloque="ecografo"]').length + '+' +
                           s.querySelectorAll('[data-clnk-bloque="destino"]').length),
      /* el rotulo de cada una */
      rotulos: secs.map(s => {
        const b = s.querySelector('[data-clnk-bloque="ecografo"] span[style*="999px"]');
        return b ? txt(b) : '';
      }),
      /* NO ELIGE: ninguna seccion esta escondida ni marcada como la buena */
      escondidas: secs.filter(s => !vis(s)).length,
      apagadas: c ? c.querySelectorAll('[data-clnk-bloque-apagada]').length : -1,
      diceQueElija: c ? txt(c).indexOf('Eleg') >= 0 : false,
      /* y los dos valores del ecografo son DISTINTOS: cada seccion con su calle */
      ips: secs.map(s => {
        const cs = s.querySelectorAll('[data-clnk-bloque="ecografo"] code');
        return cs.length ? txt(cs[0]) : '';
      })
    };
  }

  /* ══ (E) `enlace` FALSE APAGA, `null` NO APAGA NADA ══════════════════════════════════ */
  for (const [k, enl] of [['false', false], ['null', null], ['true', true]]) {
    await CTRL({ conexion: { puerto_dicom: 4242, aet_puente: 'PUENTE', direcciones: [
      { direccion: '192.168.9.9', interfaz: 'en9', probable: true, tipo: 'cable', enlace: enl,
        mascara: '255.255.255.0',
        ecografo: { ip: '192.168.9.10', mascara: '255.255.255.0', puerta: '192.168.9.9',
                    nota: 'nota' },
        destino: { aet: 'PUENTE', puerto: 4242, direccion: '192.168.9.9' } }
    ], aviso: null, carpeta_compartida: null } });
    await releer();
    const c = document.getElementById('cfg-clnk-conexion');
    const be = c ? c.querySelector('[data-clnk-bloque="ecografo"]') : null;
    o['E_' + k] = {
      bloques: c ? c.querySelectorAll('[data-clnk-bloque]').length : -1,
      apagadas: c ? c.querySelectorAll('[data-clnk-bloque-apagada]').length : -1,
      /* apagada PERO LEGIBLE Y COPIABLE: el boton sigue ahi y no esta deshabilitado */
      copiarVivo: be ? !!be.querySelector('[data-clnk-copiar]:not([disabled])') : false,
      opacidad: be ? getComputedStyle(be).opacity : ''
    };
  }

  /* ══ (F) EL PANEL DE COMPROBACION, CON LOS TRES ESTADOS ══════════════════════════════ */
  await CTRL({ reset: true, version: '1.5.1' });
  await releer();
  o.F = { pedidosAntes: o.pedidosComprob,
          botonFila: vis(document.getElementById('cfg-clnk-comprob-fila')),
          globoPing: document.querySelectorAll('[data-vinfo="clnk-ping"]').length,
          globoCodigo: document.querySelectorAll('[data-vinfo="clnk-codigo"]').length,
          /* el panel NACE VACIO: nada se pidio todavia */
          vacioAntes: txt(document.getElementById('cfg-clnk-comprob')) === '' };
  document.getElementById('cfg-clnk-comprob-btn').click();
  await esp(1400);
  {
    const p = document.getElementById('cfg-clnk-comprob');
    const pasos = p ? Array.prototype.slice.call(p.querySelectorAll('[data-clnk-paso]')) : [];
    o.F.pedidosDespues = o.pedidosComprob;
    o.F.pasos = pasos.length;
    o.F.claves = pasos.map(x => x.getAttribute('data-clnk-paso'));
    o.F.estados = pasos.map(x => x.getAttribute('data-clnk-paso-estado'));
    o.F.simbolos = pasos.map(x => x.getAttribute('data-clnk-paso-simbolo'));
    /* ⚠️ LA MEDICION QUE IMPORTA: el «no_se_sabe» NO es una cruz */
    o.F.noSeSabeEsCruz = pasos.some(x =>
      x.getAttribute('data-clnk-paso-estado') === 'no_se_sabe' &&
      x.getAttribute('data-clnk-paso-simbolo') === '✗');
    o.F.simboloNoSeSabe = (pasos.filter(x =>
      x.getAttribute('data-clnk-paso-estado') === 'no_se_sabe')[0] || {}).getAttribute
      ? pasos.filter(x => x.getAttribute('data-clnk-paso-estado') === 'no_se_sabe')[0]
             .getAttribute('data-clnk-paso-simbolo') : '';
    /* el color del «?» es el gris de texto2, no el rojo */
    const nse = pasos.filter(x => x.getAttribute('data-clnk-paso-estado') === 'no_se_sabe')[0];
    o.F.colorNoSeSabe = nse ? getComputedStyle(nse.querySelector('span')).color : '';
    const siq = pasos.filter(x => x.getAttribute('data-clnk-paso-estado') === 'si')[0];
    o.F.colorSi = siq ? getComputedStyle(siq.querySelector('span')).color : '';
    const noq = pasos.filter(x => x.getAttribute('data-clnk-paso-estado') === 'no')[0];
    o.F.colorNo = noq ? getComputedStyle(noq.querySelector('span')).color : '';
    o.F.mismoColorQueNo = o.F.colorNoSeSabe === o.F.colorNo;
    /* el conteo propio: cuatro bien, uno falta, uno no se pudo medir */
    o.F.conteo = txt(p.querySelector('[data-clnk-comprob-conteo]'));
    /* el trabado, destacado, y es el del PRIMER «no» */
    const tr = pasos.filter(x => x.getAttribute('data-clnk-paso-trabado'));
    o.F.trabados = tr.length;
    o.F.trabadoClave = tr.length ? tr[0].getAttribute('data-clnk-paso') : '';
    /* `que_hacer` SOLO donde no esta vacia */
    o.F.conQueHacer = pasos.filter(x => x.querySelector('[data-clnk-paso-quehacer]'))
                           .map(x => x.getAttribute('data-clnk-paso'));
    o.F.vinetas = p.querySelectorAll('[data-clnk-paso-quehacer] li').length;
    /* los textos del puente, TAL CUAL: el `<b>` y el `&` se ven literales */
    o.F.marcadoLiteral = txt(p).indexOf('<b>del cable</b>') >= 0;
    o.F.ampersandLiteral = txt(p).indexOf('sirve & esta fija') >= 0;
    o.F.bInyectados = p.querySelectorAll('b').length;
    /* el resumen, arriba */
    o.F.resumen = txt(p).indexOf('Lo primero que falta') >= 0;
    /* el globo de la cuarentena, en su paso */
    o.F.globoCuarentena = p.querySelectorAll('[data-vinfo="clnk-cuarentena"]').length;
    /* y el panel se cierra */
    const cz = p.querySelector('[data-clnk-comprob-cerrar]');
    if (cz) { cz.click(); await esp(150); }
    o.F.cierra = txt(document.getElementById('cfg-clnk-comprob')) === '';
  }

  /* ══ (G) TODO BIEN: los seis en «si» ════════════════════════════════════════════════ */
  {
    const seis = ['programa_corriendo','vinculado','direccion_del_cable','puerta_4242',
                  'el_ecografo_toco_la_puerta','llego_una_imagen'].map(k => ({
      clave: k, titulo: 'paso ' + k, estado: 'si', detalle: 'medido', que_hacer: [] }));
    await CTRL({ comprobacion: { pasos: seis } });
    document.getElementById('cfg-clnk-comprob-btn').click();
    await esp(1200);
    const p = document.getElementById('cfg-clnk-comprob');
    const pasos = p ? Array.prototype.slice.call(p.querySelectorAll('[data-clnk-paso]')) : [];
    o.G = { pasos: pasos.length,
            cruces: pasos.filter(x => x.getAttribute('data-clnk-paso-simbolo') === '✗').length,
            tildes: pasos.filter(x => x.getAttribute('data-clnk-paso-simbolo') === '✓').length,
            trabados: pasos.filter(x => x.getAttribute('data-clnk-paso-trabado')).length,
            conteo: txt(p.querySelector('[data-clnk-comprob-conteo]')),
            conQueHacer: p.querySelectorAll('[data-clnk-paso-quehacer]').length };
  }

  /* ══ (H) CONTRA UN PUENTE 1.4.0: NADA NUEVO Y NINGUN PEDIDO ══════════════════════════ */
  /* ⚠️ EL PANEL SE VACIA ANTES DE MEDIR, y es un arrastre de MI escena: el bloque (G) lo dejo
     dibujado y su globo de cuarentena seguia en el documento, asi que (H) contaba un globo de la
     escena anterior y se lee igual que «con 1.4.0 se dibuja algo nuevo». Lo que (H) mide es que
     la tanda NO DIBUJE nada nuevo, no que el medico no tenga un panel viejo en pantalla.
     Y con DOS equipos, para que la fila del pendiente exista y el globo PUEDA dibujarse: con uno
     solo —el autorizado— no hay fila donde vivir y el cero no probaria nada. */
  await CTRL({ reset: true, version: '1.4.0', equipos: 2 });
  try { document.getElementById('cfg-clnk-comprob').textContent = ''; } catch (e) {}
  try { window._clnkConexFirma = ''; window._clnkEqFirma = ''; } catch (e) {}
  const pedidos14 = o.pedidosComprob;
  await releer();
  await esp(600);
  {
    const c = document.getElementById('cfg-clnk-conexion');
    o.H = {
      verNum: window._clnkVerNum, es15: clnkEs15(),
      q1: c ? c.querySelectorAll('[data-clnk-q1]').length : -1,
      bloques: c ? c.querySelectorAll('[data-clnk-bloque]').length : -1,
      botonFila: vis(document.getElementById('cfg-clnk-comprob-fila')),
      globoPing: vis(document.querySelector('[data-vinfo="clnk-ping"]')),
      globoCodigo: vis(document.querySelector('[data-vinfo="clnk-codigo"]')),
      globoCuarentena: document.querySelectorAll('[data-vinfo="clnk-cuarentena"]').length,
      /* el DENOMINADOR: hay una fila de equipo pendiente, o sea un lugar donde el globo
         SE DIBUJARIA con 1.5 — sin esto el cero de arriba no prueba nada */
      filaPendiente: !!document.querySelector('#cfg-clnk-equipos [data-clnk-acc="permitir"]'),
      /* los chips de SIEMPRE siguen ahi: la tarjeta de antes no cambio */
      chips: c ? c.querySelectorAll('[data-clnk-copiar]').length : -1,
      pedidosComprob: o.pedidosComprob - pedidos14
    };
    /* y apretar el boton a mano tampoco pide la ruta: lo dice y nada mas */
    await clnkComprobar();
    await esp(400);
    o.H.pedidosTrasApretar = o.pedidosComprob - pedidos14;
    o.H.dice = txt(document.getElementById('cfg-clnk-comprob')).slice(0, 90);
  }

  /* ══ (I) EL BOTON DEL CARTEL DE «NO RESPONDE» ════════════════════════════════════════ */
  {
    await CTRL({ reset: true, version: '1.5.1' });
    await releer();
    o.I = { con15: !!document.querySelector('[data-clnk-comprob-btn="red"]') };
    /* se apunta el modulo a un puerto CERRADO: el navegador da el mismo error que si
       estuviera apagado, que es el caso del cartel */
    window.__clnkBaseTest = 'http://127.0.0.1:1';
    await clnkLeerEstado(true); await esp(1200);
    const bb = document.querySelector('[data-clnk-comprob-btn="red"]');
    o.I.enElCartel = !!bb;
    o.I.rotulo = bb ? txt(bb) : '';
    /* y el panel dice que no pudo, sin romper nada */
    if (bb) { bb.click(); await esp(1200); }
    o.I.dice = txt(document.getElementById('cfg-clnk-comprob')).slice(0, 120);
    window.__clnkBaseTest = BASE;
    await clnkLeerEstado(true); await esp(900);
  }

  /* ══ (K) LOS CUATRO GLOBOS ABREN Y NINGUNO LLEVA `title` ════════════════════════════ */
  {
    await CTRL({ reset: true, version: '1.5.1', equipos: 2 });
    /* ⚠️ LAS DOS FIRMAS ANTI-REPINTADO SE VACIAN A MANO, y sin esto este bloque mide lo que le
       dejo el bloque anterior: la tarjeta no se repinta si la firma no cambio —que es la
       decision del BLOQUE B de ECO-CONECTOR-2, y esta bien— asi que volver a una conexion que
       ya estuvo en pantalla no redibuja nada. Es un arrastre de MI escena y no de la app. */
    try { window._clnkConexFirma = ''; window._clnkEqFirma = ''; } catch (e) {}
    await releer();
    const dq = document.getElementById('cfg-clnk-det-equipos');
    if (dq) { try { dq.open = true; } catch (e) {} }
    await esp(120);
    o.K = { registro: {}, abre: {}, title: {} };
    const REG = (typeof VINFO !== 'undefined') ? VINFO : null;
    ['clnk-ping','clnk-codigo','clnk-cuarentena','clnk-puerta'].forEach(k => {
      o.K.registro[k] = !!(REG && REG[k]);
      const b = document.querySelector('[data-vinfo="' + k + '"]');
      o.K.title[k] = b ? (b.getAttribute('title') || '') : 'SIN BOTON';
      o.K.hayBoton = o.K.hayBoton || {};
      o.K.hayBoton[k] = !!b;
    });
    o.K.vinfoN = REG ? Object.keys(REG).length : -1;
    /* el de la cuarentena, en la fila de SU equipo y antes de «Permitir» */
    const bc = document.querySelector('[data-vinfo="clnk-cuarentena"]');
    o.K.cuarentenaEnFila = !!(bc && bc.closest('#cfg-clnk-equipos'));
    o.K.cuarentenaAntesDePermitir = false;
    if (bc) {
      const padre = bc.parentNode;
      const hs = Array.prototype.slice.call(padre.children);
      const ip = hs.findIndex(x => String(x.textContent || '').indexOf('Permitir') >= 0);
      o.K.cuarentenaAntesDePermitir = ip > hs.indexOf(bc) && hs.indexOf(bc) >= 0;
    }
    /* el de la puerta abre de verdad, por el gesto real */
    const bp = document.querySelector('[data-vinfo="clnk-puerta"]');
    if (bp) { bp.click(); await esp(400);
      const card = document.getElementById('vinfo-card');
      o.K.abre['clnk-puerta'] = !!(card && card.getBoundingClientRect().width > 0);
      o.K.tituloPuerta = card ? txt(card.querySelector('h4')) : '';
      o.K.cuerpoPuerta = card ? txt(card).length : 0;
      try { if (typeof vInfoCerrar === 'function') vInfoCerrar(); } catch (e) {}
      await esp(200);
    }
  }

  /* ══ (L) CERO PEDIDOS AUTOMATICOS: se espera y nadie pide la ruta ═══════════════════ */
  {
    const antes = o.pedidosComprob;
    await esp(9000);              /* dos vueltas del sondeo de 4 s */
    o.L = { pedidosEnNueveSegundos: o.pedidosComprob - antes };
  }
  /* ══ (J) SIN TOKEN: 401 Y EL PANEL LO DICE ═════════════════════════════════════════ */
  {
    await CTRL({ reset: true, version: '1.5.1', tokenInvalido: true });
    await releer();
    const b = document.getElementById('cfg-clnk-comprob-btn');
    if (b) { b.click(); await esp(1200); }
    o.J = { dice: txt(document.getElementById('cfg-clnk-comprob')).slice(0, 130),
            nombraVincular: txt(document.getElementById('cfg-clnk-comprob')).indexOf('vincular') >= 0 };
  }


  o.paso = 'fin';
  return o;
})()
