#!/usr/bin/env python3
"""Lote 28 - TAREA 3: dos ayudantes nuevos y los CUATRO casos maduros adaptados.

El colapso de la VCI se toca ahora en la tabla de la VCI -- Distancia -> VCI, cajon 2D -- y no
arriba de la tabla de la tricuspide. Los cuatro casos que lo apretaban por
'[data-dop-vcicol]' dentro del cajon Doppler tienen que seguir al control. NINGUNA condicion se
afloja: las tres que eran denominadores quedan MAS FUERTES, porque ahora exigen ademas que el
selector NO este en el cajon Doppler.

MISMO GUARDIAN: aborta antes de escribir si un parche trae un acento grave o una barra invertida.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
PARCHES = []

# ── (0) los dos ayudantes, al lado de l26VciCol ─────────────────────────────────────────────
PARCHES.append((
"""    l25Herr(pfx, h) {""",
"""    /* == LOTE 28 (TAREA 3) - EL COLAPSO DE LA VCI SE TOCA EN LA TABLA DE LA VCI ============
       Hasta el lote 27 los dos botones vivian ARRIBA de la tabla de la tricuspide, asi que
       cualquier caso con el cajon Doppler abierto los encontraba. Desde esta tanda viven en la
       tabla de la VCI -- Distancia -> VCI, cajon 2D -- y la tabla de la tricuspide conserva el
       RESULTADO con una nota de que colapso se uso.
       Los dos ayudantes ASEGURAN el boton (no lo aprietan a ciegas: d2Modo es un TOGGLE) y
       DEVUELVEN la herramienta que habia, para que el caso siga leyendo el cajon que estaba
       leyendo. Sin eso, la TAREA 2 de este mismo lote esconde el cajon Doppler en cuanto la
       herramienta pasa a Distancia. */
    async l28ColapsoIr() {
      let herr0 = null;
      try { herr0 = _vCon(_vistaA, () => _medHerr); } catch (e) {}
      try { _vCon(_vistaA, () => { if (_medHerr !== 'dist') medHerramienta('dist'); }); } catch (e) {}
      await this.l25Esp(220);
      for (let i = 0; i < 3; i++) {
        let a = null; try { a = _d2Estado().modo; } catch (e) {}
        if (a === 'vci') break;
        try { _vCon(_vistaA, () => d2Modo('vci')); } catch (e) {}
      }
      try { _d2Render(); } catch (e) {}
      await this.l25Esp(240);
      return herr0;
    },
    async l28ColapsoVolver(herr0) {
      if (herr0 && herr0 !== 'dist') {
        try { _vCon(_vistaA, () => medHerramienta(herr0)); } catch (e) {}
        await this.l25Esp(260);
      }
      try { _dopRender(); } catch (e) {}
      try { _d2Render(); } catch (e) {}
      await this.l25Esp(240);
    },
    /* Cuantos botones hay y como estan pintados, SIN dejar el estado cambiado. */
    async l28ColapsoVer() {
      const h0 = await this.l28ColapsoIr();
      const bs = document.querySelectorAll('#d2-cajon [data-dop-vcicol]');
      const pint = Array.prototype.map.call(bs, b => b.getAttribute('data-dop-vcicol') +
        ':' + (b.className.indexOf('btn-primary') >= 0 ? 'ON' : 'off'));
      const enDop = document.querySelectorAll('#dop-cajon [data-dop-vcicol]').length;
      await this.l28ColapsoVolver(h0);
      return { n: bs.length, pint: pint, enDop: enDop };
    },
    /* EL GESTO REAL: el clic sobre la opcion, en su tabla. */
    async l28Colapso(v) {
      const h0 = await this.l28ColapsoIr();
      const b = document.querySelector('#d2-cajon [data-dop-vcicol="' + v + '"]');
      let out = 1;
      if (!b) out = 'NO EXISTE el selector de colapso en la tabla de la VCI';
      else { b.click(); await this.l25Esp(320); }
      await this.l28ColapsoVolver(h0);
      return out;
    },
    l25Herr(pfx, h) {"""))

# ── (1) TC-250 ──────────────────────────────────────────────────────────────────────────────
PARCHES.append((
"""      /* el selector de PVC YA NO EXISTE: se exige que no haya vuelto. */
      R.sinSelectorPvc = cajon.querySelectorAll('[data-dop-pvc]').length === 0;
      /* y el que QUEDA es el del colapso de la VCI, con el vocabulario que pmadEstimar compara */
      _dopEstado().tri.vciDiam = 15; _dopRender(); await esperar(130);
      R.clicColSi = clkDop('[data-dop-vcicol=">50"]'); await esperar(130);""",
"""      /* el selector de PVC YA NO EXISTE: se exige que no haya vuelto. */
      R.sinSelectorPvc = cajon.querySelectorAll('[data-dop-pvc]').length === 0;
      /* ADAPTADO EN EL LOTE 28 (TAREA 3) Y QUEDA MAS FUERTE: el selector del colapso se MUDO a
         la tabla de la VCI -- Distancia -> VCI, cajon 2D -- y aca se exige las DOS mitades: que
         en el cajon Doppler NO haya quedado ninguno, y que el clic en su lugar nuevo siga
         moviendo la PmAD y la PSAP de esta tabla. Sigue siendo POR CLIC, que es el hueco por el
         que paso el defecto del VTI. */
      R.colapsoFueraDelDop = cajon.querySelectorAll('[data-dop-vcicol]').length === 0;
      _dopEstado().tri.vciDiam = 15; _dopRender(); await esperar(130);
      R.clicColSi = await __t.l28Colapso('>50'); await esperar(130);"""))

PARCHES.append((
"""      _dopEstado().tri.vciDiam = 25; _dopRender(); await esperar(130);
      R.clicColNo = clkDop('[data-dop-vcicol="<50"]'); await esperar(130);""",
"""      _dopEstado().tri.vciDiam = 25; _dopRender(); await esperar(130);
      R.clicColNo = await __t.l28Colapso('<50'); await esperar(130);"""))

# ── (2) TC-1140 (A3) ────────────────────────────────────────────────────────────────────────
PARCHES.append((
"""      ex.push(['(A3) el selector de colapso de la VCI QUEDA',
        document.querySelectorAll('[data-dop-vcicol]').length === 2,
        'n=' + document.querySelectorAll('[data-dop-vcicol]').length]);""",
"""      /* ADAPTADO EN EL LOTE 28 (TAREA 3): el selector QUEDA, pero en la tabla de la VCI, y en
         el cajon Doppler NO tiene que haber quedado ninguno -- que es la mitad nueva. */
      const _c28 = await __t.l28ColapsoVer();
      ex.push(['(A3) el selector de colapso de la VCI QUEDA, en la tabla de la VCI y NO en la del Doppler',
        _c28.n === 2 && _c28.enDop === 0,
        'enVci=' + _c28.n + ' enDop=' + _c28.enDop]);"""))

# ── (3) TC-1145 ─────────────────────────────────────────────────────────────────────────────
PARCHES.append((
"""      const bots = document.querySelectorAll('[data-dop-vcicol]');
      ex.push(['DENOMINADOR: el selector de colapso esta a la vista con sus DOS opciones',
        bots.length === 2, 'botones=' + bots.length]);
      if (bots.length !== 2) { window.toast = tOrig; return { extra: ex }; }
      const tocar = async w => { const b = Array.prototype.filter.call(
          document.querySelectorAll('[data-dop-vcicol]'), x => x.getAttribute('data-dop-vcicol') === w)[0];
        if (!b) return false; b.click(); await __t.l25Esp(520); return true; };""",
"""      /* ADAPTADO EN EL LOTE 28 (TAREA 3): el selector vive en la tabla de la VCI. El
         denominador queda MAS FUERTE -- exige las dos opciones ahi Y cero en el cajon Doppler. */
      const bots28 = await __t.l28ColapsoVer();
      ex.push(['DENOMINADOR: el selector de colapso esta en la tabla de la VCI con sus DOS opciones, y NO en la del Doppler',
        bots28.n === 2 && bots28.enDop === 0,
        'enVci=' + bots28.n + ' enDop=' + bots28.enDop]);
      if (bots28.n !== 2) { window.toast = tOrig; return { extra: ex }; }
      const tocar = async w => (await __t.l28Colapso(w)) === 1;"""))

PARCHES.append((
"""      const pint = Array.prototype.map.call(document.querySelectorAll('[data-dop-vcicol]'),
        b => b.getAttribute('data-dop-vcicol') + ':' + (b.className.indexOf('btn-primary') >= 0 ? 'ON' : 'off'));""",
"""      const pint = (await __t.l28ColapsoVer()).pint;"""))

# ── (4) TC-1148 ─────────────────────────────────────────────────────────────────────────────
PARCHES.append((
"""      ex.push(['DENOMINADOR: el cajon esta en tricuspide con su selector de colapso',
        (function () { try { return _dopEstado().modo === 'tri'; } catch (e) { return false; } })() &&
        document.querySelectorAll('[data-dop-vcicol]').length === 2,
        'modo=' + (function () { try { return _dopEstado().modo; } catch (e) { return 'ERR'; } })() +
        ' sel=' + document.querySelectorAll('[data-dop-vcicol]').length]);""",
"""      /* ADAPTADO EN EL LOTE 28 (TAREA 3): el selector de colapso se mudo a la tabla de la VCI,
         asi que el denominador de este caso es el cajon en tricuspide -- que es lo que mide -- y
         el selector en SU tabla nueva. */
      const _s28 = await __t.l28ColapsoVer();
      ex.push(['DENOMINADOR: el cajon esta en tricuspide y el selector de colapso en la tabla de la VCI',
        (function () { try { return _dopEstado().modo === 'tri'; } catch (e) { return false; } })() &&
        _s28.n === 2 && _s28.enDop === 0,
        'modo=' + (function () { try { return _dopEstado().modo; } catch (e) { return 'ERR'; } })() +
        ' enVci=' + _s28.n + ' enDop=' + _s28.enDop]);"""))


def main():
    s = io.open(P, encoding='utf-8').read()
    for viejo, nuevo in PARCHES:
        for mal, como in (('`', 'acento grave'), ('\\', 'barra invertida')):
            if mal in nuevo:
                sys.stderr.write('GUARDIAN: %s en un parche -- no se escribe nada\n' % como)
                return 1
    for viejo, nuevo in PARCHES:
        n = s.count(viejo)
        if n != 1:
            sys.stderr.write('ANCLA x%d -- no se escribe nada:\n%s\n' % (n, viejo[:150]))
            return 1
        s = s.replace(viejo, nuevo)
    io.open(P, 'w', encoding='utf-8').write(s)
    print('OK: %d parches' % len(PARCHES))
    return 0


sys.exit(main())
