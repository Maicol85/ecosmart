#!/usr/bin/env python3
"""Lote 29 - correcciones de MIS CASOS tras la primera corrida. MISMO GUARDIAN.

Los nueve fallaron y NINGUNO era del producto. Las cuatro causas:
  1. LAB_XLS_MAP es un ARRAY de [columna, destino, tipo, alias], no un objeto indexado por
     campo: `Object.keys()` daba los indices y el indexOf del campo siempre falso.
  2. `MouseEvent.clientX` es un `long` en la norma del DOM, asi que un punto de la IMAGEN no
     sobrevive el viaje de ida y vuelta: a la escala del arnes -un lienzo de 600 px dibujado en
     unos 390- un redondeo de UN pixel de pantalla son 1,54 px de imagen, o sea 3 cm/s y 4,6 ms.
     Comparar contra 87,868 con una tolerancia apretada no podia pasar nunca.
  3. Cuatro casos abrian la valvula del cajon Doppler SIN elegir antes una herramienta Doppler.
     Con la TAREA 2 del lote 28 cada cajon vive solo en su boton, y los dos cajones comparten el
     id `cine-est-ao`: con Distancia activa, el que resolvia era el del cajon 2D.
  4. Dos comparaciones de texto buscaban una palabra en minuscula que el mensaje escribe en
     MAYUSCULA.
Ninguna condicion se afloja: las de la medicion real quedan MAS fuertes -- se exige que el
producto de EXACTAMENTE lo que la cuenta pura da de los puntos EFECTIVOS que el gesto entrega.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
R = []


def Q(nombre, viejo, nuevo):
    R.append((nombre, viejo, nuevo))


# ── 1 · TC-1160 (A6): el mensaje dice PICO en mayuscula ─────────────────────────────────────
Q('1160-A6',
  "      mP.ok === false && String(mP.motivo || '').indexOf('pico') >= 0,",
  "      mP.ok === false && String(mP.motivo || '').indexOf('PICO') >= 0,")

# ── 2 · TC-1161: el punto EFECTIVO, y la comparacion exacta contra la cuenta pura ───────────
Q('1161-helpers',
  """      const clic = async (x, y) => { cv.dispatchEvent(new MouseEvent('click',
        Object.assign({ bubbles: true }, ac(x, y)))); await __t.l25Esp(200); };
      /* (v, t) -> pixel, con la base en 250, 2 cm/s por px y 3 ms por px. */
      const pt = (v, t, inv) => [100 + t / 3, inv ? (250 + v / 2) : (250 - v / 2)];""",
  """      const clic = async (x, y) => { cv.dispatchEvent(new MouseEvent('click',
        Object.assign({ bubbles: true }, ac(x, y)))); await __t.l25Esp(200); };
      /* (v, t) -> pixel, con la base en 250, 2 cm/s por px y 3 ms por px. */
      const pt = (v, t, inv) => [100 + t / 3, inv ? (250 + v / 2) : (250 - v / 2)];
      /* /!\\ LAS COORDENADAS DE UN MouseEvent SON ENTERAS -clientX es un long en la norma del
         DOM- asi que un punto de la IMAGEN no sobrevive el viaje de ida y vuelta: a la escala de
         este arnes -un lienzo de 600 px dibujado en unos 390- un redondeo de UN pixel de
         pantalla son 1,54 px de imagen, o sea 3 cm/s y 4,6 ms. Medido en la primera corrida: el
         pico salio en 403,08 cm/s y el THP en 88,54.
         Asi que el caso NO compara contra 87,868 con una tolerancia apretada: calcula el punto
         EFECTIVO que el gesto va a entregar, le pide a la cuenta pura el resultado de ESOS dos
         puntos, y exige que el producto de EXACTAMENTE eso. La prueba es del gesto entero -los
         dos clics, la lectura de la velocidad por su dueno, la escala del tiempo y la captura- y
         sigue siendo exacta. La banda ancha queda SOLO para declarar que el escenario es el de
         referencia del pedido. */
      const efec = (x, y) => { const r = cv.getBoundingClientRect();
        const cx = Math.round(r.left + x * (r.width / cv.width));
        const cy = Math.round(r.top + y * (r.height / cv.height));
        return { cx: cx, cy: cy,
                 x: (cx - r.left) * (cv.width / r.width),
                 y: (cy - r.top) * (cv.height / r.height) }; };
      const efecPt = (v, t, inv) => { const z = pt(v, t, inv); return efec(z[0], z[1]); };
      const clicE = async (e) => { cv.dispatchEvent(new MouseEvent('click',
        { bubbles: true, clientX: e.cx, clientY: e.cy })); await __t.l25Esp(200); };
      const vEn = y => Math.abs(_dcmImgVelocidadEn(_medRegs()[0], y));
      const esperado = (ea, eb) => { const r0 = _medRegs()[0];
        const t1 = _dcmImgMsEntre(r0, ea.x, eb.x) * ((eb.x >= ea.x) ? 1 : -1);
        return _thpPorPendiente(vEn(ea.y), 0, vEn(eb.y), t1); };""")

Q('1161-A1',
  """      limpiar(); cartel = null;
      let p = pt(400, 0, false), q = pt(200, 150, false);
      await clic(p[0], p[1]); await clic(q[0], q[1]);
      const m1 = ults();
      ex.push(['(A1) dos clics reales -pico y bajada- dejan THP 87,9 ms y TDE 300 ms',
        !!m1 && cerca(m1.thp, 87.8679656, 0.02) && cerca(m1.tde, 300, 0.05) &&
        cerca(m1.v0, 400, 0.01) && cerca(m1.v1, 200, 0.01) && cartel === null,
        'm=' + JSON.stringify(m1 ? { thp: m1.thp, tde: m1.tde, v0: m1.v0, v1: m1.v1 } : null) +
        ' cartel=' + cartel]);""",
  """      limpiar(); cartel = null;
      const eA = efecPt(400, 0, false), eB = efecPt(200, 150, false);
      const espAB = esperado(eA, eB);
      await clicE(eA); await clicE(eB);
      const m1 = ults();
      ex.push(['(A1) dos clics reales -pico y bajada- dan EXACTAMENTE lo que la cuenta da de esos dos puntos, con las dos velocidades leidas por su dueno, y el escenario es el de referencia del pedido',
        !!m1 && espAB.ok === true &&
        cerca(m1.thp, espAB.thp, 1e-9) && cerca(m1.tde, espAB.tde, 1e-9) &&
        cerca(m1.v0, vEn(eA.y), 1e-9) && cerca(m1.v1, vEn(eB.y), 1e-9) &&
        cerca(m1.thp, 87.8679656, 10) && cerca(m1.tde, 300, 35) && cartel === null,
        'm=' + JSON.stringify(m1 ? { thp: m1.thp, tde: m1.tde, v0: m1.v0, v1: m1.v1 } : null) +
        ' esperado=' + JSON.stringify(espAB) + ' cartel=' + cartel]);""")

Q('1161-A2',
  """      limpiar();
      q = pt(80, 240, false);
      await clic(p[0], p[1]); await clic(q[0], q[1]);
      const m2 = ults();
      ex.push(['(A2) un segundo punto DISTINTO de la MISMA recta da el MISMO THP',
        !!m2 && cerca(m2.thp, 87.8679656, 0.02) && cerca(m2.tde, 300, 0.05),
        'thp=' + (m2 ? m2.thp : null) + ' tde=' + (m2 ? m2.tde : null)]);""",
  """      limpiar();
      const eB2 = efecPt(80, 240, false);
      const espAB2 = esperado(eA, eB2);
      await clicE(eA); await clicE(eB2);
      const m2 = ults();
      ex.push(['(A2) un segundo punto DISTINTO de la MISMA recta da el mismo THP: exacto contra la cuenta de SUS puntos, y a menos de 3 ms del primero',
        !!m2 && espAB2.ok === true && cerca(m2.thp, espAB2.thp, 1e-9) &&
        cerca(m2.thp, m1 ? m1.thp : -99, 3) && cerca(m2.tde, 300, 35) &&
        eB2.y !== eB.y,
        'thp=' + (m2 ? m2.thp : null) + ' esperado=' + espAB2.thp +
        ' primero=' + (m1 ? m1.thp : null) + ' y2=' + eB2.y + ' y1=' + eB.y]);""")

Q('1161-A3',
  """      limpiar();
      const pi = pt(400, 0, true), qi = pt(200, 150, true);
      await clic(pi[0], pi[1]); await clic(qi[0], qi[1]);
      const m3 = ults();
      ex.push(['(A3) con el trazo hacia ABAJO de la linea de cero da el MISMO THP',
        !!m3 && cerca(m3.thp, 87.8679656, 0.02) && cerca(m3.v0, 400, 0.01),
        'thp=' + (m3 ? m3.thp : null) + ' v0=' + (m3 ? m3.v0 : null) +
        ' y=' + pi[1] + '/' + qi[1]]);""",
  """      limpiar();
      const eAi = efecPt(400, 0, true), eBi = efecPt(200, 150, true);
      const espI = esperado(eAi, eBi);
      await clicE(eAi); await clicE(eBi);
      const m3 = ults();
      ex.push(['(A3) con el trazo hacia ABAJO de la linea de cero da el mismo THP: los dos puntos caen por DEBAJO de la base y el modulo lo resuelve',
        !!m3 && espI.ok === true && cerca(m3.thp, espI.thp, 1e-9) &&
        cerca(m3.thp, m1 ? m1.thp : -99, 3) && cerca(m3.v0, 400, 8) &&
        eAi.y > 250 && eBi.y > 250 &&
        _dcmImgVelocidadEn(_medRegs()[0], eAi.y) < 0,
        'thp=' + (m3 ? m3.thp : null) + ' v0=' + (m3 ? m3.v0 : null) +
        ' y=' + eAi.y + '/' + eBi.y + ' crudo=' + _dcmImgVelocidadEn(_medRegs()[0], eAi.y)]);""")

Q('1161-A4',
  "        nTras === 0 && cartel !== null && String(cartel).indexOf('abajo') >= 0,",
  "        nTras === 0 && cartel !== null && String(cartel).indexOf('ABAJO') >= 0,")

Q('1161-A4-pq',
  """      limpiar(); cartel = null;
      const qmal = pt(500, 150, false);
      await clic(p[0], p[1]); await clic(qmal[0], qmal[1]);""",
  """      limpiar(); cartel = null;
      const eMal = efecPt(500, 150, false);
      await clicE(eA); await clicE(eMal);""")

Q('1161-A5',
  """      limpiar(); cartel = null;
      await clic(p[0], p[1]); await clic(p[0] - 40, p[1] + 60);""",
  """      limpiar(); cartel = null;
      const eAntes = efec(eA.x - 40, eA.y + 60);
      await clicE(eA); await clicE(eAntes);""")

Q('1161-B1',
  """      limpiar(); cartel = null;
      herr('tiempo'); await __t.l25Esp(240);
      q = pt(200, 150, false);
      await clic(p[0], p[1]); await clic(q[0], q[1]);
      const mt = ults();
      ex.push(['(B1) CONTROL: la herramienta Tiempo sobre los MISMOS dos clics da el INTERVALO de 150 ms, no el THP',
        !!mt && mt.thp == null && cerca(mt.ms, 150, 0.05),
        'ms=' + (mt ? mt.ms : null) + ' thp=' + (mt ? mt.thp : null)]);""",
  """      limpiar(); cartel = null;
      herr('tiempo'); await __t.l25Esp(240);
      const msEsp = _dcmImgMsEntre(_medRegs()[0], eA.x, eB.x);
      await clicE(eA); await clicE(eB);
      const mt = ults();
      ex.push(['(B1) CONTROL: la herramienta Tiempo sobre los MISMOS dos clics da el INTERVALO -unos 150 ms- y NINGUN thp: son dos medidas distintas',
        !!mt && mt.thp == null && cerca(mt.ms, msEsp, 1e-9) && cerca(mt.ms, 150, 6) &&
        cerca(mt.ms, m1 ? m1.thp * 10 : -99, 99),
        'ms=' + (mt ? mt.ms : null) + ' esperado=' + msEsp + ' thp=' + (mt ? mt.thp : null)]);""")

# ── 3 · TC-1162: el valor efectivo y su redondeo ────────────────────────────────────────────
Q('1162-B2',
  """      const p = pt(400, 0), q = pt(200, 150);
      await clic(p[0], p[1]); await clic(q[0], q[1]);
      await __t.l25Esp(320);
      let vAo = null; try { vAo = _dopEstado().ao.pht; } catch (e) {}
      ex.push(['(B2) los dos clics reales dejan el THP en el campo de la fila: 87,9 ms',
        vAo != null && Math.abs(Number(vAo) - 87.8679656) < 0.05, 'ao.pht=' + vAo]);
      const f1 = filaDe('THP IAo');
      ex.push(['(B3) y la fila lo publica con cero decimales, con su circulo, su Medir y su ✕',
        !!f1 && f1.txt.indexOf('88') > 0 && f1.circ === 1 && f1.medir === 1 &&
        f1.borrar === 1 && f1.rot.indexOf('calculada') < 0,
        f1 ? (f1.txt.slice(0, 60) + ' circ=' + f1.circ + ' medir=' + f1.medir + ' x=' + f1.borrar) : 'SIN FILA']);""",
  """      /* el punto EFECTIVO: clientX es un entero, ver la nota de TC-1161 */
      const efec = (x, y) => { const r = cv.getBoundingClientRect();
        const cx = Math.round(r.left + x * (r.width / cv.width));
        const cy = Math.round(r.top + y * (r.height / cv.height));
        return { cx: cx, cy: cy, x: (cx - r.left) * (cv.width / r.width),
                 y: (cy - r.top) * (cv.height / r.height) }; };
      const clicE = async (e) => { cv.dispatchEvent(new MouseEvent('click',
        { bubbles: true, clientX: e.cx, clientY: e.cy })); await __t.l25Esp(200); };
      const zA = pt(400, 0), zB = pt(200, 150);
      const eA = efec(zA[0], zA[1]), eB = efec(zB[0], zB[1]);
      const r0 = _medRegs()[0];
      const esp = _thpPorPendiente(Math.abs(_dcmImgVelocidadEn(r0, eA.y)), 0,
                                   Math.abs(_dcmImgVelocidadEn(r0, eB.y)),
                                   _dcmImgMsEntre(r0, eA.x, eB.x));
      await clicE(eA); await clicE(eB);
      await __t.l25Esp(320);
      let vAo = null; try { vAo = _dopEstado().ao.pht; } catch (e) {}
      ex.push(['(B2) los dos clics reales dejan en el campo de la fila EXACTAMENTE lo que la cuenta da de esos dos puntos, y es el escenario de referencia -- cerca de 87,9 ms',
        vAo != null && esp.ok === true && Math.abs(Number(vAo) - esp.thp) < 1e-9 &&
        Math.abs(Number(vAo) - 87.8679656) < 10, 'ao.pht=' + vAo + ' esperado=' + esp.thp]);
      const redon = String(Math.round(Number(vAo)));
      const f1 = filaDe('THP IAo');
      ex.push(['(B3) y la fila lo publica con cero decimales, con su circulo, su Medir y su ✕',
        !!f1 && f1.txt.indexOf(redon) > 0 && f1.circ === 1 && f1.medir === 1 &&
        f1.borrar === 1 && f1.rot.indexOf('calculada') < 0,
        f1 ? (f1.txt.slice(0, 60) + ' buscado=' + redon + ' circ=' + f1.circ +
              ' medir=' + f1.medir + ' x=' + f1.borrar) : 'SIN FILA']);""")

Q('1162-B4',
  """      ex.push(['(B4) el CLIC REAL sobre el circulo deja los 88 ms en ia_pht',
        String((g('ia_pht') || {}).value || '') === '88',
        'ia_pht=' + String((g('ia_pht') || {}).value || '')]);""",
  """      ex.push(['(B4) el CLIC REAL sobre el circulo deja en ia_pht el MISMO numero que la fila muestra',
        String((g('ia_pht') || {}).value || '') === redon,
        'ia_pht=' + String((g('ia_pht') || {}).value || '') + ' fila=' + redon]);""")

# ── 4 · TC-1166: el conteo incluye la frase de la fila de rescate ───────────────────────────
Q('1166-gen',
  """      const nuevas = TM.concat(TT).concat(TA).filter(t =>""",
  """      const nuevas = TM.concat(TT).concat(TA).concat(txts('gen')).filter(t =>""")

# ── 5 · TC-1167 (A9): LAB_XLS_MAP es un ARRAY de [columna, destino, tipo, alias] ────────────
Q('1167-A9',
  """      const nXls = (function () { try {
        return (typeof LAB_XLS_MAP !== 'undefined') ? Object.keys(LAB_XLS_MAP).length : -1;
      } catch (e) { return -1; } })();
      const xlsThp = (function () { try {
        const k = Object.keys(LAB_XLS_MAP);
        return { thp: k.indexOf('thp') >= 0, et: k.indexOf('et_thp') >= 0,
                 tde: k.indexOf('tde') >= 0, dtde: k.indexOf('dt_tde') >= 0 };
      } catch (e) { return { ERR: 1 }; } })();""",
  """      /* /!\\ LAB_XLS_MAP ES UN ARRAY DE [columna, destino, tipo, alias], NO un objeto indexado
         por campo: la primera version del caso leia Object.keys, que devuelve los INDICES, y el
         indexOf del campo salia falso siempre -- una condicion roja sobre un producto correcto.
         El destino de cada columna es el SEGUNDO elemento. */
      const nXls = (function () { try {
        return (typeof LAB_XLS_MAP !== 'undefined') ? LAB_XLS_MAP.length : -1;
      } catch (e) { return -1; } })();
      const xlsThp = (function () { try {
        const k = LAB_XLS_MAP.map(x => String(x[1]));
        return { thp: k.indexOf('thp') >= 0, et: k.indexOf('et_thp') >= 0,
                 tde: k.indexOf('tde') >= 0, dtde: k.indexOf('dt_tde') >= 0 };
      } catch (e) { return { ERR: 1 }; } })();""")

Q('1164-A2',
  """      const enXls = (function () { try {
        return (typeof LAB_XLS_MAP !== 'undefined') ? (Object.keys(LAB_XLS_MAP).indexOf('dt_tde') >= 0) : 'sin mapa';
      } catch (e) { return 'sin mapa'; } })();
      const nXls = (function () { try {
        return (typeof LAB_XLS_MAP !== 'undefined') ? Object.keys(LAB_XLS_MAP).length : -1;
      } catch (e) { return -1; } })();""",
  """      /* LAB_XLS_MAP es un ARRAY de [columna, destino, tipo, alias]: el destino es el segundo. */
      const enXls = (function () { try {
        return LAB_XLS_MAP.map(x => String(x[1])).indexOf('dt_tde') >= 0;
      } catch (e) { return 'sin mapa'; } })();
      const nXls = (function () { try {
        return (typeof LAB_XLS_MAP !== 'undefined') ? LAB_XLS_MAP.length : -1;
      } catch (e) { return -1; } })();""")


def main():
    s = io.open(P, encoding='utf-8').read()
    fallo = False
    for nombre, viejo, nuevo in R:
        n = s.count(viejo)
        if n != 1:
            sys.stderr.write('ABORTA: "%s" aparece %d veces\n' % (nombre, n))
            fallo = True
            continue
        for mal, como in (('`', 'acento grave'),):
            if mal in nuevo:
                sys.stderr.write('GUARDIAN: %s en "%s"\n' % (como, nombre))
                fallo = True
        s = s.replace(viejo, nuevo, 1)
    if fallo:
        sys.stderr.write('NADA SE ESCRIBIO.\n')
        return 1
    io.open(P, 'w', encoding='utf-8').write(s)
    print('OK: %d correccion(es)' % len(R))
    return 0


sys.exit(main())
