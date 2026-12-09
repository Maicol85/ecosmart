#!/usr/bin/env python3
"""Lote 29 - inserta los casos nuevos y el ayudante del visor espectral. MISMO GUARDIAN.

Aborta ANTES de escribir si algun cuerpo trae un acento grave o una barra invertida: el cuerpo
de un caso es un template literal, asi que un backtick cierra la cadena y el archivo deja de
parsear con un SyntaxError que apunta decenas de lineas ANTES del culpable, y una barra
invertida no sobrevive a la escritura. Es la trampa que esta casa paga desde cuarenta y ocho
tandas, y L26-h la dejo escrita como regla: todo lo que entra al cuerpo de un caso pasa por aca.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
ANCLA = "caso('TC-1141',"
CASOS = []

# ══ EL AYUDANTE: el visor con un trazo espectral sintetico y numeros exactos ════════════════
AYU_ANCLA = """    /* == LOTE 26 (TAREA 4) - EL COLAPSO DE LA VCI SE SIEMBRA EN EL CAMPO DEL INFORME ========="""

AYU_NUEVO = r"""    /* ══ LOTE 29 — EL VISOR CON UN TRAZO ESPECTRAL SINTETICO, Y NUMEROS EXACTOS ═════════════
       Mismo molde que l25Visor -un cineloop de ocho cuadros de 600x500, sin un dato de ningun
       paciente-. Lo que cambia es la REGION: espectral DECLARADA (fmt 3), eje X en segundos
       (ux 4) y eje Y en cm/s (uy 7), con dx = 0,003 s/px -o sea 3 ms por pixel- y dy = -2 cm/s
       por pixel, que es el signo que la norma pide para un Doppler (C.8.5.5.1.17).
       La linea de cero cae en y0 + ry0 = 0 + 250 = 250, que es lo que devuelve el dueno unico
       _dcmImgBaseY: ry0 es un DESPLAZAMIENTO desde el borde de arriba del recuadro y no una fila
       absoluta, que es la leccion de P10.
       Con esos numeros, 200 px por encima de la base valen 400 cm/s y 100 px de corrimiento
       horizontal son 300 ms: el caso de referencia del pedido -pico 400 cm/s y recta que llega
       al cero 300 ms despues del pico- se marca con dos clics de coordenadas ENTERAS. Y para la
       otra orientacion del trazo el caso pone el pico por DEBAJO de la base, sin otra region:
       la misma escala, leida en modulo, da el mismo THP. */
    async l29Visor() {
      const jpg = new Uint8Array([255, 216, 255, 217]);
      const REG = [{ fmt: 3, tipo: 3, ux: 4, uy: 7, dx: 0.003, dy: -2,
                     x0: 0, y0: 0, x1: 600, y1: 500, rx0: 0, ry0: 250, rvy: 0 }];
      const mk = n => ({ nombre: n, cuadros: 8,
        d: { frags: Array(8).fill(jpg), cols: 600, filas: 500, msCuadro: 40, regiones: REG } });
      try { limpiarCampos(true); } catch (e) {}
      try { imgVaciar(); } catch (e) {}
      try { cineCerrar(); } catch (e) {}
      await this.l25Esp(260);
      try { const o = document.getElementById('cine-ov');
        if (o) { o.classList.remove('cine-max'); o.classList.remove('cine-sinpanel'); } } catch (e) {}
      this.set('peso', '70'); this.set('talla', '170');
      await this.l25Esp(140);
      try { _cineAbrir([mk('DOP-fix')]); } catch (e) { return { ok: false, diag: String(e).slice(0, 90) }; }
      await this.l25Esp(420);
      const pfx = (typeof _vistaA !== 'undefined' && _vistaA && _vistaA.pfx) ? _vistaA.pfx : '';
      try { if (!_medOn) document.getElementById(pfx + 'cine-medir').click(); } catch (e) {}
      await this.l25Esp(320);
      try { const c = document.getElementById('cine-paneles');
        if (c) { c.style.setProperty('flex-direction', 'row', 'important');
          Array.prototype.forEach.call(c.children, x => x.style.setProperty('display', 'flex', 'important')); } } catch (e) {}
      try { _vSlotSync(); } catch (e) {}
      await this.l25Esp(320);
      const ok = !!(typeof _medOn !== 'undefined' && _medOn && document.getElementById(pfx + 'cine-med'));
      return { ok: ok, pfx: pfx, base: 250, cms: 2, ms: 3,
               diag: 'medOn=' + (typeof _medOn !== 'undefined' ? _medOn : '?') };
    },

    /* == LOTE 26 (TAREA 4) - EL COLAPSO DE LA VCI SE SIEMBRA EN EL CAMPO DEL INFORME ========="""

# ══ TC-1160 — TAREA 2: la cuenta pura ═══════════════════════════════════════════════════════
CASOS.append(("TC-1160",
 "Lote 29 (TAREA 2): el THP sale de la PENDIENTE y no del intervalo -- la cuenta pura da los "
 "numeros de referencia del pedido (pico 400 cm/s, recta al cero 300 ms despues: TDE 300 ms, "
 "THP 87,9 ms), un segundo punto DISTINTO sobre la MISMA recta da el MISMO THP, los tres casos "
 "invalidos se contestan con su motivo y no devuelven un numero, y la linea de cero sale del "
 "dueno unico, que la lee RELATIVA al recuadro",
r"""
  return (async () => {
    const ex = [];
    const hay = (typeof window._thpPorPendiente === 'function');
    ex.push(['DENOMINADOR: este arbol trae el dueno unico de la cuenta del THP', hay,
      hay ? 'si' : 'no existe _thpPorPendiente']);
    if (!hay) return { extra: ex };
    const F = window.THP_FACTOR;
    const cerca = (a, b, t) => (a != null && isFinite(a) && Math.abs(a - b) <= t);

    /* (A1) LA CONSTANTE es el factor geometrico exacto, no un 0,29 redondeado */
    ex.push(['(A1) la constante de la herramienta es 1 - 1/raiz(2), exacta',
      cerca(F, 0.2928932188134524, 1e-12), 'THP_FACTOR=' + F]);

    /* (A2) EL CASO DE REFERENCIA DEL PEDIDO, con la recta llegando al cero */
    const r1 = _thpPorPendiente(400, 0, 0, 300);
    ex.push(['(A2) pico 400 cm/s y recta al cero 300 ms despues: TDE 300 ms y THP 87,9 ms',
      r1.ok === true && cerca(r1.tde, 300, 1e-9) && cerca(r1.thp, 87.8679656, 1e-5),
      'ok=' + r1.ok + ' tde=' + r1.tde + ' thp=' + r1.thp]);

    /* (A3) OTRO PUNTO DE LA MISMA RECTA: el THP no puede cambiar */
    const r2 = _thpPorPendiente(400, 0, 200, 150);
    const r3 = _thpPorPendiente(400, 0, 80, 240);
    ex.push(['(A3) dos segundos puntos DISTINTOS de la MISMA recta dan el MISMO THP',
      r2.ok === true && r3.ok === true &&
      cerca(r2.thp, r1.thp, 1e-9) && cerca(r3.thp, r1.thp, 1e-9) &&
      cerca(r2.tde, 300, 1e-9) && cerca(r3.tde, 300, 1e-9),
      'thp1=' + r1.thp + ' thp2=' + r2.thp + ' thp3=' + r3.thp]);

    /* (A4)(A5)(A6) LOS TRES CASOS INVALIDOS QUE EL PEDIDO NOMBRA */
    const mAb = _thpPorPendiente(400, 0, 400, 150);
    const mArr = _thpPorPendiente(400, 0, 500, 150);
    ex.push(['(A4) el segundo punto NO mas abajo que el pico: no devuelve numero y dice por que',
      mAb.ok === false && mArr.ok === false &&
      String(mAb.motivo || '').length > 10 && mAb.thp === undefined,
      'igual=' + mAb.ok + ' arriba=' + mArr.ok + ' motivo=' + String(mAb.motivo || '').slice(0, 60)]);
    const mT = _thpPorPendiente(400, 0, 200, -150);
    const mT0 = _thpPorPendiente(400, 0, 200, 0);
    ex.push(['(A5) el segundo punto NO mas tarde en el tiempo: tampoco',
      mT.ok === false && mT0.ok === false && String(mT.motivo || '').length > 10,
      'antes=' + mT.ok + ' mismo=' + mT0.ok + ' motivo=' + String(mT.motivo || '').slice(0, 60)]);
    const mP = _thpPorPendiente(0, 0, 0, 150);
    ex.push(['(A6) el pico sobre la linea de base: tampoco, y el motivo lo nombra',
      mP.ok === false && String(mP.motivo || '').indexOf('pico') >= 0,
      'ok=' + mP.ok + ' motivo=' + String(mP.motivo || '').slice(0, 70)]);

    /* (B1) CONTROL: la funcion NO dice no a todo */
    const okC = _thpPorPendiente(350, 10, 100, 210);
    ex.push(['(B1) CONTROL: una pendiente de bajada valida SI devuelve numero',
      okC.ok === true && okC.thp > 0 && okC.tde > 0,
      'ok=' + okC.ok + ' thp=' + okC.thp + ' tde=' + okC.tde]);

    /* (B2) CONTROL: el THP es una FRACCION del TDE y no el TDE */
    ex.push(['(B2) CONTROL: el THP NO es el TDE -- es el 29,3 por ciento de el',
      r1.thp < r1.tde && cerca(r1.thp / r1.tde, 0.2928932188134524, 1e-9),
      'cociente=' + (r1.thp / r1.tde)]);

    /* == LA RESPUESTA DE LA TAREA 1, FIJADA EN EL CODIGO ==================================
       La linea de cero existe y sale de UN dueno, que la lee RELATIVA al borde de arriba del
       recuadro -- que es el defecto que P10 corrigio y lo que hace posible todo este lote. */
    const hayBase = (typeof window._dcmImgBaseY === 'function');
    ex.push(['(C1) la linea de cero tiene un dueno unico y es RELATIVA al recuadro',
      hayBase && _dcmImgBaseY({ y0: 370, ry0: 60 }) === 430 &&
      _dcmImgBaseY({ y0: 0, ry0: 250 }) === 250,
      'hay=' + hayBase + ' 370+60=' + (hayBase ? _dcmImgBaseY({ y0: 370, ry0: 60 }) : '?')]);
    const vOk = (function () {
      try {
        const r = { ux: 4, uy: 7, dx: 0.003, dy: -2, x0: 0, y0: 0, x1: 600, y1: 500,
                    rx0: 0, ry0: 250, rvy: 0 };
        return { arriba: _dcmImgVelocidadEn(r, 50), base: _dcmImgVelocidadEn(r, 250),
                 abajo: _dcmImgVelocidadEn(r, 450), reg: _dcmImgRegionVelocidad(r) };
      } catch (e) { return { ERR: String(e).slice(0, 60) }; }
    })();
    ex.push(['(C2) y de ella sale la velocidad: 400 cm/s arriba, 0 en la base y -400 abajo',
      vOk.arriba === 400 && vOk.base === 0 && vOk.abajo === -400 && vOk.reg === true,
      JSON.stringify(vOk)]);
    /* (C3) el segundo camino: la calibracion a mano da LAS DOS COSAS, escala y cero */
    const cal = (typeof window._medCalVelDos === 'function')
      ? _medCalVelDos(50, 400, 250, 0) : null;
    ex.push(['(C3) y el segundo camino -calibrar a mano- da la escala Y la posicion del cero',
      !!cal && cerca(cal.cmsPorPx, 2, 1e-9) && cerca(cal.y0, 250, 1e-9),
      cal ? ('k=' + cal.cmsPorPx + ' y0=' + cal.y0) : 'sin _medCalVelDos']);
    return { extra: ex };
  })();
"""))

# ══ TC-1161 — TAREA 2: el gesto real ════════════════════════════════════════════════════════
CASOS.append(("TC-1161",
 "Lote 29 (TAREA 2): el THP por pendiente con CLICS REALES sobre una imagen calibrada -- la "
 "herramienta existe en el grupo Doppler, dos clics (pico y punto de la bajada) dejan THP 87,9 "
 "ms y TDE 300 ms, un segundo punto distinto de la MISMA recta da lo mismo, con el trazo hacia "
 "ABAJO de la linea de cero tambien, un gesto invalido no guarda nada y la herramienta Tiempo "
 "sobre los MISMOS dos clics sigue dando el INTERVALO y no el THP",
r"""
  return (async () => {
    const ex = []; const g = id => document.getElementById(id);
    const tOrig = window.toast; window.toast = () => {};
    const avOrig = window.avisoProp; let cartel = null;
    window.avisoProp = (t, c) => { cartel = String(t) + ' | ' + String(c); };
    try {
      const d = await __t.l29Visor();
      ex.push(['DENOMINADOR: el visor abrio sobre un trazo espectral sintetico', d.ok, d.diag]);
      if (!d.ok) return { extra: ex };
      const P = d.pfx, cv = g(P + 'cine-med');
      ex.push(['DENOMINADOR: el lienzo de medicion existe', !!cv, 'cv=' + !!cv]);
      if (!cv) return { extra: ex };
      const ac = (x, y) => { const r = cv.getBoundingClientRect();
        return { clientX: r.left + x * (r.width / cv.width), clientY: r.top + y * (r.height / cv.height) }; };
      const clic = async (x, y) => { cv.dispatchEvent(new MouseEvent('click',
        Object.assign({ bubbles: true }, ac(x, y)))); await __t.l25Esp(200); };
      /* (v, t) -> pixel, con la base en 250, 2 cm/s por px y 3 ms por px. */
      const pt = (v, t, inv) => [100 + t / 3, inv ? (250 + v / 2) : (250 - v / 2)];
      const herr = h => { try { _vCon(_vistaA, () => medHerramienta(h)); } catch (e) {} };
      const ults = () => { try { const A = _vCon(_vistaA, () => _medTiempos);
        return (A && A.length) ? A[A.length - 1] : null; } catch (e) { return null; } };
      const limpiar = () => { try { _vCon(_vistaA, () => { _medTiempos.length = 0; _medPuntos = []; }); } catch (e) {} };
      const cerca = (a, b, t) => (a != null && isFinite(a) && Math.abs(a - b) <= t);

      /* DENOMINADOR: el boton de la herramienta esta en la barra */
      const bt = g(P + 'cine-med-thp');
      ex.push(['DENOMINADOR: la herramienta THP existe en la barra del visor', !!bt,
        'boton=' + !!bt]);
      herr('thp');
      await __t.l25Esp(260);
      let hAct = null; try { hAct = _vCon(_vistaA, () => _medHerr); } catch (e) {}
      ex.push(['DENOMINADOR: la herramienta quedo elegida y NO cayo al defecto',
        hAct === 'thp', 'herr=' + hAct]);
      if (hAct !== 'thp') return { extra: ex };

      /* (A1) EL GESTO REAL: pico 400 cm/s y punto de la recta a 150 ms, 200 cm/s */
      limpiar(); cartel = null;
      let p = pt(400, 0, false), q = pt(200, 150, false);
      await clic(p[0], p[1]); await clic(q[0], q[1]);
      const m1 = ults();
      ex.push(['(A1) dos clics reales -pico y bajada- dejan THP 87,9 ms y TDE 300 ms',
        !!m1 && cerca(m1.thp, 87.8679656, 0.02) && cerca(m1.tde, 300, 0.05) &&
        cerca(m1.v0, 400, 0.01) && cerca(m1.v1, 200, 0.01) && cartel === null,
        'm=' + JSON.stringify(m1 ? { thp: m1.thp, tde: m1.tde, v0: m1.v0, v1: m1.v1 } : null) +
        ' cartel=' + cartel]);

      /* (A2) OTRO PUNTO DE LA MISMA RECTA */
      limpiar();
      q = pt(80, 240, false);
      await clic(p[0], p[1]); await clic(q[0], q[1]);
      const m2 = ults();
      ex.push(['(A2) un segundo punto DISTINTO de la MISMA recta da el MISMO THP',
        !!m2 && cerca(m2.thp, 87.8679656, 0.02) && cerca(m2.tde, 300, 0.05),
        'thp=' + (m2 ? m2.thp : null) + ' tde=' + (m2 ? m2.tde : null)]);

      /* (A3) LA OTRA ORIENTACION: el trazo por DEBAJO de la linea de cero */
      limpiar();
      const pi = pt(400, 0, true), qi = pt(200, 150, true);
      await clic(pi[0], pi[1]); await clic(qi[0], qi[1]);
      const m3 = ults();
      ex.push(['(A3) con el trazo hacia ABAJO de la linea de cero da el MISMO THP',
        !!m3 && cerca(m3.thp, 87.8679656, 0.02) && cerca(m3.v0, 400, 0.01),
        'thp=' + (m3 ? m3.thp : null) + ' v0=' + (m3 ? m3.v0 : null) +
        ' y=' + pi[1] + '/' + qi[1]]);

      /* (A4) GESTO INVALIDO: el segundo clic POR ENCIMA del pico -- nada se guarda */
      limpiar(); cartel = null;
      const qmal = pt(500, 150, false);
      await clic(p[0], p[1]); await clic(qmal[0], qmal[1]);
      let nTras = 0; try { nTras = _vCon(_vistaA, () => _medTiempos.length); } catch (e) {}
      ex.push(['(A4) el segundo punto POR ENCIMA del pico: no se guarda nada y sale el motivo',
        nTras === 0 && cartel !== null && String(cartel).indexOf('abajo') >= 0,
        'n=' + nTras + ' cartel=' + String(cartel).slice(0, 90)]);

      /* (A5) GESTO INVALIDO: el segundo clic MAS TEMPRANO */
      limpiar(); cartel = null;
      await clic(p[0], p[1]); await clic(p[0] - 40, p[1] + 60);
      let nTras2 = 0; try { nTras2 = _vCon(_vistaA, () => _medTiempos.length); } catch (e) {}
      ex.push(['(A5) y el segundo punto mas TEMPRANO en el tiempo: tampoco',
        nTras2 === 0 && cartel !== null, 'n=' + nTras2 + ' cartel=' + String(cartel).slice(0, 80)]);

      /* (B1) CONTROL -- EL NUCLEO DEL LOTE: la herramienta Tiempo sobre los MISMOS dos clics
         sigue dando el INTERVALO (150 ms) y no el THP. Son dos medidas distintas. */
      limpiar(); cartel = null;
      herr('tiempo'); await __t.l25Esp(240);
      q = pt(200, 150, false);
      await clic(p[0], p[1]); await clic(q[0], q[1]);
      const mt = ults();
      ex.push(['(B1) CONTROL: la herramienta Tiempo sobre los MISMOS dos clics da el INTERVALO de 150 ms, no el THP',
        !!mt && mt.thp == null && cerca(mt.ms, 150, 0.05),
        'ms=' + (mt ? mt.ms : null) + ' thp=' + (mt ? mt.thp : null)]);

      /* (C1) la medicion guarda lo que el dibujo necesita: el segundo punto y la linea de cero */
      ex.push(['(C1) una medicion de THP guarda el segundo punto y la fila del cero, que es lo que el dibujo usa',
        !!m1 && m1.by != null && isFinite(m1.by) && m1.y0 === 250,
        'by=' + (m1 ? m1.by : null) + ' y0=' + (m1 ? m1.y0 : null)]);
    } finally {
      window.toast = tOrig; window.avisoProp = avOrig;
      try { cineDescartar(); } catch (e) {}
    }
    return { extra: ex };
  })();
"""))


def main():
    s = io.open(P, encoding='utf-8').read()
    if s.count(ANCLA) != 1:
        sys.stderr.write('ANCLA x%d -- no se escribe nada\n' % s.count(ANCLA))
        return 1
    if s.count(AYU_ANCLA) != 1:
        sys.stderr.write('ANCLA del ayudante x%d -- no se escribe nada\n' % s.count(AYU_ANCLA))
        return 1
    for mal, como in (('`', 'acento grave'), ('\\', 'barra invertida')):
        if mal in AYU_NUEVO:
            sys.stderr.write('GUARDIAN: %s en el ayudante -- no se escribe nada\n' % como)
            return 1
    for cid, nom, cuerpo in CASOS:
        for mal, como in (('`', 'acento grave'), ('\\', 'barra invertida')):
            if mal in cuerpo or mal in nom:
                sys.stderr.write('GUARDIAN: %s en %s -- no se escribe nada\n' % (como, cid))
                return 1
        if ("caso('" + cid + "'") in s:
            sys.stderr.write('%s ya existe -- no se escribe nada\n' % cid)
            return 1
    s = s.replace(AYU_ANCLA, AYU_NUEVO, 1)
    bloque = ''
    for cid, nom, cuerpo in CASOS:
        bloque += "caso('" + cid + "', '" + nom + "', `" + cuerpo + "`);\n\n"
    s = s.replace(ANCLA, bloque + ANCLA, 1)
    io.open(P, 'w', encoding='utf-8').write(s)
    print('OK: %d caso(s) insertado(s) + el ayudante' % len(CASOS))
    return 0


sys.exit(main())
