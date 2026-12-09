#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""LOTE 29 - el THP por pendiente y el TDE por intervalo. Parche con guardian.

/!\ TODO LO QUE ENTRA AL ARCHIVO PASA POR ACA, y es la regla que L26-h dejo escrita: los
    parches de una linea incluidos. El guardian aborta ANTES de escribir si un ancla no
    aparece exactamente una vez o si el texto nuevo trae un acento grave -- la trampa que esta
    casa pago cuarenta y ocho tandas seguidas.
"""
import io, os, sys

RUTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')
RUTA = os.path.normpath(RUTA)

with io.open(RUTA, encoding='utf-8') as fh:
    S = fh.read()

ORIG = S
PARCHES = []          # (nombre, ancla, nuevo)


def P(nombre, ancla, nuevo):
    PARCHES.append((nombre, ancla, nuevo))


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 2 - la cuenta y las dos constantes, con un solo dueno cada una
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-cuenta',
  """/* PhysicalDeltaX está en SEGUNDOS por píxel, no en milisegundos. */
function _dcmImgMsEntre(r, x1, x2) {
  return Math.abs(x2 - x1) * r.dx * 1000;
}
""",
  """/* PhysicalDeltaX está en SEGUNDOS por píxel, no en milisegundos. */
function _dcmImgMsEntre(r, x1, x2) {
  return Math.abs(x2 - x1) * r.dx * 1000;
}

/* ══ LOTE 29 - TAREA 2 — EL THP POR PENDIENTE: UN SOLO DUEÑO DE LA CUENTA Y DE LA CONSTANTE ══

   ⚠️ DE DÓNDE SALE. Hasta este lote las tres filas de THP —`ao.pht`, `mit.pht` y `tri.thpVt`—
   se medían con la herramienta Tiempo, que devuelve el intervalo HORIZONTAL entre dos clics y
   nada más: no busca el pico ni lee ninguna velocidad. O sea que marcar del pico al final de la
   bajada daba el TIEMPO DE DESACELERACIÓN, que es otra medida, y el número entraba igual a los
   cálculos que consumen el THP. La relación entre las dos es GEOMÉTRICA —la velocidad de media
   presión es Vmax/√2, así que sobre una pendiente lineal el THP es una fracción fija del TDE— y
   está medida en L28-a: con Vmax 4 m/s, DT = 3,4142 × THP. Un THP de 150 ms medido como DT de
   512 ms publicaba «Leve» donde correspondía «Severa».

   LA CUENTA, y es la del pedido palabra por palabra:
       m   = (v0 − v1) / (t1 − t0)            pendiente, en cm/s por ms
       TDE = v0 / m                            lo que esa recta tarda en llegar al cero
       THP = (v0 − v0/√2) / m = FACTOR × TDE   con FACTOR = 1 − 1/√2

   ⚠️ LAS VELOCIDADES VAN EN MÓDULO Y RESPECTO DE LA LÍNEA DE CERO, que es lo que la hace servir
   en las DOS orientaciones del trazo —hacia arriba o hacia abajo de la base— igual que hace hoy
   la herramienta Velocidad. El cociente de la pendiente es adimensional en ese sentido: lo que
   importa es cuánto CAE la velocidad, no de qué lado del cero está.

   ⚠️ ES UNA FUNCIÓN PURA Y EXPUESTA, no una cuenta metida en el manejador del clic: así el caso
   la puede probar con valores conocidos sin simular dos clics, que es el mismo criterio con que
   `_medCalVelDos` vive aparte de `_medVelClic`.

   ⚠️ Y DEVUELVE EL MOTIVO EN VEZ DE UN NÚMERO IMPOSIBLE. Los tres casos inválidos que el pedido
   nombra —el segundo punto no más abajo que el pico, no más tarde en el tiempo, o la pendiente
   en cero— se contestan con una línea y NO se guarda nada. Sin esto, un segundo clic por encima
   del pico da una pendiente negativa y un THP negativo, que `toFixed(0)` imprime como un número
   perfectamente presentable. */
const THP_FACTOR = 1 - 1 / Math.SQRT2;      // 0,29289322… — exacto, no redondeado
window.THP_FACTOR = THP_FACTOR;

function _thpPorPendiente(v0, t0, v1, t1) {
  const a = Number(v0), b = Number(v1), ta = Number(t0), tb = Number(t1);
  if (!isFinite(a) || !isFinite(b) || !isFinite(ta) || !isFinite(tb))
    return { ok:false, motivo:'No se pudo leer la velocidad o el tiempo de alguno de los dos puntos.' };
  if (!(a > 0))
    return { ok:false, motivo:'El primer punto tiene que ser el PICO de la velocidad, y ahí la velocidad dio cero: ' +
                              'cae sobre la línea de base.' };
  if (!(tb > ta))
    return { ok:false, motivo:'El segundo punto tiene que estar MÁS TARDE que el pico, o sea a su derecha en el tiempo.' };
  if (!(b < a))
    return { ok:false, motivo:'El segundo punto tiene que estar MÁS ABAJO que el pico: sobre la bajada de la curva, ' +
                              'más cerca de la línea de base.' };
  const m = (a - b) / (tb - ta);
  if (!isFinite(m) || !(m > 0))
    return { ok:false, motivo:'Los dos puntos no definen una pendiente de bajada.' };
  const tde = a / m;
  const thp = THP_FACTOR * tde;
  if (!isFinite(tde) || !isFinite(thp) || !(thp > 0))
    return { ok:false, motivo:'Los dos puntos no definen una pendiente de bajada.' };
  return { ok:true, thp: thp, tde: tde, m: m };
}
window._thpPorPendiente = _thpPorPendiente;
""")


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 2 - la herramienta en el registro
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-registro',
  """  { h:'tiempo',  g:'dop', id:'cine-med-t',    rot:'Tiempo',
    tip:'Dos clics sobre el eje temporal: intervalo en ms (TDE, TRIV). Necesita el eje X en segundos — Doppler espectral o modo M.' },
""",
  """  { h:'tiempo',  g:'dop', id:'cine-med-t',    rot:'Tiempo',
    tip:'Dos clics sobre el eje temporal: intervalo en ms (TDE, TRIV). Necesita el eje X en segundos — Doppler espectral o modo M.' },
  /* ══ LOTE 29 - TAREA 2 — EL THP ES SU PROPIA HERRAMIENTA Y NO UN INTERVALO ═════════════════
     ⚠️ VA SEPARADA DE «Tiempo» A PROPÓSITO, y es el mismo criterio con que la FC es su propia
     herramienta midiendo el MISMO intervalo: la intención la declara el médico eligiendo el
     botón, la app no la supone. Un THP y un TDE se marcan con dos clics cada uno y son dos
     medidas distintas —el TDE es el intervalo, el THP sale de la PENDIENTE—, así que una sola
     herramienta tendría que adivinar cuál se quiso.
     ⚠️ Y NECESITA LOS DOS EJES, igual que el VTI: la velocidad para saber cuánto cayó y el
     tiempo para saber en cuánto. Por eso entra en la familia de dos ejes de `_medCalFalta`. */
  { h:'thp',     g:'dop', id:'cine-med-thp',  rot:'THP',
    tip:'Dos clics: el pico de la velocidad y un punto de la bajada. Sale el tiempo en que la velocidad cae a Vmax/√2. Necesita los DOS ejes — cm/s y segundos.' },
""")


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 2 - las cuatro capas de cableado de una herramienta
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-manejador',
  """  if (_medHerr === 'tiempo' || _medHerr === 'fc') return _medTiempoClic;
""",
  """  if (_medHerr === 'tiempo' || _medHerr === 'fc') return _medTiempoClic;
  /* LOTE 29 - TAREA 2: el THP por pendiente es la quinta herramienta de clic. */
  if (_medHerr === 'thp') return _medThpClic;
""")

P('t2-whitelist',
  """  _medHerr = (h === 'area' || h === 'aivol' || h === 'simpson' || h === 'strain' || h === 'lars' ||
              h === 'vd' || h === 'vel' || h === 'tiempo' || h === 'fc' || h === 'vti') ? h : 'dist';
""",
  """  _medHerr = (h === 'area' || h === 'aivol' || h === 'simpson' || h === 'strain' || h === 'lars' ||
              h === 'vd' || h === 'vel' || h === 'tiempo' || h === 'fc' || h === 'vti' ||
              /* LOTE 29 - TAREA 2 */ h === 'thp') ? h : 'dist';
""")

P('t2-calfalta-1',
  """    if (h === 'vel' || h === 'vti') {
      /* La velocidad esta resuelta si el archivo declara su escala o si ya se calibro a mano. */
""",
  """    /* LOTE 29 - TAREA 2: el THP por pendiente entra en esta familia porque necesita los DOS
       ejes, igual que el VTI — la velocidad para saber cuanto cayo y el tiempo para saber en
       cuanto. La velocidad se puede calibrar a mano; el tiempo lo tiene que traer el archivo. */
    if (h === 'vel' || h === 'vti' || h === 'thp') {
      /* La velocidad esta resuelta si el archivo declara su escala o si ya se calibro a mano. */
""")

P('t2-calfalta-2',
  """      if (h === 'vti') {
        /* El VTI necesita ADEMAS el eje del tiempo, y ese no se calibra a mano. */
        const hayT = (typeof _medRegs === 'function') &&
          _medRegs().filter(_dcmImgRegionTiempo).length > 0;
        if (!hayT) return {
          eje: 'tiempo',
          corto: 'El VTI necesita el eje del tiempo y esta imagen no lo trae: a mano no se puede fijar.',
          txts: ['El VTI necesita los DOS ejes —velocidad y tiempo— y esta imagen no declara el del tiempo.',
""",
  """      if (h === 'vti' || h === 'thp') {
        /* El VTI necesita ADEMAS el eje del tiempo, y ese no se calibra a mano. El THP por
           pendiente tambien, y por el mismo motivo: su denominador es un intervalo. */
        const _nom = (h === 'thp') ? 'El THP por pendiente' : 'El VTI';
        const hayT = (typeof _medRegs === 'function') &&
          _medRegs().filter(_dcmImgRegionTiempo).length > 0;
        if (!hayT) return {
          eje: 'tiempo',
          corto: _nom + ' necesita el eje del tiempo y esta imagen no lo trae: a mano no se puede fijar.',
          txts: [_nom + ' necesita los DOS ejes —velocidad y tiempo— y esta imagen no declara el del tiempo.',
""")


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 2 - el manejador del clic
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-handler',
  """/* ══ PUNTO 1 (b, c y d) — EL CUADRO QUE PIDE LOS MILIMETROS, Y LA FRASE QUE LO CONFIRMA ══════""",
  """/* ══ LOTE 29 - TAREA 2 — EL THP POR PENDIENTE: DOS CLICS, EL PICO Y UN PUNTO DE LA BAJADA ════

   El gesto: el primer clic va en el PICO de la velocidad, el segundo en cualquier punto de la
   línea de desaceleración. De los dos sale la pendiente, y de la pendiente el THP. Un segundo
   punto DISTINTO sobre la MISMA recta da el MISMO THP — es lo que lo separa de medir un
   intervalo, donde el número depende de dónde se suelte el segundo clic.

   ⚠️ EL EJE DEL TIEMPO LO TIENE QUE DECLARAR EL ARCHIVO; LA VELOCIDAD PUEDE VENIR DE LA
   CALIBRACIÓN A MANO, y la precedencia es la de siempre: `_vtiVelCmsEn` es el dueño único de
   «qué velocidad hay en este píxel», con la calibración manual mandando cuando existe. Con una
   lectura propia acá, esta herramienta y la de Velocidad podrían publicar dos velocidades
   distintas del mismo punto.

   ⚠️ LAS DOS VELOCIDADES VAN EN MÓDULO, que es lo que lo hace servir con el trazo hacia arriba
   y hacia abajo de la línea de cero: lo que importa es cuánto cayó la velocidad respecto de la
   base, no de qué lado está. Es la misma decisión que la herramienta Velocidad ya declara al
   mostrar el módulo con su flecha.

   ⚠️ Y SE GUARDA EN `_medTiempos`, NO EN UNA COLECCIÓN NUEVA. Un array propio obligaría a
   tocar el registro de la vista (`MAPA`), las cinco limpiezas, los dos contadores de dibujo y
   `medBorrarUna`: nueve lugares donde el que se olvide deja una medición que no se cuenta, que
   no se borra o que sobrevive a un cambio de imagen. La medición ES un intervalo con dos
   velocidades encima, así que vive donde viven los intervalos y se distingue por traer `thp`. */
function _medThpClic(ev) {
  const cv = _medEl('cine-med');
  const p = _medPunto(ev, cv);
  if (!p) return;
  /* La misma puerta que la velocidad y el VTI: si falta la escala, sale la guía y no se mide. */
  if (_medCalPuerta('thp', p)) return;
  const regs = _medRegs();
  const r = _dcmImgRegionEn(regs, p.x, p.y);
  const hayVel = !!_medCalibVel || !!(r && _dcmImgRegionVelocidad(r));
  if (!r || !_dcmImgRegionTiempo(r) || !hayVel) {
    _medPuntos = [];
    avisoProp(
      !r ? 'Sin escala en ese punto'
         : (!_dcmImgRegionTiempo(r) ? 'Acá el eje horizontal no es tiempo'
                                    : 'Acá no hay escala de velocidad'),
      !r
      ? 'Ese punto cae fuera de las zonas que el equipo declara, así que no hay ninguna escala.'
      : (!_dcmImgRegionTiempo(r)
         ? 'El THP necesita los DOS ejes: velocidad y tiempo. Acá el eje horizontal NO es tiempo.' +
           String.fromCharCode(10) + String.fromCharCode(10) +
           'Se mide sobre un trazo espectral, donde el eje horizontal son segundos.'
         : 'El THP necesita los DOS ejes: velocidad y tiempo. Acá el eje vertical no es velocidad.' +
           String.fromCharCode(10) + String.fromCharCode(10) + MED_COMO_CALIBRAR_VEL));
    _medPintar();
    return;
  }
  if (!_medPuntos.length) { _medPuntos.push({ x:p.x, y:p.y, r }); _medPintar(); return; }
  const a = _medPuntos[0]; _medPuntos = [];
  if (a.r !== r || Math.abs(a.r.dx - r.dx) > 1e-15) {
    avisoProp('Los dos puntos no comparten la escala',
      'Los dos puntos caen en zonas con escalas distintas, así que la pendiente no sería válida. Marcalos dentro de la misma zona.');
    _medPintar(); return;
  }
  const v0 = Math.abs(_vtiVelCmsEn(r, a.y));
  const v1 = Math.abs(_vtiVelCmsEn(r, p.y));
  /* El tiempo del segundo punto, CON SIGNO: `_dcmImgMsEntre` devuelve el módulo, así que el
     sentido lo pone el orden de los dos clics. Un segundo punto a la IZQUIERDA del pico es
     «más temprano», y eso lo rechaza la cuenta con su motivo. */
  const t1 = _dcmImgMsEntre(r, a.x, p.x) * ((p.x >= a.x) ? 1 : -1);
  const q = _thpPorPendiente(v0, 0, v1, t1);
  if (!q.ok) {
    avisoProp('No se puede calcular el THP acá', q.motivo);
    _medPintar(); return;
  }
  _medTiempos.push(_medSello({ ax:a.x, ay:a.y, bx:p.x, by:p.y, ms:q.thp, lpm:null,
                     thp:q.thp, tde:q.tde, v0:v0, v1:v1,
                     y0: _medCalibVel ? _medCalibVel.y0 : _dcmImgBaseY(r),
                     velManual: !!_medCalibVel }));
  try { if (typeof _dopCapturar === 'function') _dopCapturar('thp', { ms: q.thp }); } catch (e) {}
  _medPintar(); _medEstado();
}
window._medThpClic = _medThpClic;

/* ══ PUNTO 1 (b, c y d) — EL CUADRO QUE PIDE LOS MILIMETROS, Y LA FRASE QUE LO CONFIRMA ══════""")


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 2 - el dibujo
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-dibujo',
  """  _medTiempos.forEach(t => {
    const col = '#c084fc';
    cx.strokeStyle = col; cx.fillStyle = col;
    const y = t.ay, h2 = 6 * esc;""",
  """  _medTiempos.forEach(t => {
    const col = '#c084fc';
    cx.strokeStyle = col; cx.fillStyle = col;
    /* ══ LOTE 29 - TAREA 2 — UN THP SE DIBUJA COMO LA RECTA, NO COMO UNA LLAVE ════════════
       La llave horizontal de abajo dice «sólo cuenta la distancia horizontal», y para el THP
       eso sería FALSO: la altura es la mitad de la cuenta. Así que se dibuja la recta entre los
       dos clics —que es lo que se midió—, prolongada de puntos hasta la línea de cero, que es
       hasta donde la cuenta la extrapola. El punto marca el pico. */
    if (t.thp != null) {
      cx.beginPath(); cx.arc(t.ax, t.ay, 4*esc, 0, 6.2832); cx.fill();
      cx.beginPath(); cx.moveTo(t.ax, t.ay); cx.lineTo(t.bx, t.by); cx.stroke();
      if (t.y0 != null && isFinite(t.y0) && t.by !== t.ay) {
        const k = (t.y0 - t.ay) / (t.by - t.ay);
        if (isFinite(k) && k > 1) {
          cx.save(); cx.setLineDash([4*esc, 3*esc]);
          cx.beginPath(); cx.moveTo(t.bx, t.by);
          cx.lineTo(t.ax + (t.bx - t.ax) * k, t.y0);
          cx.stroke(); cx.restore();
        }
      }
      const txtT = 'THP ' + t.thp.toFixed(1) + ' ms · TDE ' + t.tde.toFixed(0) + ' ms';
      const wT = cx.measureText(txtT).width;
      cx.fillStyle = 'rgba(0,0,0,.7)';
      cx.fillRect(t.ax + 9*esc, t.ay - 16*esc, wT + 8*esc, 18*esc);
      cx.fillStyle = col;
      cx.fillText(txtT, t.ax + 13*esc, t.ay - 1*esc);
      return;
    }
    const y = t.ay, h2 = 6 * esc;""")

P('t2-dibujo-pendiente',
  """  if (_medPuntos.length === 1 && (_medHerr === 'tiempo' || _medHerr === 'fc')) {
    const p0 = _medPuntos[0];
    cx.strokeStyle = '#c084fc';
    cx.beginPath(); cx.moveTo(p0.x, p0.y - 6*esc); cx.lineTo(p0.x, p0.y + 6*esc); cx.stroke();
  }
""",
  """  if (_medPuntos.length === 1 && (_medHerr === 'tiempo' || _medHerr === 'fc')) {
    const p0 = _medPuntos[0];
    cx.strokeStyle = '#c084fc';
    cx.beginPath(); cx.moveTo(p0.x, p0.y - 6*esc); cx.lineTo(p0.x, p0.y + 6*esc); cx.stroke();
  }
  /* LOTE 29 - TAREA 2: el pico del THP es un PUNTO y no una vertical -- la vertical de arriba
     dice «de acá a acá en el tiempo», que es justo lo que el THP no mide. Va con el color del
     grupo Doppler y no con el verde del 2D, que es el que le tocaría por la rama de abajo. */
  if (_medPuntos.length === 1 && _medHerr === 'thp') {
    const p0 = _medPuntos[0];
    cx.fillStyle = '#c084fc';
    cx.beginPath(); cx.arc(p0.x, p0.y, 4*esc, 0, 6.2832); cx.fill();
  }
""")

P('t2-dibujo-punto',
  """  if (_medPuntos.length === 1 && _medHerr !== 'tiempo' && _medHerr !== 'fc') {
    const p = _medPuntos[0];
    cx.fillStyle = _medCalibrando ? '#fbbf24' : '#22d36a';""",
  """  if (_medPuntos.length === 1 && _medHerr !== 'tiempo' && _medHerr !== 'fc' &&
      /* LOTE 29 - TAREA 2: el THP tiene su propio punto, arriba, con el color de su grupo. */
      _medHerr !== 'thp') {
    const p = _medPuntos[0];
    cx.fillStyle = _medCalibrando ? '#fbbf24' : '#22d36a';""")


# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 2 + TAREA 4 - el texto del panel
# ══════════════════════════════════════════════════════════════════════════════════════════
P('t2-panel',
  """      : 'Esta imagen <b>no tiene ningún trazo con el eje horizontal en tiempo</b>. Se mide sobre un Doppler espectral o un modo M.';
  } else if (_medHerr === 'vel') {""",
  """      : 'Esta imagen <b>no tiene ningún trazo con el eje horizontal en tiempo</b>. Se mide sobre un Doppler espectral o un modo M.';
  } else if (_medHerr === 'thp') {
    /* ══ LOTE 29 - TAREA 4 — LA FRASE DEL PEDIDO, PALABRA POR PALABRA, Y LAS DOS ESCALAS ══════
       Es DESCRIPTIVA: dice qué se marca y qué se calcula, no ordena ni recomienda. Y las dos
       escalas van las dos porque esta herramienta usa los DOS ejes: un THP sin saber de dónde
       salió cada una no se puede auditar, que es la regla de este panel desde P10. */
    const trT = regs.filter(_dcmImgRegionTiempo);
    const vrT = regs.filter(_dcmImgRegionVelocidad);
    const _eVel = _medCalibVel
      ? escHtml(_medCalVelFrase()).replace('calibrada a mano', '<b>calibrada a mano</b>')
      : (vrT.length
          ? 'Escala de velocidad <b>tomada del archivo</b>: ' +
            vrT.map(r => Math.abs(r.dy).toFixed(3)).filter((v,k,a)=>a.indexOf(v)===k).join(' y ') +
            ' cm/s por píxel.'
          : 'Esta imagen <b>no trae escala de velocidad</b>.');
    const _eT = trT.length
      ? 'Escala de tiempo <b>tomada del archivo</b>: ' +
        trT.map(r => (r.dx * 1000).toFixed(2)).filter((v,k,a)=>a.indexOf(v)===k).join(' y ') +
        ' ms por píxel.'
      : 'Esta imagen <b>no tiene ningún trazo con el eje horizontal en tiempo</b>.';
    txt = 'Se marcan <b>el pico y un punto de la pendiente</b>; la app calcula el tiempo hasta ' +
          'que la velocidad cae a Vmax/√2. ' + _eVel + ' ' + _eT;
    txt += '<div style="margin-top:4px;">' + _medInfoBoton('thp', 'THP por pendiente', [
      'Se marca el PICO de la velocidad y después cualquier punto de la línea de desaceleración. ' +
      'De esos dos puntos sale la pendiente, y de la pendiente el tiempo en que la velocidad ' +
      'caería a Vmax/√2 siguiendo esa recta. Un segundo punto distinto sobre la MISMA recta da ' +
      'el mismo resultado.',
      'Las dos velocidades se leen respecto de la línea de cero y en módulo, así que sirve igual ' +
      'con el trazo hacia arriba o hacia abajo de la base.',
      'El tiempo de desaceleración (TDE) es otra medida y se mide con la herramienta Tiempo: es ' +
      'el intervalo entre dos clics. Las dos se completan: con una cargada, la aplicación publica ' +
      'la otra en su fila, marcada como calculada, y sólo entra al informe si se toca su círculo.',
      'Si el segundo punto no queda más abajo que el pico, o no queda más tarde en el tiempo, no ' +
      'se guarda nada y se dice por qué.'
    ]) + '</div>';
  } else if (_medHerr === 'vel') {""")



# ══════════════════════════════════════════════════════════════════════════════════════════
# TAREA 2 - EL BORDE POR DONDE LA MEDICION ENTRA AL CAJON
# ══════════════════════════════════════════════════════════════════════════════════════════
# /!\ ESTE PARCHE ES LA CORRECCION DE UN HUECO MIO, y lo encontro la VERIFICACION DE ANCLAS del
#     barrido de mutaciones, no la lectura: `_medThpClic` llamaba a `_dopCapturar('thp', ...)` y
#     `_dopCapturar` no tenia rama para ese tipo, asi que la medicion de la herramienta nueva
#     caia en el vacio -- la herramienta andaba, el dibujo salia, y ningun campo recibia nada.
#     Es exactamente por esto que esta casa verifica las anclas ANTES de correr el barrido.
#     Declarado en L29-e.
P('t2-capturar',
  """  } else if (tipo === 'fc') {
    E.gen.fc = abs(d.lpm); _dopMarcarOrigen('gen.fc');""",
  """  } else if (tipo === 'thp') {
    /* ══ LOTE 29 - TAREA 2 — EL THP ENTRA POR SU PROPIO TIPO ═══════════════════════════════
       ⚠️ TIENE QUE SER UN TIPO PROPIO Y NO -tiempo-, y es todo el punto del lote: con el mismo
       tipo, un THP medido por pendiente caeria en cualquier destino armado para un INTERVALO
       -- el TRIV, el TDE, el TAP -- y lo que llegaria a ese campo seria otra medida con las
       mismas unidades. El destino se exige armado PARA esta herramienta.
       ⚠️ Y LA FILA DE RESCATE ES `gen.thp` Y NO `gen.tiempo`: un THP publicado como -Tiempo-
       seria indistinguible de un intervalo en la tabla que se guarda en la biblioteca. */
    const ok = dest && _DOP_HERR[dest] === 'thp' && poner(dest, d.ms);
    if (!ok) { E.gen.thp = abs(d.ms); _dopMarcarOrigen('gen.thp'); }
  } else if (tipo === 'fc') {
    E.gen.fc = abs(d.lpm); _dopMarcarOrigen('gen.fc');""")

ESCRIBIR = ('--check' not in sys.argv)
# ── guardian ──────────────────────────────────────────────────────────────────────────────
fallo = False
for nombre, ancla, nuevo in PARCHES:
    n = S.count(ancla)
    if n != 1:
        print('ABORTA · ancla "%s" aparece %d veces (tiene que ser 1)' % (nombre, n))
        fallo = True
        continue
    # /!\ ACA **NO** SE CHEQUEA EL ACENTO GRAVE, y es a proposito: el destino es `index.html`,
    #     donde un acento grave dentro de un comentario de JS es inofensivo y es el estilo de la
    #     casa -- el archivo esta lleno de identificadores citados asi. La trampa de las cuarenta
    #     y ocho tandas es el acento grave dentro del CUERPO DE UN CASO de `test_clinico.mjs`,
    #     que es un template literal: ese lo chequea el insertador de casos y `check_backticks.py`.
    #     Lo que protege a este parche es el conteo de anclas de arriba y el chequeo de que los
    #     bloques de JS inline sigan parseando, que corre despues de escribir.
    S = S.replace(ancla, nuevo, 1)

if fallo:
    print('NADA SE ESCRIBIO.')
    sys.exit(1)

if ESCRIBIR:
    with io.open(RUTA, 'w', encoding='utf-8') as fh:
        fh.write(S)
    print('OK · %d parches · %d -> %d bytes' % (len(PARCHES), len(ORIG), len(S)))
else:
    print('CHECK OK · las %d anclas aparecen exactamente una vez · %d -> %d bytes' %
          (len(PARCHES), len(ORIG), len(S)))
