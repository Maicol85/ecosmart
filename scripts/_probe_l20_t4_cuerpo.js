/* Cuerpo de _probe_l20_t4.mjs - LOTE 20 TAREA 4: los textos del LARS.
   Archivo aparte: los acentos graves son codigo y no sobreviven a un template literal. */
(async () => {
  const o = { err: [] };
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);
  const jpg = new Uint8Array([255,216,255,217]);
  const R2D = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 };
  const mk = (n,c) => ({ nombre:n, cuadros:(c||1),
    d:{ frags: Array.from({length:(c||1)}, () => jpg), cols:600, filas:500, msCuadro:40, regiones:[R2D] } });
  /* El pintor dibuja los contornos confirmados, asi que un trazo sin puntos lo revienta: la
     primera medicion dio «reading 'x'» y no era del producto. */
  const PT = [{x:10,y:10},{x:60,y:10},{x:60,y:60},{x:10,y:60}];
  const sin = t => String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();

  o.temaReal = document.documentElement.classList.contains('light-mode') ? 'dia' : 'noche';

  /* ══ (A) LOS TRES PASOS: su rotulo, su titulo y su momento ════════════════════════════════ */
  o.pasos = (typeof _LARS_PASOS !== 'undefined')
    ? _LARS_PASOS.map(P => ({ k:P.k, rot:P.rot, tit:P.tit, cuando: P.cuando || '',
        largoCuando: (P.cuando||'').length })) : 'sin _LARS_PASOS';
  /* El rotulo que confundia: «apertura mitral» NO puede estar en el paso 3. */
  o.aperturaMitral = (typeof _LARS_PASOS !== 'undefined') ? {
    enElTitulo3: sin(_LARS_PASOS[2].tit).indexOf('apertura mitral') >= 0,
    enAlgunTitulo: _LARS_PASOS.some(P => sin(P.tit).indexOf('apertura mitral') >= 0),
    /* Y el paso 2 -la maxima- SI nombra la apertura de la mitral, que es donde la fuente la pone. */
    maximaNombraLaApertura: sin(_LARS_PASOS[1].cuando||'').indexOf('mitral se abre') >= 0
  } : null;
  /* Las tres palabras clave que el pedido manda, cada una en su paso. */
  o.momentos = (typeof _LARS_PASOS !== 'undefined') ? {
    min: { masChica: sin(_LARS_PASOS[0].cuando).indexOf('mas chica') >= 0,
           finDiastole: sin(_LARS_PASOS[0].cuando).indexOf('final de la diastole') >= 0,
           mitralCerrada: sin(_LARS_PASOS[0].cuando).indexOf('recien cerrada') >= 0,
           qrs: sin(_LARS_PASOS[0].cuando).indexOf('qrs') >= 0 },
    max: { masGrande: sin(_LARS_PASOS[1].cuando).indexOf('mas grande') >= 0,
           mitralSeAbre: sin(_LARS_PASOS[1].cuando).indexOf('mitral se abre') >= 0,
           ondaT: sin(_LARS_PASOS[1].cuando).indexOf('onda t') >= 0,
           declarado: sin(_LARS_PASOS[1].cuando).indexOf('criterio de la aplicacion') >= 0 },
    preA: { antesDeContraerse: sin(_LARS_PASOS[2].cuando).indexOf('antes de que la auricula se contraiga') >= 0,
            ondaA: sin(_LARS_PASOS[2].cuando).indexOf('onda a del flujo mitral') >= 0,
            ondaP: sin(_LARS_PASOS[2].cuando).indexOf('onda p') >= 0,
            soloOrienta: sin(_LARS_PASOS[2].cuando).indexOf('solo orienta') >= 0 }
  } : null;
  /* Y ninguno nombra una guia ni un folio: eso vive en el globo y en FUENTES.md. */
  o.sinGuiaEnElPanel = (typeof _LARS_PASOS !== 'undefined') ? {
    hits: _LARS_PASOS.filter(P => /badano|folio|eur heart|19:591|hoja \d/i.test(String(P.cuando||'') + ' ' + String(P.tit||''))).map(P => P.k)
  } : null;

  /* ══ (B) EL GLOBO: la fuente con su autor y su anio, y las tres frases derivadas ══════════ */
  o.globo = (typeof _LARS_NOTAS !== 'undefined') ? {
    n: _LARS_NOTAS.length,
    citaBadano: _LARS_NOTAS.filter(t => /Badano 2018/.test(t)).length,
    perfilDeFlujo: _LARS_NOTAS.filter(t => /flujo de la v[áa]lvula mitral/i.test(t)).length,
    estimacionAproximada: _LARS_NOTAS.filter(t => /estimaci[óo]n aproximada/i.test(t)).length,
    /* Las tres derivadas: el momento de cada paso, leido de _LARS_PASOS. */
    derivadas: (typeof _LARS_PASOS !== 'undefined')
      ? _LARS_PASOS.filter(P => P.cuando && _LARS_NOTAS.indexOf(P.rot + ': ' + P.cuando) >= 0).length : null,
    /* Y ninguna de las VIEJAS sigue: eran las que decian lo mismo con otras palabras. */
    viejaMinima: _LARS_NOTAS.filter(t => /^Momento de la AI m[íi]nima/.test(t)).length,
    viejaMaxima: _LARS_NOTAS.filter(t => /^Momento de la AI m[áa]xima/.test(t)).length,
    viejaPreA: _LARS_NOTAS.filter(t => /^La pre-contracci[óo]n es el punto/.test(t)).length,
    /* Sin folio en la app: la regla fija de esta casa. */
    conFolio: _LARS_NOTAS.filter(t => /folio|hoja \d|19:591|591-600/i.test(t))
                         .map(t => t.slice(0, 60))
  } : null;

  /* ══ (C) EL PANEL, EN PANTALLA: la orden del paso ═════════════════════════════════════════ */
  try { _cineAbrir([mk('L1.dcm', 10)], 'bib'); } catch (e) { o.err.push('abrir: '+e.message); }
  await esp(420);
  try { $('cine-medir').click(); } catch (e) {}
  await esp(200);
  try { localStorage.setItem('ett_deformacion','1'); } catch (e) {}
  try { medHerramienta('lars'); } catch (e) { o.err.push('lars: '+e.message); }
  await esp(320);
  o.enPantalla = (function () {
    const pg = document.querySelector('[id$="cine-med-barra"]') || $('cine-med-barra');
    const t = pg ? (pg.textContent || '') : '';
    const r = { hayPanel: !!pg, largo: t.length,
      herr: (typeof _medHerr !== 'undefined') ? _medHerr : null,
      haySesion: (typeof _lars !== 'undefined') ? !!_lars : null };
    if (!t) return r;
    const P = _LARS_PASOS[0];
    r.tituloPaso1 = t.indexOf(P.tit) >= 0;
    r.momentoPaso1 = t.indexOf(P.cuando) >= 0;
    r.comoHacerlo = sin(t).indexOf('buscá ese cuadro'.normalize('NFD').replace(/[̀-ͯ]/g,'')) >= 0
                 || sin(t).indexOf('busca ese cuadro') >= 0;
    r.trazarDeNuevo = sin(t).indexOf('traza el contorno de la ai de nuevo') >= 0;
    r.nombraConfirmar = t.indexOf('Confirmar ' + P.rot) >= 0;
    r.flechas = t.indexOf('← →') >= 0;
    /* El boton sigue diciendo lo que decia. */
    const b = document.querySelector('[id$="cine-lars-conf"]');
    r.boton = b ? (b.textContent||'').trim() : null;
    /* Y el panel NO nombra ninguna guia ni folio. */
    r.guiaEnPantalla = /badano|folio|eur heart|hoja \d/i.test(t);
    r.globoPresente = !!document.querySelector('[data-med-info="lars-metodo"]');
    return r;
  })();
  /* El paso 2 y el 3, avanzando con el dueño del paso. */
  o.pasosEnPantalla = [];
  for (let i = 0; i < 3; i++) {
    try { if (_lars) _lars.paso = i; medHerramienta('lars'); } catch (e) {}
    await esp(220);
    const pg = document.querySelector('[id$="cine-med-barra"]');
    const t = pg ? (pg.textContent || '') : '';
    o.pasosEnPantalla.push({ paso: i, titulo: t.indexOf(_LARS_PASOS[i].tit) >= 0,
      momento: t.indexOf(_LARS_PASOS[i].cuando) >= 0,
      confirmar: t.indexOf('Confirmar ' + _LARS_PASOS[i].rot) >= 0 });
  }

  /* ══ (D) EL AVISO DE ORDEN ESPERADO SIGUE EN PIE, y el calculo no se movio ════════════════ */
  o.ordenSigueEnPie = (function () {
    try {
      /* Minima 10 cm, pre-contraccion 9 cm -por debajo de la minima, o sea el orden del medico- y
         maxima 14: el aviso tiene que salir. El calculo es el dueño y no se toco. */
      _lars = { paso:3, pendiente:null, ocultar:false, avisoCuadro:false, avisoImagen:false,
        trazos: { min:{ bordeCm:10, imagen:'L1.dcm', loop:0, cuadro:0, pts:PT },
                  max:{ bordeCm:14, imagen:'L1.dcm', loop:0, cuadro:1, pts:PT },
                  preA:{ bordeCm:9,  imagen:'L1.dcm', loop:0, cuadro:2, pts:PT } } };
      const R = _larsCalcular();
      medHerramienta('lars');
      const pg = document.querySelector('[id$="cine-med-barra"]');
      const t = pg ? (pg.textContent || '') : '';
      return { ordenOk: R ? R.ordenOk : null, res: R ? Math.round(R.res*10)/10 : null,
        avisoEnPantalla: sin(t).indexOf('no estan en el orden esperado') >= 0,
        nombraLaRegla: t.indexOf('mínima < pre-contracción < máxima') >= 0 };
    } catch (e) { return 'ERR ' + e.message; }
  })();
  /* Y con el orden BIEN el aviso no sale: el control negativo. */
  o.ordenBien = (function () {
    try {
      _lars = { paso:3, pendiente:null, ocultar:false, avisoCuadro:false, avisoImagen:false,
        trazos: { min:{ bordeCm:10, imagen:'L1.dcm', loop:0, cuadro:0, pts:PT },
                  max:{ bordeCm:14, imagen:'L1.dcm', loop:0, cuadro:1, pts:PT },
                  preA:{ bordeCm:12, imagen:'L1.dcm', loop:0, cuadro:2, pts:PT } } };
      const R = _larsCalcular();
      medHerramienta('lars');
      const pg = document.querySelector('[id$="cine-med-barra"]');
      const t = pg ? (pg.textContent || '') : '';
      return { ordenOk: R ? R.ordenOk : null, res: R ? Math.round(R.res*10)/10 : null,
        cond: R ? Math.round(R.cond*10)/10 : null, ctr: R ? Math.round(R.ctr*10)/10 : null,
        avisoEnPantalla: sin(t).indexOf('no estan en el orden esperado') >= 0 };
    } catch (e) { return 'ERR ' + e.message; }
  })();
  return o;
})()
