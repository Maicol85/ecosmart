#!/usr/bin/env python3
"""Lote 29 - segunda tanda de correcciones de MIS CASOS. MISMO GUARDIAN.

Dos causas mas:
  5. Cuatro casos abrian la valvula del cajon Doppler SIN elegir antes una herramienta Doppler.
     Con la TAREA 2 del lote 28 cada cajon vive solo en su boton y los dos comparten el id
     cine-est-ao: con Distancia activa el que resolvia era el del cajon 2D, asi que el modo del
     Doppler se quedaba donde estaba -medido: pedia mit y devolvia ao-.
  6. Los valores DERIVADOS se esperaban contra el numero exacto del escenario (303, 87) cuando
     salen de una medicion con ruido de un pixel de pantalla. Hoy se calculan a partir del valor
     MEDIDO, que es la relacion que la tarea fija, y la banda ancha queda solo para declarar que
     el escenario es el de referencia.
Y un defecto de diagnostico: una linea de diagnostico leia .rot sobre una fila que podia ser
null, asi que una condicion roja salia como EXCEPCION -- y una excepcion no dice QUE fallo.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
R = []


def Q(nombre, viejo, nuevo):
    R.append((nombre, viejo, nuevo))


# ── TC-1163: la herramienta Doppler ANTES de abrir la valvula ───────────────────────────────
Q('1163-abrir',
  """      const m0 = await __t.l28AbrirDop(P, 'mit');
      ex.push(['DENOMINADOR: la mitral quedo abierta en el cajon Doppler', m0 === 'mit', 'modo=' + m0]);""",
  """      /* /!\\ LA HERRAMIENTA DOPPLER VA ANTES DE ABRIR LA VALVULA, y esto es un defecto mio que
         la primera corrida destapo. Con la TAREA 2 del lote 28 cada cajon vive solo en su boton,
         y los DOS cajones comparten el id cine-est-ao: con Distancia activa -lo que deja el
         visor al abrirse- el boton que resolvia era el del cajon 2D, asi que el modo del Doppler
         se quedaba donde estaba. Medido: pedia mit y devolvia ao. Es la misma secuencia que
         TC-1151 usa. */
      herr('vel'); await __t.l25Esp(240);
      const m0 = await __t.l28AbrirDop(P, 'mit');
      ex.push(['DENOMINADOR: la mitral quedo abierta en el cajon Doppler', m0 === 'mit', 'modo=' + m0]);
      if (m0 !== 'mit') return { extra: ex };""")

Q('1163-A1',
  """      ex.push(['(A1) medir el THP deja 87,9 en su campo y el TDE VACIO en el estado',
        cerca(Number(E1.pht), 87.8679656, 0.05) && E1.tde == null,
        'pht=' + E1.pht + ' tde=' + E1.tde]);
      ex.push(['(A2) y la fila del TDE publica 303 ms CALCULADO (88 / 0,29), con su marca y sin Medir ni ✕',
        !!fD1 && fD1.rot.indexOf('calculada') > 0 && fD1.txt.indexOf('303') > 0 &&
        fD1.medir === 0 && fD1.borrar === 0 && fD1.circ === 1 && fD1.corr === 1 && fD1.cur === true,""",
  """      ex.push(['(A1) medir el THP por pendiente deja su valor en el campo -- el escenario de referencia, cerca de 87,9 ms -- y el TDE VACIO en el estado',
        cerca(Number(E1.pht), 87.8679656, 10) && E1.tde == null,
        'pht=' + E1.pht + ' tde=' + E1.tde]);
      /* /!\\ EL ESPERADO SE CALCULA DEL VALOR MEDIDO Y NO SE ESCRIBE A MANO: las coordenadas de un
         MouseEvent son enteras -ver la nota de TC-1161- asi que el THP medido no cae en 87,868
         exactos. Lo que esta tarea fija es la RELACION, y es eso lo que se mide. */
      const tdeEsp = String(Math.round(Number(E1.pht) / 0.29));
      ex.push(['(A2) y la fila del TDE publica el THP dividido 0,29, CALCULADO, con su marca y sin Medir ni ✕',
        !!fD1 && fD1.rot.indexOf('calculada') > 0 && fD1.txt.indexOf(tdeEsp) > 0 &&
        fD1.medir === 0 && fD1.borrar === 0 && fD1.circ === 1 && fD1.corr === 1 && fD1.cur === true,""")

Q('1163-A1-diag',
  """        fD1 ? (fD1.rot + ' | ' + fD1.txt.slice(0, 50) + ' medir=' + fD1.medir + ' x=' + fD1.borrar +
               ' circ=' + fD1.circ + ' corr=' + fD1.corr + ' cursiva=' + fD1.cur) : 'SIN FILA']);""",
  """        fD1 ? (fD1.rot + ' | ' + fD1.txt.slice(0, 50) + ' buscado=' + tdeEsp +
               ' medir=' + fD1.medir + ' x=' + fD1.borrar +
               ' circ=' + fD1.circ + ' corr=' + fD1.corr + ' cursiva=' + fD1.cur) : 'SIN FILA']);""")

Q('1163-A4',
  """      ex.push(['(A4) el AVM por THP sale del THP MEDIDO (220/87,87 = 2,50) y el TDE derivado no escribe nada',
        cerca(avm, 220 / 87.8679656, 0.01) &&""",
  """      ex.push(['(A4) el AVM por THP sale del THP MEDIDO -220 sobre el- y el TDE derivado no escribe nada',
        cerca(avm, 220 / Number(E1.pht), 1e-9) &&""")

Q('1163-A5',
  """      ex.push(['(A5) tocar el circulo de la fila calculada SI carga los 303 ms en el campo tde',
        String((g('tde') || {}).value || '') === '303',
        'tde=' + String((g('tde') || {}).value || '')]);""",
  """      ex.push(['(A5) tocar el circulo de la fila calculada SI carga ese numero en el campo tde',
        String((g('tde') || {}).value || '') === tdeEsp,
        'tde=' + String((g('tde') || {}).value || '') + ' buscado=' + tdeEsp]);""")

Q('1163-B1',
  """      ex.push(['(B1) medir el TDE deja 300 ms en su campo y el THP VACIO en el estado',
        cerca(Number(E2.tde), 300, 0.05) && E2.pht == null, 'tde=' + E2.tde + ' pht=' + E2.pht]);
      ex.push(['(B2) y la fila del THP publica 87 ms CALCULADO (0,29 x 300), con su marca y sin Medir',
        !!fT2 && fT2.rot.indexOf('calculada') > 0 && fT2.txt.indexOf('87') > 0 &&
        fT2.medir === 0 && fT2.borrar === 0 && fT2.circ === 1,
        fT2 ? (fT2.rot + ' | ' + fT2.txt.slice(0, 50) + ' medir=' + fT2.medir) : 'SIN FILA']);""",
  """      ex.push(['(B1) medir el TDE con la herramienta Tiempo deja unos 300 ms en su campo y el THP VACIO en el estado',
        cerca(Number(E2.tde), 300, 10) && E2.pht == null, 'tde=' + E2.tde + ' pht=' + E2.pht]);
      const thpEsp = String(Math.round(0.29 * Number(E2.tde)));
      ex.push(['(B2) y la fila del THP publica 0,29 por el TDE, CALCULADO, con su marca y sin Medir',
        !!fT2 && fT2.rot.indexOf('calculada') > 0 && fT2.txt.indexOf(thpEsp) > 0 &&
        fT2.medir === 0 && fT2.borrar === 0 && fT2.circ === 1,
        fT2 ? (fT2.rot + ' | ' + fT2.txt.slice(0, 50) + ' buscado=' + thpEsp +
               ' medir=' + fT2.medir) : 'SIN FILA']);""")

Q('1163-D1-diag',
  """        'pht=' + E5.pht + ' tde=' + E5.tde + ' marcaTHP=' + (fT5.rot.indexOf('calculada') > 0) +
        ' marcaTDE=' + (fD5.rot.indexOf('calculada') > 0)]);""",
  """        /* /!\\ EL DIAGNOSTICO NO PUEDE LEER .rot SOBRE UNA FILA QUE PUEDE SER null: la primera
           version lo hacia y una condicion roja salia como EXCEPCION -- y una excepcion no dice
           QUE fallo, que es lo que esta casa exige de un A/B. */
        'pht=' + E5.pht + ' tde=' + E5.tde +
        ' marcaTHP=' + (fT5 ? (fT5.rot.indexOf('calculada') > 0) : 'SIN FILA') +
        ' marcaTDE=' + (fD5 ? (fD5.rot.indexOf('calculada') > 0) : 'SIN FILA')]);""")

# ── TC-1164: la herramienta Doppler antes, y los esperados del valor medido ─────────────────
Q('1164-abrir',
  """      const m0 = await __t.l28AbrirDop(P, 'tri');
      ex.push(['DENOMINADOR: la tricuspide quedo abierta en el cajon Doppler', m0 === 'tri', 'modo=' + m0]);""",
  """      /* la herramienta Doppler ANTES de abrir la valvula: ver la nota de TC-1163 */
      herr('vel'); await __t.l25Esp(240);
      const m0 = await __t.l28AbrirDop(P, 'tri');
      ex.push(['DENOMINADOR: la tricuspide quedo abierta en el cajon Doppler', m0 === 'tri', 'modo=' + m0]);
      if (m0 !== 'tri') return { extra: ex };""")

Q('1164-B1',
  """      ex.push(['(B1) los dos clics reales dejan 300 ms en el TDE tricuspideo',
        cerca(Number(E1.tde), 300, 0.05), 'tde=' + E1.tde]);
      const fThp = filaDe('THP tricusp');
      ex.push(['(B2) y el THP tricuspideo sale CALCULADO: 87 ms, sin Medir y con su marca',
        !!fThp && fThp.rot.indexOf('calculada') > 0 && fThp.txt.indexOf('87') > 0 &&
        fThp.medir === 0 && fThp.circ === 1,
        fThp ? (fThp.rot + ' | ' + fThp.txt.slice(0, 50)) : 'SIN FILA']);""",
  """      ex.push(['(B1) los dos clics reales dejan unos 300 ms en el TDE tricuspideo',
        cerca(Number(E1.tde), 300, 10), 'tde=' + E1.tde]);
      /* el esperado sale del valor MEDIDO: las coordenadas de un MouseEvent son enteras */
      const thpTEsp = String(Math.round(0.29 * Number(E1.tde)));
      const tdeTRed = String(Math.round(Number(E1.tde)));
      const fThp = filaDe('THP tricusp');
      ex.push(['(B2) y el THP tricuspideo sale CALCULADO -0,29 por el TDE-, sin Medir y con su marca',
        !!fThp && fThp.rot.indexOf('calculada') > 0 && fThp.txt.indexOf(thpTEsp) > 0 &&
        fThp.medir === 0 && fThp.circ === 1,
        fThp ? (fThp.rot + ' | ' + fThp.txt.slice(0, 50) + ' buscado=' + thpTEsp) : 'SIN FILA']);""")

Q('1164-B3',
  """      ex.push(['(B3) el CLIC REAL sobre su circulo deja los 300 ms en dt_tde',
        String((g('dt_tde') || {}).value || '') === '300',
        'dt_tde=' + String((g('dt_tde') || {}).value || '')]);""",
  """      ex.push(['(B3) el CLIC REAL sobre su circulo deja en dt_tde el MISMO numero que la fila muestra',
        String((g('dt_tde') || {}).value || '') === tdeTRed,
        'dt_tde=' + String((g('dt_tde') || {}).value || '') + ' buscado=' + tdeTRed]);""")

Q('1164-B4',
  """      ex.push(['(B4) y el circulo del THP calculado lo lleva a et_thp: 87 ms',
        String((g('et_thp') || {}).value || '') === '87',
        'et_thp=' + String((g('et_thp') || {}).value || '')]);""",
  """      ex.push(['(B4) y el circulo del THP calculado lo lleva a et_thp, que es SU campo',
        String((g('et_thp') || {}).value || '') === thpTEsp,
        'et_thp=' + String((g('et_thp') || {}).value || '') + ' buscado=' + thpTEsp]);""")

Q('1164-C1',
  """      ex.push(['(C1) CONTROL: al reves tambien -- medir el THP por pendiente publica el TDE calculado',
        cerca(Number(E2.thpVt), 87.8679656, 0.05) && E2.tde == null &&
        !!fTde2 && fTde2.rot.indexOf('calculada') > 0 && fTde2.txt.indexOf('303') > 0,
        'thpVt=' + E2.thpVt + ' tde=' + E2.tde + ' fila=' + (fTde2 ? fTde2.txt.slice(0, 40) : 'SIN')]);""",
  """      const tdeC1 = (E2.thpVt == null) ? 'x' : String(Math.round(Number(E2.thpVt) / 0.29));
      ex.push(['(C1) CONTROL: al reves tambien -- medir el THP por pendiente publica el TDE calculado',
        cerca(Number(E2.thpVt), 87.8679656, 10) && E2.tde == null &&
        !!fTde2 && fTde2.rot.indexOf('calculada') > 0 && fTde2.txt.indexOf(tdeC1) > 0,
        'thpVt=' + E2.thpVt + ' tde=' + E2.tde + ' buscado=' + tdeC1 +
        ' fila=' + (fTde2 ? fTde2.txt.slice(0, 40) : 'SIN')]);""")

# ── TC-1165: la herramienta Doppler antes ──────────────────────────────────────────────────
Q('1165-abrir',
  """      const P = d.pfx;
      const m0 = await __t.l28AbrirDop(P, 'mit');
      ex.push(['DENOMINADOR: la mitral quedo abierta', m0 === 'mit', 'modo=' + m0]);
      /* se siembra SOLO el THP: el TDE queda derivado */""",
  """      const P = d.pfx;
      /* la herramienta Doppler ANTES de abrir la valvula: ver la nota de TC-1163 */
      try { _vCon(_vistaA, () => medHerramienta('vel')); } catch (e) {}
      await __t.l25Esp(240);
      const m0 = await __t.l28AbrirDop(P, 'mit');
      ex.push(['DENOMINADOR: la mitral quedo abierta', m0 === 'mit', 'modo=' + m0]);
      if (m0 !== 'mit') return { extra: ex };
      /* se siembra SOLO el THP: el TDE queda derivado */""")

Q('1165-tdeEsp',
  """      try { const E = _dopEstado(); E.mit.pht = 88; E.mit.tde = null;
        E.origen['mit.pht'] = 'mano'; delete E.origen['mit.tde']; _dopRender(); } catch (e) {}""",
  """      /* el THP se SIEMBRA en 88 -- sin medir-- asi que aca el derivado SI es exacto: 88/0,29 = 303 */
      try { const E = _dopEstado(); E.mit.pht = 88; E.mit.tde = null;
        E.origen['mit.pht'] = 'mano'; delete E.origen['mit.tde']; _dopRender(); } catch (e) {}""")

# ── TC-1168: la herramienta Doppler antes, y la vista B con caja ────────────────────────────
Q('1168-abrir',
  """      const m0 = await __t.l28AbrirDop(P, 'mit');
      ex.push(['DENOMINADOR: la mitral quedo abierta', m0 === 'mit', 'modo=' + m0]);
      /* se monta la vista B con la misma imagen, igual que TC-1151 */""",
  """      /* la herramienta Doppler ANTES de abrir la valvula: ver la nota de TC-1163 */
      try { _vCon(_vistaA, () => medHerramienta('vel')); } catch (e) {}
      await __t.l25Esp(240);
      const m0 = await __t.l28AbrirDop(P, 'mit');
      ex.push(['DENOMINADOR: la mitral quedo abierta', m0 === 'mit', 'modo=' + m0]);
      /* se monta la vista B con la misma imagen, igual que TC-1151 */""")

Q('1168-layout',
  """      await __t.l25Esp(560);
      ex.push(['DENOMINADOR: la vista B se monto', !!_vistaB, 'hayB=' + !!_vistaB]);
      if (!_vistaB) return { extra: ex };
      const cvA = g(P + 'cine-med'), cvB = g('b-cine-med');
      ex.push(['DENOMINADOR: los dos lienzos existen', !!cvA && !!cvB,
        'A=' + !!cvA + ' B=' + !!cvB]);
      if (!cvA || !cvB) return { extra: ex };""",
  """      await __t.l25Esp(560);
      /* /!\\ LA COLUMNA DE LA VISTA B HAY QUE PONERLA A LA VISTA, y es un defecto mio que la
         primera corrida destapo: la ventana del arnes mide 756 px y por debajo de 1024 la app
         muestra UNA vista por vez, asi que el lienzo de la B nacia con caja de cero y
         _medPunto devuelve null ahi. Sin esto los clics sobre la B no entraban y el caso
         publicaba -no midio- sobre un producto que se porta bien. Es el mismo recurso que
         l25Visor usa para la vista A. */
      try { const c = g('cine-paneles');
        if (c) { c.style.setProperty('flex-direction', 'row', 'important');
          Array.prototype.forEach.call(c.children,
            x => x.style.setProperty('display', 'flex', 'important')); } } catch (e) {}
      try { _vSlotSync(); } catch (e) {}
      await __t.l25Esp(460);
      ex.push(['DENOMINADOR: la vista B se monto', !!_vistaB, 'hayB=' + !!_vistaB]);
      if (!_vistaB) return { extra: ex };
      const cvA = g(P + 'cine-med'), cvB = g('b-cine-med');
      ex.push(['DENOMINADOR: los dos lienzos existen', !!cvA && !!cvB,
        'A=' + !!cvA + ' B=' + !!cvB]);
      if (!cvA || !cvB) return { extra: ex };
      const rA = cvA.getBoundingClientRect(), rB = cvB.getBoundingClientRect();
      ex.push(['DENOMINADOR: los dos lienzos tienen caja -sin caja _medPunto devuelve null y ningun clic entra-',
        rA.width > 0 && rA.height > 0 && rB.width > 0 && rB.height > 0,
        'A=' + Math.round(rA.width) + 'x' + Math.round(rA.height) +
        ' B=' + Math.round(rB.width) + 'x' + Math.round(rB.height)]);
      if (!(rB.width > 0 && rB.height > 0)) return { extra: ex };""")

Q('1168-clic-entero',
  """      const mk = cv => async (x, y) => { const r = cv.getBoundingClientRect();
        cv.dispatchEvent(new MouseEvent('click', { bubbles: true,
          clientX: r.left + x * (r.width / cv.width),
          clientY: r.top + y * (r.height / cv.height) })); await __t.l25Esp(200); };""",
  """      /* clientX es un ENTERO en la norma del DOM, asi que se redondea aca: pasar un fraccionario
         lo TRUNCA, y un punto truncado puede caer fuera de la region. Ver la nota de TC-1161. */
      const mk = cv => async (x, y) => { const r = cv.getBoundingClientRect();
        cv.dispatchEvent(new MouseEvent('click', { bubbles: true,
          clientX: Math.round(r.left + x * (r.width / cv.width)),
          clientY: Math.round(r.top + y * (r.height / cv.height)) })); await __t.l25Esp(200); };""")

Q('1168-A2',
  """      ex.push(['(A2) el gesto en la vista B mide el THP y lo deja en el destino armado',
        cerca(Number(E1.pht), 87.8679656, 0.05) && nT(_vistaB) === 1 && nT(_vistaA) === 0,
        'pht=' + E1.pht + ' nB=' + nT(_vistaB) + ' nA=' + nT(_vistaA)]);""",
  """      ex.push(['(A2) el gesto en la vista B mide el THP y lo deja en el destino armado',
        cerca(Number(E1.pht), 87.8679656, 12) && nT(_vistaB) === 1 && nT(_vistaA) === 0,
        'pht=' + E1.pht + ' nB=' + nT(_vistaB) + ' nA=' + nT(_vistaA)]);""")

Q('1168-A4',
  """      ex.push(['(A4) con las dos en THP cada vista mide en SU coleccion y cada valor cae en SU destino',
        nT(_vistaA) === 1 && nT(_vistaB) === 1 &&
        cerca(Number(Em.pht), 87.8679656, 0.05) && cerca(Number(Et.thpVt), 87.8679656, 0.05),
        'nA=' + nT(_vistaA) + ' nB=' + nT(_vistaB) + ' mit=' + Em.pht + ' tri=' + Et.thpVt]);""",
  """      ex.push(['(A4) con las dos en THP cada vista mide en SU coleccion y cada valor cae en SU destino',
        nT(_vistaA) === 1 && nT(_vistaB) === 1 &&
        cerca(Number(Em.pht), 87.8679656, 12) && cerca(Number(Et.thpVt), 87.8679656, 12),
        'nA=' + nT(_vistaA) + ' nB=' + nT(_vistaB) + ' mit=' + Em.pht + ' tri=' + Et.thpVt]);""")


def main():
    s = io.open(P, encoding='utf-8').read()
    fallo = False
    for nombre, viejo, nuevo in R:
        n = s.count(viejo)
        if n != 1:
            sys.stderr.write('ABORTA: "%s" aparece %d veces\n' % (nombre, n))
            fallo = True
            continue
        if '`' in nuevo:
            sys.stderr.write('GUARDIAN: acento grave en "%s"\n' % nombre)
            fallo = True
            continue
        s = s.replace(viejo, nuevo, 1)
    if fallo:
        sys.stderr.write('NADA SE ESCRIBIO.\n')
        return 1
    io.open(P, 'w', encoding='utf-8').write(s)
    print('OK: %d correccion(es)' % len(R))
    return 0


sys.exit(main())
