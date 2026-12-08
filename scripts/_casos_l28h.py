#!/usr/bin/env python3
"""Lote 28 - los rojos que destapo la SUITE COMPLETA, uno por uno, mas los DOS huecos de
cobertura que destaparon las mutaciones 04 y 21.

Ninguno aparecio en el A/B ni corriendo los casos aislados: es exactamente la razon por la que
esta casa corre la suite entera antes de cerrar. NINGUNA condicion se afloja -- tres quedan mas
fuertes y dos corrigen defectos de los propios casos. Se clasifican asi:

  CONSECUENCIA AUTORIZADA DE LA TAREA 2 (la revancha de P13-1g, que el medico pidio revertir):
    TC-1023 y TC-887 -- las dos condiciones que AFIRMABAN P13 (1g). La de TC-887 ya venia
      marcada en su propio comentario como «INVERTIDO EN P13 (1g) ... falla por los dos lados»:
      la orden del 08/12 la devuelve a su forma original. Las dos ganan la mitad que P13
      protegia: que el dato NO se pierda.
    TC-1141 -- su bloque del Diam TSVI aseguraba el MODO del cajon Doppler pero no la
      HERRAMIENTA, y hasta el lote 27 el cajon se dibujaba igual por el respaldo por valores.
    TC-1121 -- (C7) leia la variable cAo (el cajon 2D) donde queria cAoD (la tabla aortica del
      Doppler): pasaba porque el OTRO cajon estaba visible al mismo tiempo y su circulo de la FC
      estaba en el DOM. Es un defecto DEL CASO que la TAREA 2 destapo.

  CONSECUENCIA AUTORIZADA DE LA TAREA 4 (las filas de Area ganaron campo propio):
    TC-1122 -- (B4) exigia CERO botones en esas filas; la orden los pide. Queda mas fuerte: se
      exige el numero y la ✕ en las cuatro Y que ninguna lleve «Medir».
    TC-891  -- la etiqueta «medida» de f[7] solo se dibuja en la rama CALCULADA, y esas filas ya
      no son calculadas. DECISION DEL MEDICO (08/12): «la palabra medida no se repone; las filas
      de Area quedan con el mismo formato que todas las demas». Lo que la condicion protegia --
      que no digan «calculada» -- sigue valiendo y es lo que se mide ahora.

  CONSECUENCIA AUTORIZADA DE LA TAREA 3:
    TC-908 -- su denominador buscaba la cadena 'PmAD' en el cajon, y la NOTA que la TAREA 3
      agrega la contiene siempre. Pasa a buscar la FILA.

  MIS PROPIOS CASOS, por la trampa del TOGGLE:
    TC-1151 y TC-1154 -- d2Modo y dopModo ALTERNAN y el modo que deja el caso anterior VIAJA
      (_d2Limpiar conserva modo a proposito). Los dos pasaban 1/1 aislados. Dos ayudantes nuevos
      FUERZAN el ciclo, que es lo unico que garantiza que d2Modo corra -- y de el sale el
      auto-armado de la TAREA 5.

  LOS DOS HUECOS QUE DESTAPARON LAS MUTACIONES:
    04 -- la visibilidad del cajon 2D preguntando por la vista ACTIVA en vez de por ALGUNA
      sobrevivio porque la ventana del arnes mide 756 px, asi que _V es siempre la vista A -- y
      en la escena de TC-1151 (D1) la A es justo la que tiene Distancia. Hace falta la escena
      INVERSA: la A en Area y la B en Distancia.
    21 -- _medFacVD sin la guarda del area sistolica sobrevivio porque el pintor le pasa
      undefined, y Number(undefined) es NaN, que isFinite ya rechaza. La guarda sirve para null y
      para la cadena vacia, que es por donde entran OTROS llamadores. Hace falta llamarla directo.

  TC-1144 NO SE TOCA, y es por la decision del medico del 08/12: la fila VACIA desaparece de la
  otra vista en cuanto alguna tiene valor, asi que (D1) vuelve a pasar tal como esta escrita.
"""
import io
import sys

P = 'scripts/test_clinico.mjs'
PARCHES = []

# -- (0) los dos ayudantes que fuerzan el ciclo del selector --------------------------------
PARCHES.append((
"""    async l28ColapsoIr() {""",
"""    /* == LOTE 28 - ABRIR UNA ESTRUCTURA DE VERDAD, NO «ASEGURARLA» ==========================
       d2Modo y dopModo ALTERNAN, y el modo que deja el caso anterior VIAJA: _d2Limpiar conserva
       modo a proposito. Un bucle que corta cuando el modo YA es el pedido no aprieta nada -- y
       entonces d2Modo no corre, que es de donde sale el auto-armado de la TAREA 5.
       Estos dos CIERRAN lo que haya abierto y abren el pedido, asi que la funcion corre siempre.
       Lo pagaron TC-1151 y TC-1154, los dos pasando 1/1 aislados y rojos en su lote. */
    async l28AbrirD2(pfx, m) {
      const cl = async (k) => { const b = document.getElementById(pfx + 'cine-est-' + k);
        if (b) b.click(); await this.l25Esp(280); };
      let a = null; try { a = _d2Estado().modo; } catch (e) {}
      if (a) await cl(a);
      await cl(m);
      try { return _d2Estado().modo; } catch (e) { return null; }
    },
    async l28AbrirDop(pfx, m) {
      const cl = async (k) => { const b = document.getElementById(pfx + 'cine-est-' + k);
        if (b) b.click(); await this.l25Esp(280); };
      let a = null; try { a = _dopEstado().modo; } catch (e) {}
      if (a) await cl(a);
      await cl(m);
      try { return _dopEstado().modo; } catch (e) { return null; }
    },
    async l28ColapsoIr() {"""))

# -- (1) TC-1023 ----------------------------------------------------------------------------
PARCHES.append((
"""      ['(1g) y con valores no se esconde al pasar a Doppler',   R.g_sigueConValores === true, R.g_sigueConValores],""",
"""      /* ADAPTADA EN EL LOTE 28 (TAREA 2) Y VUELVE A SU FORMA ORIGINAL: la orden del 08/12
         revierte P13 (1g) -- «cada tabla existe solo en el boton que le corresponde. Al cambiar
         de boton, la tabla anterior se oculta pero sus datos se conservan». Asi que con las dos
         vistas en Velocidad el cajon 2D se ESCONDE, y lo que hay que exigir es ademas que el dato
         NO se haya perdido, que es la mitad que P13 protegia y que sigue valiendo. */
      ['(1g) al pasar a Doppler el cajon 2D se esconde Y el dato se conserva',
                                                               R.g_sigueConValores === false &&
                                                               _d2Valor('vd.tapse') === 19,
                                                               'visible=' + R.g_sigueConValores +
                                                               ' tapse=' + _d2Valor('vd.tapse')],"""))

# -- (2) TC-887 -----------------------------------------------------------------------------
PARCHES.append((
"""      /* ⚠️ INVERTIDO EN P13 (1g): por orden del medico, «la tabla de medidas queda fija junto a
         su visor: no se esconde mientras se mide». Un cajon CON VALORES se queda a la vista con
         cualquier herramienta — antes pasar a Velocidad para medir un VTI se llevaba de pantalla
         el TAPSE recien medido. La condicion exigia que se ocultara; hoy exige lo contrario, asi
         que falla por los dos lados. */
      ['(A7) P13 1g: pasando a Doppler el cajon 2D SIGUE a la vista con su valor',
                                                           R.c_ocultoEnDop === false, R.c_ocultoEnDop],""",
"""      /* ⚠️ INVERTIDA DOS VECES, Y LA SEGUNDA LA DEVUELVE A SU FORMA ORIGINAL. P13 (1g) la habia
         dado vuelta por orden del medico —«la tabla de medidas queda fija junto a su visor: no se
         esconde mientras se mide»— y la orden del 08/12 (lote 28, TAREA 2) revierte esa decision
         con estas palabras: «cada tabla existe solo en el boton que le corresponde. Al cambiar de
         boton, la tabla anterior se oculta pero sus datos se conservan».
         Lo que P13 protegia -- que el TAPSE recien medido no se pierda -- sigue valiendo y se
         mide en la condicion de abajo, que no se toco: el dato vuelve puesto. */
      ['(A7) pasando a Doppler el cajon 2D se OCULTA (lote 28, TAREA 2)',
                                                           R.c_ocultoEnDop === true, R.c_ocultoEnDop],"""))

# -- (3) TC-1121 ----------------------------------------------------------------------------
PARCHES.append((
"""      ex.push(['(C7) y la FC lleva circulo en cualquiera de las tablas',
        cPul.indexOf('gen.fc') >= 0 && cMit.indexOf('gen.fc') >= 0 && cAo.indexOf('gen.fc') >= 0,
        'pul=' + String(cPul.indexOf('gen.fc') >= 0) + ' mit=' + String(cMit.indexOf('gen.fc') >= 0)]);""",
"""      /* CORREGIDA EN EL LOTE 28 (TAREA 2): leia cAo -- los circulos del cajon 2D, grupo Aorta --
         donde queria cAoD, la tabla AORTICA del Doppler. Pasaba por casualidad: mientras el caso
         miraba el grupo 2D, el cajon Doppler estaba TAMBIEN visible por el respaldo por valores,
         asi que el circulo de la FC estaba en el DOM igual. Con la regla del boton activo esa
         casualidad se termino y el defecto del caso quedo a la vista. La FC es una fila SUELTA
         del cajon Doppler: las tablas que la llevan son las de ese cajon. */
      ex.push(['(C7) y la FC lleva circulo en cualquiera de las tablas del cajon Doppler',
        cPul.indexOf('gen.fc') >= 0 && cMit.indexOf('gen.fc') >= 0 && cAoD.indexOf('gen.fc') >= 0,
        'pul=' + String(cPul.indexOf('gen.fc') >= 0) + ' mit=' + String(cMit.indexOf('gen.fc') >= 0) +
        ' ao=' + String(cAoD.indexOf('gen.fc') >= 0)]);"""))

# -- (4) TC-1122 ----------------------------------------------------------------------------
PARCHES.append((
"""      ex.push(['(B4) y esas filas NO ganan botones de medir, borrar ni editar',
        document.querySelectorAll('#cine-ov [data-areas-armar],#cine-ov [data-areas-borrar],#cine-ov [data-areas-corr]').length === 0,
        'botones=' + document.querySelectorAll('#cine-ov [data-areas-armar],#cine-ov [data-areas-borrar],#cine-ov [data-areas-corr]').length]);""",
"""      /* INVERTIDA EN EL LOTE 28 (TAREA 4), por orden del medico: «toda fila de medicion de 2D y
         Doppler sigue el mismo formato ... Tocar el guion permite escribir el valor a mano» y
         «ninguna fila queda sin ✕». Lo que NO cambia -- y es la mitad que esta condicion sigue
         protegiendo -- es que esas filas no llevan «Medir»: el gesto queda armado al tocar la
         estructura, asi que data-areas-armar tiene que seguir en CERO. */
      ex.push(['(B4) esas filas ganan el numero que se toca y su ✕, y NINGUNA lleva «Medir»',
        document.querySelectorAll('#cine-ov [data-areas-armar]').length === 0 &&
        document.querySelectorAll('#cine-ov [data-areas-corr]').length === 4 &&
        document.querySelectorAll('#cine-ov [data-areas-borrar]').length === 4,
        'armar=' + document.querySelectorAll('#cine-ov [data-areas-armar]').length +
        ' corr=' + document.querySelectorAll('#cine-ov [data-areas-corr]').length +
        ' x=' + document.querySelectorAll('#cine-ov [data-areas-borrar]').length]);"""))

# -- (5) TC-908 -----------------------------------------------------------------------------
PARCHES.append((
"""      R.antesSinPmAD = cj0 ? (cj0.innerHTML.indexOf('PmAD') < 0) : null;""",
"""      /* ADAPTADO EN EL LOTE 28 (TAREA 3): buscaba la CADENA 'PmAD' en todo el cajon, y la NOTA
         que esa tarea agrega -- «Falta el colapso de la VCI para estimar la PmAD» / «PmAD
         estimada con colapso ...» -- la contiene siempre. Lo que el denominador quiere decir es
         que no hay FILA de PmAD todavia, asi que busca la fila por su rotulo. Queda mas preciso. */
      R.antesSinPmAD = cj0 ? (cj0.innerHTML.indexOf('PmAD (VCI') < 0) : null;"""))

# -- (6) TC-1141: la HERRAMIENTA, no solo el modo ------------------------------------------
PARCHES.append((
"""      try { _vCon(_vistaA, () => { if (_dopEstado().modo !== 'ao') dopModo('ao'); }); } catch (e) {}
      await esp(320);
      const cd = document.querySelector('[data-med-circ="ao.diam"]');""",
"""      /* ADAPTADO EN EL LOTE 28 (TAREA 2): se asegura tambien la HERRAMIENTA. Este bloque venia
         de otra y hasta el lote 27 el cajon Doppler se dibujaba igual porque lo sostenia el
         respaldo por VALORES; desde la TAREA 2 cada tabla vive solo en su boton, asi que sin este
         gesto la fila del Diam TSVI no esta en pantalla y el denominador tiene razon en caer. */
      try { _vCon(_vistaA, () => { if (_medGrupo !== 'dop') medGrupoToggle('dop'); }); } catch (e) {}
      await esp(260);
      try { _vCon(_vistaA, () => { if (_dopEstado().modo !== 'ao') dopModo('ao'); }); } catch (e) {}
      await esp(320);
      const cd = document.querySelector('[data-med-circ="ao.diam"]');"""))

# -- (7) TC-891: la etiqueta «medida» ya no se dibuja --------------------------------------
PARCHES.append((
"""      R.c_areasSonMedidas = !!fd && !!fs && fd.acc === 'medida' && fs.acc === 'medida' && fd.nbot === 0;""",
"""      /* ADAPTADO EN EL LOTE 28 (TAREA 4). La etiqueta de la celda de acciones -- f[7] -- SOLO se
         dibuja en la rama CALCULADA, y desde esa tarea estas filas tienen campo propio, asi que
         ya no son calculadas y la palabra «medida» no se emite. DECISION DEL MEDICO del 08/12:
         «la palabra medida no se repone; las filas de Area quedan con el mismo formato que todas
         las demas». Lo que esta condicion protegia sigue valiendo y es lo que se mide: que NO
         digan «calculada» -- afirmar que la app las deriva de otra cosa cuando el medico las
         trazo a mano -- y que ninguna ofrezca «Medir». */
      R.c_areasSonMedidas = !!fd && !!fs && fd.acc !== 'calculada' && fs.acc !== 'calculada' &&
                            fd.acc.indexOf('Medir') < 0 && fs.acc.indexOf('Medir') < 0;"""))

# -- (8) TC-1151: el toggle, y la escena INVERSA que mata la mutacion 04 -------------------
PARCHES.append((
"""      const b1 = await toc('cine-med-dist');
      const b2 = await toc('cine-est-vci');
      ex.push(['DENOMINADOR: los botones de Distancia y de la estructura VCI existen',
        b1 && b2, 'dist=' + b1 + ' vci=' + b2]);""",
"""      /* /!\\ d2Modo ES UN TOGGLE Y EL MODO QUE DEJA EL CASO ANTERIOR VIAJA, asi que no se
         aprieta a ciegas: l28AbrirD2 cierra lo que haya abierto y abre el pedido. Este caso
         pasaba 1/1 aislado y salia rojo en su lote por esto -- el clic CERRABA la estructura. */
      const b1 = await toc('cine-med-dist');
      const mVci = await __t.l28AbrirD2(P, 'vci');
      ex.push(['DENOMINADOR: los botones de Distancia y de la estructura VCI existen, y la VCI quedo ABIERTA',
        b1 && mVci === 'vci', 'dist=' + b1 + ' modo=' + mVci]);"""))

PARCHES.append((
"""      /* == y la tricuspide queda ABIERTA como estructura del cajon Doppler ================= */
      await toc('cine-med-vel');
      await toc('cine-est-tri');
      const Ftri = foto();""",
"""      /* == y la tricuspide queda ABIERTA como estructura del cajon Doppler ================= */
      await toc('cine-med-vel');
      await __t.l28AbrirDop(P, 'tri');
      const Ftri = foto();"""))

PARCHES.append((
"""      /* == (A1) Distancia -> VCI: UNA fila y ninguna de la tricuspide ====================== */
      await toc('cine-med-dist');
      await toc('cine-est-vci');
      const Fvci = foto();""",
"""      /* == (A1) Distancia -> VCI: UNA fila y ninguna de la tricuspide ====================== */
      await toc('cine-med-dist');
      await __t.l28AbrirD2(P, 'vci');
      const Fvci = foto();"""))

PARCHES.append((
"""      /* == (A5) Velocidad -> Pulmonar: ninguna fila VCI abajo ============================= */
      await toc('cine-med-vel');
      await toc('cine-est-pul');
      const Fpu = foto();""",
"""      /* == (A5) Velocidad -> Pulmonar: ninguna fila VCI abajo ============================= */
      await toc('cine-med-vel');
      await __t.l28AbrirDop(P, 'pul');
      const Fpu = foto();"""))

PARCHES.append((
"""      /* == (B2) CONTROL: Distancia -> Aorta muestra LO SUYO y nada de la VCI ============== */
      await toc('cine-med-dist');
      await toc('cine-est-ao');
      const Fao = foto();""",
"""      /* == (B2) CONTROL: Distancia -> Aorta muestra LO SUYO y nada de la VCI ============== */
      await toc('cine-med-dist');
      await __t.l28AbrirD2(P, 'ao');
      const Fao = foto();"""))

PARCHES.append((
"""      /* == (C1) ESCONDER NO ES LIMPIAR: al volver al boton el dato sigue ahi =============== */
      await toc('cine-est-vci');
      const Fv2 = foto();""",
"""      /* == (C1) ESCONDER NO ES LIMPIAR: al volver al boton el dato sigue ahi =============== */
      await __t.l28AbrirD2(P, 'vci');
      const Fv2 = foto();"""))

PARCHES.append((
"""        __t.l25Herr(P, 'area');
        try { _vCon(_vistaA, () => _medEstado()); } catch (e) {}
        await __t.l25Esp(460);
        const Fdv2 = foto();
        ex.push(['(D2) y con las DOS en Area ninguno de los dos cajones se ve',
          !Fdv2.d2 && !Fdv2.dop, 'd2=' + Fdv2.d2 + ' dop=' + Fdv2.dop]);""",
"""        /* == EL HUECO QUE DESTAPO LA MUTACION 04 ==========================================
           La condicion de arriba tiene la A en Distancia, y en el arnes _V es SIEMPRE la vista
           A -- la ventana mide 756 px-: preguntarle a _medHerr en vez de a todas las vistas
           contesta lo MISMO en esa escena, asi que la mutacion sobrevivia sobre cobertura que
           parecia existir. La escena INVERSA es la que la distingue: la A en Area y la B en
           Distancia, donde «alguna vista» da verdadero y «la activa» da falso. */
        __t.l25Herr(P, 'area');
        __t.l25Herr('b-', 'dist');
        try { _vCon(_vistaA, () => _medEstado()); } catch (e) {}
        await __t.l25Esp(460);
        const Fdv3 = foto();
        ex.push(['(D1b) y al revés tambien: con la A en Area y la B en Distancia el cajon 2D se ve',
          Fdv3.d2, 'd2=' + Fdv3.d2 + ' herrA=' + (_vistaA ? _vistaA.medHerr : '?') +
          ' herrB=' + (_vistaB ? _vistaB.medHerr : '?')]);
        __t.l25Herr(P, 'area');
        __t.l25Herr('b-', 'area');
        try { _vCon(_vistaA, () => _medEstado()); } catch (e) {}
        await __t.l25Esp(460);
        const Fdv2 = foto();
        ex.push(['(D2) y con las DOS en Area ninguno de los dos cajones se ve',
          !Fdv2.d2 && !Fdv2.dop, 'd2=' + Fdv2.d2 + ' dop=' + Fdv2.dop]);"""))

# -- (9) TC-1154: el toggle --------------------------------------------------------------
PARCHES.append((
"""      const dest = async (m) => { for (let i = 0; i < 3; i++) {
          let a = null; try { a = _d2Estado().modo; } catch (e) {}
          if (a === m) break; await toc('cine-est-' + m); }
        let x = null; try { x = _d2Estado().destino; } catch (e) {}
        return x; };""",
"""      /* /!\\ NO ALCANZA CON «ASEGURAR» EL MODO: si el caso anterior lo dejo abierto, un bucle que
         corta al encontrarlo no aprieta nada -- y entonces d2Modo no corre, que es de donde
         sale el auto-armado que este caso mide. l28AbrirD2 FUERZA el ciclo. Este caso pasaba
         1/1 aislado y salia rojo en su lote por esto. */
      const dest = async (m) => { await __t.l28AbrirD2(P, m);
        let x = null; try { x = _d2Estado().destino; } catch (e) {}
        return x; };"""))

PARCHES.append((
"""      /* y cerrar el grupo suelta el destino */
      await toc('cine-med-dist');
      await dest('vci');
      await toc('cine-est-vci');
      let dCerrado = 'ERR'; try { dCerrado = _d2Estado().destino; } catch (e) {}""",
"""      /* y cerrar el grupo suelta el destino: el MISMO boton otra vez, que es como se cierra */
      await toc('cine-med-dist');
      await dest('vci');
      await toc('cine-est-vci');
      await __t.l25Esp(260);
      let dCerrado = 'ERR'; try { dCerrado = _d2Estado().destino; } catch (e) {}"""))

# -- (10) TC-1156: el hueco que destapo la mutacion 21 -------------------------------------
PARCHES.append((
"""      /* CONTROL: borrando una de las dos el FAC se va */
      window.confirm = () => true;""",
"""      /* == EL HUECO QUE DESTAPO LA MUTACION 21 ===========================================
         La condicion (A1) mide el PINTOR, que le pasa undefined cuando el area no se midio --
         y Number(undefined) es NaN, que isFinite ya rechaza. O sea que sacarle a
         _medFacVD la guarda del area sistolica no cambiaba nada por ese camino y la mutacion
         sobrevivia. La guarda existe para null y para la cadena VACIA, que es por donde entran
         los OTROS llamadores: ahi Number da 0 y el FAC saldria (20 - 0) / 20 = 100 %, un numero
         perfectamente plausible sobre un dato que no existe. Se la llama directo. */
      const facDe = (d0, s0) => { try { const f = _medFacVD(d0, s0);
        return f ? f.fac : null; } catch (e) { return 'ERR'; } };
      ex.push(['(A5) la cuenta rechaza el area sistolica ausente por sus TRES formas, sin inventar un 100 %',
        facDe(aD, null) === null && facDe(aD, undefined) === null && facDe(aD, '') === null &&
        facDe(null, aS) === null && facDe('', aS) === null,
        'null=' + facDe(aD, null) + ' undef=' + facDe(aD, undefined) +
        ' vacia=' + facDe(aD, '') + ' sinD=' + facDe(null, aS)]);
      ex.push(['(A5b) DENOMINADOR: y con las dos SI devuelve un numero',
        typeof facDe(aD, aS) === 'number', 'fac=' + facDe(aD, aS)]);
      /* CONTROL: borrando una de las dos el FAC se va */
      window.confirm = () => true;"""))


def main():
    s = io.open(P, encoding='utf-8').read()
    for viejo, nuevo in PARCHES:
        # El caracter se arma con chr(96) a proposito: escrito literal, un barrido que saque los
        # acentos graves de este archivo -- que es lo que hubo que hacer -- deja la condicion en
        # «'' in nuevo», que es SIEMPRE verdadera y aborta siempre. Lo pague en esta misma tanda.
        if chr(96) in nuevo:
            sys.stderr.write('GUARDIAN: acento grave en un parche -- no se escribe nada\n')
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
