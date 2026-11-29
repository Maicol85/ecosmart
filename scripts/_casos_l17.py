#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Inserta los casos del LOTE 17 en scripts/test_clinico.mjs, con guardian.

GUARDIAN (la trampa que esta casa pago mas de cuarenta tandas seguidas): el cuerpo de un caso
es un TEMPLATE LITERAL, asi que un acento grave adentro lo cierra antes de tiempo — y cuando lo
que queda es JS valido, `node --check` NO lo ve. Este script CUENTA los acentos graves del
cuerpo de cada caso y ABORTA antes de escribir si encuentra alguno. Tambien aborta si la COLA
del runner no queda despues del ultimo caso (la leccion de PR6) o si el conteo de casos no sube
exactamente en los que se agregan (la leccion del marcador de PANT-20).
"""
import io, re, sys, subprocess

RUNNER = 'scripts/test_clinico.mjs'
BT = chr(96)

CASOS = []

def caso(cid, titulo, cuerpo):
    CASOS.append((cid, titulo, cuerpo))

# ──────────────────────────────────────────────────────────────────────────────────────────────
caso('TC-1097',
 'Lote 17 (TAREA 1a): el trazado del Simpson guarda SU cineloop y SU cuadro, y el pintor lo '
 'filtra con el dueno unico del Lote 16 -- el contorno de una ventana ya NO se dibuja sobre la '
 'imagen de la otra, con su denominador, y los resultados no se mueven',
"""
  return (async () => {
    const ex = []; const esp = ms => new Promise(r => setTimeout(r, ms));
    const aOrig = window.alert; window.alert = () => {};
    try {
      /* DENOMINADOR: contra el arbol anterior el trazado NO guardaba cuadro, asi que este caso
         tiene que caer por CONDICION y no por excepcion. */
      if (typeof _simpAceptar !== 'function' || typeof _medTrazoAqui !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae _simpAceptar y _medTrazoAqui', false, 'falta una']] };

      const jpg = new Uint8Array([255,216,255,217]);
      const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
      const mk = n => ({ nombre:n, cuadros:8, d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:REG } });
      __t.limpiar(); imgVaciar();
      localStorage.setItem('cfg-guardar-imagenes','0');
      _cineAbrir([mk('A4C-fix'), mk('A2C-fix')]);
      await esp(420);
      if (!_medOn) document.getElementById('cine-medir').click();
      await esp(320);
      __t.herr('cine-med-simp');
      await esp(300);

      const trazar = async pts => {
        const cv = document.getElementById('cine-med');
        if (!cv) return false;
        const ac = (x,y) => { const r = cv.getBoundingClientRect();
          return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
        cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
        for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
        document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
        await esp(150); return true;
      };
      const tri = (W) => { const p=[],cx=300,yb=235,H=200,x0=cx-W/2,x1=cx+W/2,ya=yb-H;
        const n1=Math.ceil(Math.hypot(W/2,H)/12);
        for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
        for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
        return p; };
      const listo = () => document.querySelector('[data-simp-listo]');
      const tinta = () => { const cv=document.getElementById('cine-med');
        if (!cv || !cv.width) return -1;
        const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let n=0;
        for (let i=3;i<d.length;i+=4) if (d[i]>8) n++; return n; };

      /* ── (A) El par de la primera ventana, en el cineloop 0 ── */
      await trazar(tri(200)); if (listo()) listo().click(); await esp(190);
      await trazar(tri(120)); if (listo()) listo().click(); await esp(210);
      const t0 = tinta();
      ex.push(['(A1) DENOMINADOR: el contorno confirmado SI se dibuja sobre su propia imagen',
        t0 > 500, 'tinta=' + t0]);
      const P0 = _simp && _simp.pares && _simp.pares[0];
      ex.push(['(A2) cada trazado guarda el cineloop y el cuadro donde se hizo',
        !!(P0 && P0.d && P0.d.cuadro != null && P0.d.loop != null &&
           P0.s && P0.s.cuadro != null && P0.s.loop != null),
        JSON.stringify(P0 ? { dL:P0.d&&P0.d.loop, dC:P0.d&&P0.d.cuadro, sL:P0.s&&P0.s.loop, sC:P0.s&&P0.s.cuadro } : null)]);
      const fil0 = _simpFilasVivas().map(f => f.rot + '=' + f.m.fevi.toFixed(1));

      /* ── (B) Se cambia de imagen: el contorno NO puede dibujarse ahi ── */
      cineLoop(1);
      await esp(480);
      const t1 = tinta();
      ex.push(['(B1) al cambiar de imagen el contorno de la otra ventana NO se dibuja',
        t1 === 0, 'tinta=' + t1 + ' loop=' + (_cineDatos ? _cineDatos.i : '?')]);
      ex.push(['(B2) y el dueno unico lo dice: el trazado no es de este cineloop',
        !!(P0 && P0.d && _medTrazoAqui(P0.d) === false),
        'aqui=' + (P0 && P0.d ? String(_medTrazoAqui(P0.d)) : 'sin trazo')]);
      ex.push(['(B3) los resultados NO se movieron: esconder un dibujo no cambia un calculo',
        _simpFilasVivas().map(f => f.rot + '=' + f.m.fevi.toFixed(1)).join('|') === fil0.join('|'),
        'antes=' + fil0.join('|') + ' ahora=' + _simpFilasVivas().map(f => f.rot + '=' + f.m.fevi.toFixed(1)).join('|')]);

      /* ── (C) La segunda ventana en SU imagen: se dibuja, y la primera sigue sin dibujarse ── */
      if (typeof medSimpsonUniVentana === 'function') medSimpsonUniVentana('a2c');
      await esp(240);
      await trazar(tri(180)); if (listo()) listo().click(); await esp(190);
      await trazar(tri(126)); if (listo()) listo().click(); await esp(230);
      const t2 = tinta();
      ex.push(['(C1) la ventana de ESTA imagen si se dibuja', t2 > 500, 'tinta=' + t2]);
      const fil1 = _simpFilasVivas().map(f => f.rot);
      ex.push(['(C2) la tabla publica las DOS ventanas y el biplano',
        fil1.length === 3 && fil1.indexOf('Biplano') >= 0, JSON.stringify(fil1)]);
      cineLoop(1);
      await esp(480);
      const t3 = tinta();
      ex.push(['(C3) y volviendo a la primera imagen, el contorno de la segunda tampoco se dibuja',
        t3 === 0, 'tinta=' + t3]);

      /* ── (D) La leyenda del cambio de imagen describe lo que de verdad pasa ── */
      const bar = document.getElementById('cine-med-barra');
      const txt = bar ? (bar.textContent || '') : '';
      ex.push(['(D1) la leyenda ya no promete que los confirmados siguen DIBUJADOS en cualquier imagen',
        txt.indexOf('los trazados confirmados siguen ahi') < 0 &&
        txt.indexOf('los trazados confirmados siguen ah') < 0,
        txt.slice(0, 160)]);
      return { extra: ex };
    } finally { window.alert = aOrig; try { cineCerrar(); } catch (e) {} }
  })();
""")

# ──────────────────────────────────────────────────────────────────────────────────────────────
caso('TC-1098',
 'Lote 17 (TAREA 1b): _simpIrARanura es el dueno unico de «ir a la ranura i con la fase que '
 'esa ranura necesita», y volver a mirar una ventana ya hecha NO deja la fase de la otra -- la '
 'sistole no aterriza en el casillero equivocado y una fase confirmada no se pisa en silencio',
"""
  return (async () => {
    const ex = []; const esp = ms => new Promise(r => setTimeout(r, ms));
    const aOrig = window.alert; const avisos = [];
    window.alert = m => { avisos.push(String(m)); };
    try {
      if (typeof _simpIrARanura !== 'function' || typeof medSimpsonUniVentana !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae _simpIrARanura', false, 'falta']] };

      const jpg = new Uint8Array([255,216,255,217]);
      const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
      const mk = n => ({ nombre:n, cuadros:8, d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:REG } });
      __t.limpiar(); imgVaciar();
      localStorage.setItem('cfg-guardar-imagenes','0');
      _cineAbrir([mk('A2C-fix'), mk('A4C-fix')]);
      await esp(420);
      if (!_medOn) document.getElementById('cine-medir').click();
      await esp(320);
      __t.herr('cine-med-simp');
      await esp(300);

      const trazar = async pts => {
        const cv = document.getElementById('cine-med'); if (!cv) return false;
        const ac = (x,y) => { const r = cv.getBoundingClientRect();
          return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
        cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
        for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
        document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
        await esp(150); return true;
      };
      const tri = (W) => { const p=[],cx=300,yb=235,H=200,x0=cx-W/2,x1=cx+W/2,ya=yb-H;
        const n1=Math.ceil(Math.hypot(W/2,H)/12);
        for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
        for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
        return p; };
      const listo = () => document.querySelector('[data-simp-listo]');
      /* /!\ SE MIDE POR VENTANA Y NO POR INDICE DE RANURA, y la primera version de este caso lo
         hacia al reves y se contaminaba a si misma: un bloque que llamaba a _simpIrARanura(1)
         antes de trazar movia el puntero, asi que el A2C quedaba declarado en la ranura 1 y las
         condiciones median la 0 -- vacia-. Lo que importa es el par de la VENTANA, no el numero
         del casillero donde cayo. */
      const ran = k => { try { return _simp.nombres.indexOf(k); } catch (e) { return -1; } };
      const dk = k => { const i = ran(k); if (i < 0) return { d:null, s:null, ranura:-1 };
        const P = _simp.pares[i];
        return { d: P.d ? +P.d.diamCm[0].toFixed(3) : null,
                 s: P.s ? +P.s.diamCm[0].toFixed(3) : null, ranura: i }; };

      /* ── (B) El A2C completo en SU ranura ── */
      medSimpsonUniVentana('a2c');
      await esp(240);
      await trazar(tri(180)); if (listo()) listo().click(); await esp(190);
      await trazar(tri(126)); if (listo()) listo().click(); await esp(210);
      const a2c0 = dk('a2c');
      ex.push(['(B1) DENOMINADOR: el par del A2C quedo completo',
        a2c0.d != null && a2c0.s != null, JSON.stringify(a2c0)]);
      const fevi0 = _simpFilasVivas().map(f => f.rot + '=' + f.m.fevi.toFixed(1)).join('|');

      /* ── (C) El A4C en el otro cineloop, con SU diastole hecha ── */
      cineLoop(1); await esp(480);
      medSimpsonUniVentana('a4c'); await esp(240);
      await trazar(tri(200)); if (listo()) listo().click(); await esp(200);
      const a4c0 = dk('a4c');
      ex.push(['(C1) DENOMINADOR: el A4C quedo con la diastole y sin la sistole',
        a4c0.d != null && a4c0.s == null, JSON.stringify(a4c0)]);
      ex.push(['(C2) y la fase que toca es la SISTOLE', _simp.fase === 's', 'fase=' + _simp.fase]);

      /* ── (D) EL GESTO QUE LO ROMPIA: volver a mirar la ventana ya hecha ── */
      medSimpsonUniVentana('a2c');
      await esp(250);
      ex.push(['(D1) el puntero quedo en la ranura DEL A2C, cualquiera sea su numero',
        _simp.vista === ran('a2c'), 'vista=' + _simp.vista + ' ranuraA2C=' + ran('a2c')]);
      ex.push(['(D2) y la fase se RECALCULO para esa ranura: con el par completo, no es la sistole',
        _simp.fase === 'd', 'fase=' + _simp.fase]);

      /* ── (E) Trazar ahi NO pisa el par terminado: se frena y se explica ── */
      const nAv = avisos.length;
      await trazar(tri(120)); if (listo()) listo().click(); await esp(240);
      const a2c1 = dk('a2c');
      ex.push(['(E1) la sistole del A2C quedo INTACTA: una fase confirmada no se pisa en silencio',
        a2c1.s === a2c0.s && a2c1.d === a2c0.d, 'antes=' + JSON.stringify(a2c0) + ' ahora=' + JSON.stringify(a2c1)]);
      ex.push(['(E2) y el A2C conserva su FEVI, o sea la medicion no se corrompio',
        _simpFilasVivas().map(f => f.rot + '=' + f.m.fevi.toFixed(1)).join('|').indexOf(fevi0.split('|')[0]) >= 0,
        'antes=' + fevi0 + ' ahora=' + _simpFilasVivas().map(f => f.rot + '=' + f.m.fevi.toFixed(1)).join('|')]);
      ex.push(['(E3) la app lo EXPLICA en vez de no hacer nada', avisos.length > nAv,
        JSON.stringify(avisos.slice(nAv).map(x => x.slice(0, 70)))]);
      const a4c1 = dk('a4c');
      ex.push(['(E4) y la otra ventana no se toco: el A4C sigue con su diastole y sin sistole',
        a4c1.d === a4c0.d && a4c1.s == null, JSON.stringify(a4c1)]);

      /* ── (F) Rehacer SI reemplaza: pone la fase en null antes de dejarla en curso ── */
      if (typeof medSimpsonRehacer === 'function') {
        _simpIrARanura(ran('a2c'));
        medSimpsonRehacer('s');
        await esp(200);
        ex.push(['(F1) rehacer deja la fase libre y en curso',
          dk('a2c').s == null && _simp.fase === 's',
          'fase=' + _simp.fase + ' s=' + String(dk('a2c').s)]);
        await trazar(tri(130)); if (listo()) listo().click(); await esp(230);
        ex.push(['(F2) y ahi el contorno nuevo SI entra', dk('a2c').s != null, JSON.stringify(dk('a2c'))]);
        ex.push(['(F3) sin tocar la diastole de esa ventana', dk('a2c').d === a2c0.d,
          'd=' + String(dk('a2c').d) + ' esperado=' + String(a2c0.d)]);
      }

      /* ── (G) El dueno unico, probado DIRECTO. VA AL FINAL a proposito: mueve el puntero, y
         puesto arriba contaminaba la escena de todos los bloques de abajo. ── */
      _simpIrARanura(ran('a4c'));
      ex.push(['(G1) sobre la ranura del A4C -diastole hecha, sistole no- la fase que toca es la sistole',
        _simp.fase === 's', 'fase=' + _simp.fase]);
      _simpIrARanura(ran('a2c'));
      ex.push(['(G2) y sobre una ranura con el par completo, la diastole',
        _simp.fase === 'd', 'fase=' + _simp.fase]);
      return { extra: ex };
    } finally { window.alert = aOrig; try { cineCerrar(); } catch (e) {} }
  })();
""")

# ──────────────────────────────────────────────────────────────────────────────────────────────
caso('TC-1099',
 'Lote 17 (TAREA 2): el Simpson vive en el panel de la DERECHA -- la tabla y el resultado en la '
 'ranura de la columna, el selector de ventana ARRIBA de los dos pasos y ninguno abajo, el '
 'orden ventana-pasos-tabla-botones, y «Nuevo estudio» lo deja vacio',
"""
  return (async () => {
    const ex = []; const esp = ms => new Promise(r => setTimeout(r, ms));
    const aOrig = window.alert; window.alert = () => {};
    try {
      const jpg = new Uint8Array([255,216,255,217]);
      const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
      __t.limpiar(); imgVaciar();
      localStorage.setItem('cfg-guardar-imagenes','0');
      _cineAbrir([{ nombre:'A4C-fix', cuadros:8,
        d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:REG } }]);
      await esp(420);
      if (!_medOn) document.getElementById('cine-medir').click();
      await esp(320);
      __t.herr('cine-med-simp');
      await esp(320);

      const padre = id => { const n = document.getElementById(id);
        return n && n.parentElement ? (n.parentElement.id || '') : null; };

      /* ── (A) Donde vive cada pieza ── */
      ex.push(['(A1) la tabla del Simpson vive en la ranura de la columna derecha',
        padre('cine-simp-uni') === 'cine-der-slot', 'padre=' + padre('cine-simp-uni')]);
      ex.push(['(A2) y el resultado tambien',
        padre('cine-biplano') === 'cine-der-slot', 'padre=' + padre('cine-biplano')]);
      const uni = document.getElementById('cine-simp-uni');
      ex.push(['(A3) con la clase que le da el ancho de la columna',
        !!(uni && uni.classList.contains('cine-simp-enpanel')),
        uni ? uni.className : 'sin nodo']);

      /* ── (B) El selector de ventana, arriba de los dos pasos y en ningun otro lado ── */
      const sels = Array.from(document.querySelectorAll('[data-simpuni-vista]'));
      ex.push(['(B1) hay DOS botones de ventana, uno por apical', sels.length === 2,
        'n=' + sels.length]);
      ex.push(['(B2) y los dos viven en el panel guia de la vista, no en el de abajo',
        sels.length === 2 && sels.every(b => { const c = b.closest('[id]');
          return c && c.id === 'cine-med-barra'; }),
        JSON.stringify(sels.map(b => { const c = b.closest('[id]'); return c ? c.id : null; }))]);
      ex.push(['(B3) CERO quedan en el panel de abajo',
        !!uni && uni.querySelectorAll('[data-simpuni-vista]').length === 0,
        'n=' + (uni ? uni.querySelectorAll('[data-simpuni-vista]').length : '?')]);
      const bar = document.getElementById('cine-med-barra');
      const h = bar ? bar.innerHTML : '';
      const iSel = h.indexOf('data-simpuni-vista'), iPaso = h.indexOf('data-simp-paso'),
            iListo = h.indexOf('data-simp-listo');
      ex.push(['(B4) el orden del panel es ventana, pasos y Listo',
        iSel > -1 && iPaso > -1 && iListo > -1 && iSel < iPaso && iPaso < iListo,
        'sel=' + iSel + ' paso=' + iPaso + ' listo=' + iListo]);
      ex.push(['(B5) los dos se tocan en 44 px',
        sels.length === 2 && sels.every(b => Math.round(b.getBoundingClientRect().height) >= 44),
        JSON.stringify(sels.map(b => Math.round(b.getBoundingClientRect().height)))]);

      /* ── (C) El selector funciona con el oyente delegado ── */
      const vent = () => { const d = _simpDestino();
        return d ? _vCon(d.V, () => _simpNombre(d.i)) : null; };
      const v0 = vent();
      sels.filter(b => b.getAttribute('data-simpuni-vista') === 'a2c')[0].click();
      await esp(250);
      const v1 = vent();
      ex.push(['(C1) tocar el boton mueve la ventana, con el oyente delegado',
        v0 === 'a4c' && v1 === 'a2c', 'antes=' + String(v0) + ' despues=' + String(v1)]);

      /* ── (D) La tabla se arma en ESE panel mientras se mide ── */
      const trazar = async pts => {
        const cv = document.getElementById('cine-med'); if (!cv) return false;
        const ac = (x,y) => { const r = cv.getBoundingClientRect();
          return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
        cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
        for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
        document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
        await esp(150); return true;
      };
      const tri = (W) => { const p=[],cx=300,yb=235,H=200,x0=cx-W/2,x1=cx+W/2,ya=yb-H;
        const n1=Math.ceil(Math.hypot(W/2,H)/12);
        for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
        for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
        return p; };
      const listo = () => document.querySelector('[data-simp-listo]');
      await trazar(tri(200)); if (listo()) listo().click(); await esp(190);
      ex.push(['(D1) con la diastole hecha la tabla ya publica el parcial, en ese panel',
        !!uni && uni.style.display !== 'none' && (uni.textContent || '').indexOf('parcial') > -1,
        (uni ? (uni.textContent || '').slice(0, 120) : 'sin nodo')]);
      await trazar(tri(120)); if (listo()) listo().click(); await esp(230);
      ex.push(['(D2) y con el par completo la fila deja de ser parcial',
        !!uni && (uni.textContent || '').indexOf('parcial') < 0,
        (uni ? (uni.textContent || '').slice(0, 140) : 'sin nodo')]);
      const bots = uni ? Array.from(uni.querySelectorAll('button')).map(b => b.id).filter(Boolean) : [];
      ex.push(['(D3) los cuatro botones del pedido viven debajo de la tabla, en el panel',
        ['cine-simp-reset-u','cine-simp-bib-u','cine-simp-limpiar-u','cine-simp-pdf-u']
          .every(i2 => bots.indexOf(i2) >= 0), JSON.stringify(bots)]);
      const iT = uni ? uni.innerHTML.indexOf('<table') : -1;
      const iB = uni ? uni.innerHTML.indexOf('cine-simp-reset-u') : -1;
      ex.push(['(D4) y la tabla va ANTES que los botones', iT > -1 && iB > -1 && iT < iB,
        'tabla=' + iT + ' botones=' + iB]);
      ex.push(['(D5) con el globo de notas de metodo adentro',
        !!uni && uni.querySelectorAll('[data-med-info]').length >= 1,
        'n=' + (uni ? uni.querySelectorAll('[data-med-info]').length : '?')]);

      /* ── (E) El bloque de calculados conserva su ancla al nivel del modal ── */
      ex.push(['(E1) el ancla de los calculados no se rompio: no quedo colgado del panel',
        ['cine-calc-slot','cine-modal','cine-der-slot'].indexOf(padre('cine-calc')) >= 0,
        'padre=' + padre('cine-calc')]);

      /* ── (F) «Nuevo estudio» lo deja vacio ── */
      cineCerrar(); await esp(300);
      limpiarCampos(true); await esp(420);
      const uni2 = document.getElementById('cine-simp-uni');
      ex.push(['(F1) despues de «Nuevo estudio» el panel queda escondido',
        !!uni2 && uni2.style.display === 'none', uni2 ? ('display=' + uni2.style.display) : 'sin nodo']);
      ex.push(['(F2) y sin una sola palabra del paciente anterior',
        !!uni2 && (uni2.textContent || '').trim() === '',
        uni2 ? (uni2.textContent || '').slice(0, 100) : 'sin nodo']);
      return { extra: ex };
    } finally { window.alert = aOrig; try { cineCerrar(); } catch (e) {} }
  })();
""")

# ──────────────────────────────────────────────────────────────────────────────────────────────
caso('TC-1100',
 'Lote 17 (TAREA 3, PARADA): las filas del Simpson NO llevan circulo, porque la app no tiene '
 'ningun campo especifico del A4C -- los cuatro son genericos y fevi_met dice «Simpson '
 'biplano» -- y el aviso «no se integra al informe» sigue siendo verdadero',
"""
  return (async () => {
    const ex = []; const esp = ms => new Promise(r => setTimeout(r, ms));
    try {
      if (typeof _medAppCampo !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae _medAppCampo', false, 'falta']] };
      const g = id => document.getElementById(id);

      /* ── (A) El inventario que disparo la salvaguarda, medido sobre el formulario ── */
      const rot = id => { const e = g(id); if (!e) return null;
        try { const fg = e.closest('.fg'); const lb = fg ? fg.querySelector('label') : null;
          return lb ? (lb.textContent || '').trim().replace(/\\s+/g, ' ') : null; } catch (x) { return null; } };
      ex.push(['(A1) los cuatro campos de volumen y FEVI del VI existen y son GENERICOS',
        ['vdfvi','vsfvi','vol_lat','fevi'].every(i2 => !!g(i2)),
        JSON.stringify(['vdfvi','vsfvi','vol_lat','fevi'].map(i2 => i2 + ':' + String(rot(i2))))]);
      const met = g('fevi_met');
      const opc = met ? Array.from(met.options).map(x => x.value || x.text) : [];
      ex.push(['(A2) y el selector de metodo ofrece «Simpson biplano», sin ninguna opcion monoplanar',
        opc.indexOf('Simpson biplano') >= 0 &&
        opc.filter(x => String(x).toLowerCase().indexOf('monoplan') >= 0).length === 0,
        JSON.stringify(opc)]);
      const porVent = Array.from(document.querySelectorAll('input[id], select[id], textarea[id]'))
        .map(e => e.id).filter(i2 => /a4c|a2c|monoplan|biplan/i.test(i2));
      ex.push(['(A3) y NINGUN control del formulario nombra una ventana apical',
        porVent.length === 0, JSON.stringify(porVent)]);

      /* ── (B) Por eso no hay par visor-app para las filas del VI ── */
      ex.push(['(B1) ninguna clave del Simpson tiene campo de la app emparejado',
        ['vi.vfd','vi.vfs','vi.vey','vi.fevi','simp.vfd','simp.fevi']
          .every(k => _medAppCampo(k) == null),
        JSON.stringify(['vi.vfd','vi.vfs','vi.vey','vi.fevi','simp.vfd','simp.fevi']
          .map(k => k + '->' + String(_medAppCampo(k))))]);
      ex.push(['(B2) y por lo tanto el circulo se declara inexistente para ellas',
        typeof _medCircEstado === 'function' && _medCircEstado('vi.fevi', 58) === null,
        'estado=' + JSON.stringify(typeof _medCircEstado === 'function' ? _medCircEstado('vi.fevi', 58) : 'sin fn')]);

      /* ── (C) El aviso del monoplanar sigue siendo VERDADERO ── */
      const jpg = new Uint8Array([255,216,255,217]);
      const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
      __t.limpiar(); imgVaciar();
      localStorage.setItem('cfg-guardar-imagenes','0');
      _cineAbrir([{ nombre:'A4C-fix', cuadros:8,
        d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:REG } }]);
      await esp(420);
      if (!_medOn) document.getElementById('cine-medir').click();
      await esp(320);
      __t.herr('cine-med-simp');
      await esp(300);
      const trazar = async pts => {
        const cv = document.getElementById('cine-med'); if (!cv) return false;
        const ac = (x,y) => { const r = cv.getBoundingClientRect();
          return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
        cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
        for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
        document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
        await esp(150); return true;
      };
      const tri = (W) => { const p=[],cx=300,yb=235,H=200,x0=cx-W/2,x1=cx+W/2,ya=yb-H;
        const n1=Math.ceil(Math.hypot(W/2,H)/12);
        for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
        for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
        return p; };
      const listo = () => document.querySelector('[data-simp-listo]');
      const fevi0 = (g('fevi') || {}).value || '';
      await trazar(tri(200)); if (listo()) listo().click(); await esp(190);
      await trazar(tri(120)); if (listo()) listo().click(); await esp(240);
      const uni = document.getElementById('cine-simp-uni');
      ex.push(['(C1) DENOMINADOR: la tabla del Simpson tiene su fila monoplanar',
        !!uni && _simpFilasVivas().length >= 1, 'filas=' + _simpFilasVivas().length]);
      ex.push(['(C2) la tabla del Simpson no dibuja NINGUN circulo',
        !!uni && uni.querySelectorAll('[data-med-circ]').length === 0,
        'n=' + (uni ? uni.querySelectorAll('[data-med-circ]').length : '?')]);
      ex.push(['(C3) y el aviso sigue diciendo que un monoplanar no se integra',
        !!uni && (uni.textContent || '').indexOf('No se integra al informe') > -1,
        (uni ? (uni.textContent || '').slice(0, 180) : 'sin nodo')]);
      ex.push(['(C4) medir NO escribio la FEVI del informe',
        ((g('fevi') || {}).value || '') === fevi0,
        'antes=' + fevi0 + ' ahora=' + ((g('fevi') || {}).value || '')]);
      return { extra: ex };
    } finally { try { cineCerrar(); } catch (e) {} }
  })();
""")

# ──────────────────────────────────────────────────────────────────────────────────────────────
caso('TC-1101',
 'Lote 17 (TAREA 4): el boton «Volumen AI» entre «Area» y «Simpson», UN contorno por ventana '
 'con su almacen propio indexado por ventana, el biplano con el eje mas largo, el circulo SOLO '
 'en el biplano hacia ai_vol, la clasificacion del dueno que ya existe y el globo sin folio',
"""
  return (async () => {
    const ex = []; const esp = ms => new Promise(r => setTimeout(r, ms));
    const aOrig = window.alert; window.alert = () => {};
    try {
      if (typeof _aivFilas !== 'function' || typeof _aivVolBi !== 'function')
        return { extra: [['DENOMINADOR: este arbol trae el modulo del volumen de la AI', false, 'falta']] };
      const g = id => document.getElementById(id);

      /* ── (A) El boton, en su lugar ── */
      const reg2d = _MED_HERRS.filter(t => t.g === '2d').map(t => t.h);
      ex.push(['(A1) la herramienta esta registrada entre «area» y «simpson»',
        reg2d.indexOf('aivol') === reg2d.indexOf('area') + 1 &&
        reg2d.indexOf('simpson') === reg2d.indexOf('aivol') + 1, JSON.stringify(reg2d)]);

      const jpg = new Uint8Array([255,216,255,217]);
      const REG = [{ ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 }];
      const mk = n => ({ nombre:n, cuadros:8, d:{ frags:[jpg], cols:600, filas:500, msCuadro:40, regiones:REG } });
      __t.limpiar(); imgVaciar();
      localStorage.setItem('cfg-guardar-imagenes','0');
      const sv = (id, v) => { const e = g(id); if (e) { e.value = v;
        e.dispatchEvent(new Event('input', { bubbles:true })); } };
      sv('peso','70'); sv('talla','170');
      const bsa = (typeof getBSA === 'function') ? getBSA() : null;
      _cineAbrir([mk('A4C-fix'), mk('A2C-fix')]);
      await esp(420);
      if (!_medOn) document.getElementById('cine-medir').click();
      await esp(320);
      const bAiv = g('cine-med-aiv'), bArea = g('cine-med-area'), bSimp = g('cine-med-simp');
      ex.push(['(A2) y su boton sale entre los otros dos, en la barra de herramientas',
        !!(bAiv && bArea && bSimp) &&
        bArea.getBoundingClientRect().left < bAiv.getBoundingClientRect().left &&
        bAiv.getBoundingClientRect().left < bSimp.getBoundingClientRect().left,
        JSON.stringify([bArea, bAiv, bSimp].map(b => b ? Math.round(b.getBoundingClientRect().left) : null))]);
      bAiv.click();
      await esp(340);
      ex.push(['(A3) elegirlo enciende la herramienta y crea SU almacen',
        _medHerr === 'aivol' && !!_aiv, 'herr=' + _medHerr + ' almacen=' + String(!!_aiv)]);
      ex.push(['(A4) el almacen se indexa POR VENTANA y no por ranura: no hay puntero ni fase',
        !!_aiv && typeof _aiv.vent === 'string' && !!_aiv.trazos &&
        _aiv.fase === undefined && _aiv.vista === undefined,
        JSON.stringify(_aiv ? Object.keys(_aiv) : null)]);

      const trazar = async pts => {
        const cv = g('cine-med'); if (!cv) return false;
        const ac = (x,y) => { const r = cv.getBoundingClientRect();
          return { clientX: r.left + x*(r.width/cv.width), clientY: r.top + y*(r.height/cv.height) }; };
        cv.dispatchEvent(new MouseEvent('mousedown', Object.assign({bubbles:true}, ac(pts[0].x,pts[0].y))));
        for (let i=1;i<pts.length;i++) cv.dispatchEvent(new MouseEvent('mousemove', Object.assign({bubbles:true}, ac(pts[i].x,pts[i].y))));
        document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
        await esp(150); return true;
      };
      /* /!\ LAS DOS VENTANAS LLEVAN ALTURAS DISTINTAS, Y NO ES UN DETALLE DE LA ESCENA: el
         biplano usa el eje MAS LARGO de las dos, y con los dos triangulos de la misma altura
         Math.max(L, L) === L — asi que la mutacion que lo cambia por «el eje de la PRIMERA
         ventana» es EQUIVALENTE y sobrevive sobre un codigo correcto. Lo destapo el barrido.
         Y el A4C va MAS CORTO que el A2C a proposito, porque _aivVolBi toma el A4C como su
         primera ventana: con el A4C mas largo, «el mas largo» y «el primero» volverian a
         coincidir. */
      const tri = (W, H) => { const p=[],cx=300,yb=235,x0=cx-W/2,x1=cx+W/2,ya=yb-H;
        const n1=Math.ceil(Math.hypot(W/2,H)/12);
        for (let i=0;i<=n1;i++) p.push({x:Math.round(x0+(cx-x0)*i/n1),y:Math.round(yb+(ya-yb)*i/n1)});
        for (let i=1;i<=n1;i++) p.push({x:Math.round(cx+(x1-cx)*i/n1),y:Math.round(ya+(yb-ya)*i/n1)});
        return p; };
      const H4 = 130, H2 = 160;
      const listoA = () => document.querySelector('[data-aiv-listo]');
      const ventA = k => document.querySelector('[data-aiv-vent="' + k + '"]');
      const uni = () => g('cine-aiv-uni');
      const tinta = () => { const cv=g('cine-med'); if (!cv || !cv.width) return -1;
        const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let n=0;
        for (let i=3;i<d.length;i+=4) if (d[i]>8) n++; return n; };

      /* ── (B) UNA ventana: monoplanar, parcial, sin circulo ── */
      await trazar(tri(210, H4));
      if (listoA()) listoA().click();
      await esp(260);
      const f1 = _aivFilas();
      ex.push(['(B1) una ventana da UNA fila, monoplanar y marcada parcial',
        f1.length === 1 && f1[0].mono === true && f1[0].parcial === true,
        JSON.stringify(f1.map(f => f.rot + '/' + f.ml.toFixed(1) + (f.parcial ? '/parcial' : '')))]);
      ex.push(['(B2) el biplano todavia no existe', _aivVolBi() === null, String(_aivVolBi())]);
      ex.push(['(B3) la tabla vive en la ranura de la columna derecha',
        !!uni() && uni().parentElement && uni().parentElement.id === 'cine-der-slot',
        'padre=' + (uni() && uni().parentElement ? uni().parentElement.id : '?')]);
      ex.push(['(B4) y CERO circulos: el monoplanar no tiene campo propio en la app',
        !!uni() && uni().querySelectorAll('[data-med-circ]').length === 0,
        'n=' + (uni() ? uni().querySelectorAll('[data-med-circ]').length : '?')]);

      /* ── (C) La segunda ventana en OTRA imagen: el contorno no se dibuja ahi ── */
      const tA = tinta();
      cineLoop(1); await esp(480);
      ex.push(['(C1) DENOMINADOR: el contorno se dibujaba en su imagen', tA > 500, 'tinta=' + tA]);
      ex.push(['(C2) y al cambiar de imagen deja de dibujarse', tinta() === 0, 'tinta=' + tinta()]);
      if (ventA('a2c')) ventA('a2c').click();
      await esp(250);
      await trazar(tri(176, H2));
      if (listoA()) listoA().click();
      await esp(300);
      const f2 = _aivFilas();
      ex.push(['(C3) con las dos ventanas la tabla publica tres filas y el biplano',
        f2.length === 3 && f2[2].rot === 'Biplano' && f2[2].mono === false,
        JSON.stringify(f2.map(f => f.rot + '=' + f.ml.toFixed(1)))]);
      ex.push(['(C4) y ninguna queda parcial', f2.every(f => !f.parcial),
        JSON.stringify(f2.map(f => f.rot + (f.parcial ? '/parcial' : '')))]);
      const B = _aivVolBi();
      const a4 = _aivUbicar('a4c'), a2 = _aivUbicar('a2c');
      /* DENOMINADOR de (C5): sin ejes distintos, «el mas largo» y «el de la primera ventana»
         dan el MISMO numero y la condicion no puede fallar. */
      ex.push(['(C5a) DENOMINADOR: los ejes largos de las dos ventanas son DISTINTOS',
        !!(a4 && a2) && Math.abs(a4.t.Lcm - a2.t.Lcm) > 0.2 && a2.t.Lcm > a4.t.Lcm,
        'L4=' + (a4 ? a4.t.Lcm.toFixed(3) : '?') + ' L2=' + (a2 ? a2.t.Lcm.toFixed(3) : '?')]);
      ex.push(['(C5) el biplano usa el eje MAS LARGO de las dos ventanas y los dos diametros',
        !!(B && a4 && a2) && Math.abs(B.ml -
          _simpVolumenML(a4.t.diamCm, a2.t.diamCm, Math.max(a4.t.Lcm, a2.t.Lcm))) < 1e-9,
        'bi=' + (B ? B.ml.toFixed(4) : '?')]);
      ex.push(['(C5b) y NO el de la primera ventana, que aca daria otro numero',
        !!(B && a4 && a2) && Math.abs(B.ml -
          _simpVolumenML(a4.t.diamCm, a2.t.diamCm, a4.t.Lcm)) > 1,
        'conElPrimero=' + ((B && a4 && a2)
          ? _simpVolumenML(a4.t.diamCm, a2.t.diamCm, a4.t.Lcm).toFixed(3) : '?')]);
      ex.push(['(C6) cada contorno guarda su cineloop y su cuadro',
        !!(a4 && a2) && a4.t.cuadro != null && a2.t.cuadro != null && a4.t.loop !== a2.t.loop,
        JSON.stringify([a4 ? [a4.t.loop, a4.t.cuadro] : null, a2 ? [a2.t.loop, a2.t.cuadro] : null])]);

      /* ── (D) El circulo: SOLO el biplano, y hacia ai_vol ── */
      const circs = uni() ? Array.from(uni().querySelectorAll('[data-med-circ]')) : [];
      ex.push(['(D1) hay UN solo circulo y es el del biplano',
        circs.length === 1 && circs[0].getAttribute('data-med-circ') === 'aiv.bi',
        JSON.stringify(circs.map(b => b.getAttribute('data-med-circ')))]);
      ex.push(['(D2) y su campo de la app es ai_vol', _medAppCampo('aiv.bi') === 'ai_vol',
        'campo=' + String(_medAppCampo('aiv.bi'))]);
      const vol0 = (g('ai_vol') || {}).value || '';
      ex.push(['(D3) DENOMINADOR: medir no escribio nada en la app', vol0 === '', 'ai_vol=' + vol0]);
      circs[0].click();
      await esp(420);
      const vol1 = (g('ai_vol') || {}).value || '';
      ex.push(['(D4) tocarlo carga el volumen biplanar en ai_vol',
        !!B && Math.abs(parseFloat(vol1) - B.ml) < 0.1, 'ai_vol=' + vol1 + ' bi=' + (B ? B.ml.toFixed(1) : '?')]);
      const c2 = uni() ? uni().querySelector('[data-med-circ="aiv.bi"]') : null;
      if (c2) { c2.click(); await esp(400); }
      ex.push(['(D5) y tocarlo otra vez lo borra del informe, dejando el numero en la tabla',
        ((g('ai_vol') || {}).value || '') === '' && _aivVolBi() !== null,
        'ai_vol=' + ((g('ai_vol') || {}).value || '')]);

      /* ── (E) La clasificacion sale del dueno que la app YA tiene ── */
      ex.push(['(E1) la clasificacion es la de aiVolClasificar, sobre el volumen INDEXADO',
        !!(B && bsa) && typeof aiVolClasificar === 'function' &&
        (uni().textContent || '').indexOf(aiVolRotulo(aiVolClasificar((B.ml / bsa).toFixed(1)))) > -1,
        'idx=' + (B && bsa ? (B.ml / bsa).toFixed(1) : '?') +
        ' rot=' + (B && bsa ? aiVolRotulo(aiVolClasificar((B.ml / bsa).toFixed(1))) : '?')]);

      /* ── (F) El globo: la guia adentro, y ningun folio ── */
      const gl = uni() ? Array.from(uni().querySelectorAll('[data-med-info]')) : [];
      ex.push(['(F1) la tabla tiene su globo de notas de metodo',
        gl.length === 1 && gl[0].getAttribute('data-med-info') === 'aiv-metodo',
        JSON.stringify(gl.map(b => b.getAttribute('data-med-info')))]);
      const notas = (typeof _AIV_NOTAS !== 'undefined') ? _AIV_NOTAS.join(' ') : '';
      ex.push(['(F2) las notas dicen que las venas pulmonares y la orejuela quedan afuera',
        notas.indexOf('venas pulmonares') > -1 && notas.indexOf('orejuela') > -1,
        notas.slice(0, 140)]);
      ex.push(['(F3) y que se mide al final de la sistole del VI',
        notas.indexOf('final de la s') > -1, notas.slice(0, 80)]);
      ex.push(['(F4) la fuente se cita por autor y año, sin folio ni paginas',
        notas.indexOf('Lang') > -1 && notas.indexOf('folio') < 0 && notas.indexOf('28:1-39') < 0,
        notas.slice(-90)]);
      ex.push(['(F5) y la guia NO se nombra en la pantalla, solo en el globo',
        (uni().textContent || '').indexOf('Lang') < 0 &&
        (uni().textContent || '').indexOf('ASE') < 0,
        (uni().textContent || '').slice(0, 160)]);

      /* ── (G) Rehacer una ventana no toca la otra ── */
      const reh = document.querySelector('[data-aiv-rehacer]');
      if (reh) { reh.click(); await esp(300); }
      const f3 = _aivFilas();
      ex.push(['(G1) rehacer deja UNA sola ventana y la otra intacta',
        f3.length === 1 && f3[0].parcial === true,
        JSON.stringify(f3.map(f => f.rot + (f.parcial ? '/parcial' : '')))]);

      /* ── (H) El censo y «Nuevo estudio» ── */
      const censo = () => document.querySelectorAll('input[id], select[id], textarea[id]').length;
      const cA = censo();
      ex.push(['(H1) la tabla de la AI no agrega NINGUN control con id adentro',
        !!uni() && uni().querySelectorAll('input[id], select[id], textarea[id]').length === 0,
        'n=' + (uni() ? uni().querySelectorAll('input[id], select[id], textarea[id]').length : '?')]);
      cineCerrar(); await esp(300);
      limpiarCampos(true); await esp(420);
      ex.push(['(H2) el censo no se movio al cerrar y limpiar', censo() === cA,
        'antes=' + cA + ' despues=' + censo()]);
      const u2 = g('cine-aiv-uni');
      ex.push(['(H3) y «Nuevo estudio» deja la tabla escondida y vacia',
        !!u2 && u2.style.display === 'none' && (u2.textContent || '').trim() === '',
        u2 ? ('display=' + u2.style.display + ' txt=' + (u2.textContent || '').slice(0, 60)) : 'sin nodo']);
      return { extra: ex };
    } finally { window.alert = aOrig; try { cineCerrar(); } catch (e) {} }
  })();
""")

# ──────────────────────────────────────────────────────────────────────────────────────────────
def main():
    src = io.open(RUNNER, encoding='utf-8').read()
    # GUARDIAN 1 — ningun acento grave en el cuerpo de un caso nuevo
    mal = []
    for cid, tit, cue in CASOS:
        n = cue.count(BT)
        if n:
            mal.append('%s: %d acento(s) grave(s) en el cuerpo' % (cid, n))
        if BT in tit:
            mal.append('%s: acento grave en el titulo' % cid)
    if mal:
        print('ABORTA (guardian de acentos graves):'); [print('  ', m) for m in mal]; sys.exit(1)
    # GUARDIAN 2 — ninguno de los ids ya existe
    for cid, _, _ in CASOS:
        if ("caso('" + cid + "'") in src:
            print('ABORTA: %s ya existe en el runner' % cid); sys.exit(1)
    # ancla: despues del ULTIMO caso, antes de la cola del runner
    m = list(re.finditer(r"\ncaso\('TC-[0-9A-Za-z-]+'", src))
    if not m:
        print('ABORTA: no encontre ningun caso en el runner'); sys.exit(1)
    ult = m[-1].start() + 1
    # el final del ultimo caso: la primera linea que cierra con `);` a nivel 0 tras el ultimo caso
    cierre = src.find('\n`);\n', ult)
    if cierre < 0:
        print('ABORTA: no encontre el cierre del ultimo caso'); sys.exit(1)
    corte = cierre + len('\n`);\n')
    cola = src[corte:]
    if 'finally' not in cola and 'process.exit' not in cola and 'close' not in cola:
        print('ABORTA: la COLA del runner no parece estar despues del ultimo caso'); sys.exit(1)
    nuevos = ''
    for cid, tit, cue in CASOS:
        nuevos += "\ncaso('%s', '%s', %s%s%s);\n" % (cid, tit.replace("'", "\\'"), BT, cue, BT)
    out = src[:corte] + nuevos + cola
    n0 = len(re.findall(r"^caso\('", src, re.M))
    n1 = len(re.findall(r"^caso\('", out, re.M))
    if n1 != n0 + len(CASOS):
        print('ABORTA: el conteo de casos no subio en %d (%d -> %d)' % (len(CASOS), n0, n1)); sys.exit(1)
    io.open(RUNNER, 'w', encoding='utf-8').write(out)
    r = subprocess.run(['node', '--check', RUNNER], capture_output=True, text=True)
    if r.returncode != 0:
        print('ABORTA: el runner no parsea tras insertar'); print(r.stderr[:900]); sys.exit(1)
    print('OK  %d casos insertados  (%d -> %d)' % (len(CASOS), n0, n1))
    print('   ', ', '.join(c[0] for c in CASOS))

if __name__ == '__main__':
    main()
