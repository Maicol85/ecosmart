#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l42.py — barrido de MUTACIONES DIRIGIDAS del lote 42, PARTE A (2026-12-15).

Cada mutacion revierte UNA de las cosas que la parte A cambio —o la aplica DE MAS— sobre el
index.html del directorio donde se lo corra, y exige que SU caso se ponga ROJO. Una mutacion que
sobrevive es cobertura que no existe.

  python3 scripts/_mut_l42.py              # todas
  python3 scripts/_mut_l42.py --solo 1,2   # algunas

/!\\ SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. El arnes restaura el original y comprueba
   su md5, pero con el arbol vivo cualquier corte a mitad de camino deja una mutacion aplicada y
   la medicion siguiente se hace sobre un archivo envenenado.
/!\\ EXIGE LA LINEA RESULTADO EN LA SALIDA. Si el suite no arranca, stdout queda vacio, no hay
   ningun signo de falla y TODAS las mutaciones saldrian «sobrevivio» — indistinguible de «no hay
   cobertura». Sin esa linea el veredicto es NO CORRIO.
/!\\ CUATRO NO REVIERTEN NADA: LA APLICAN DE MAS. La 05 dibuja los triangulos en el visor de
   cineloop tambien SIN lista, la 14 borra el envio ENTERO al asignar una sola, la 18 manda el
   envio entero cuando el medico eligio «solo esta imagen» y la 21 achica a 32 px TODOS los
   botones del visor y no solo los triangulos. Existen porque las condiciones que las matan son
   CONTROLES NEGATIVOS, y un control negativo que ninguna mutacion puede romper no prueba nada.
/!\\ LO QUE NO ESTA ACA Y SE DECLARA: la condicion `if (t.loop) continue` de `_igVisorPos`. Al
   buscarle una mutacion que la matara resulto que HOY NO ES ALCANZABLE —las fijas de un envio se
   pintan antes que sus cineloops, asi que la fija 0 se encuentra primero—, o sea que sacarla no
   cambia la conducta y ninguna prueba puede cubrirla. Queda en PENDIENTES como L42-b en vez de
   inventarle un veredicto.
"""
import hashlib, os, re, sys, subprocess

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

# (nombre, caso, viejo, nuevo) — `viejo` tiene que aparecer EXACTAMENTE una vez.
MUT = [
 # ── A1 ────────────────────────────────────────────────────────────────────────────────────
 ('01 la lista de navegacion vuelve a saltear los cineloops', 'TC-1207',
  "      _igGalOrden.push({ uuid: it.uuid || '', idx: it.idx, n: it.n || 0,\n                         band: it.band || '', bandK: it.bandK | 0,\n                         loop: !!it.loop, cineId: String(it.cineId || '') });",
  "      if (it.loop) return;\n      _igGalOrden.push({ uuid: it.uuid || '', idx: it.idx, n: it.n || 0,\n                         band: it.band || '', bandK: it.bandK | 0,\n                         loop: !!it.loop, cineId: String(it.cineId || '') });"),

 ('02 el visor de cineloop pierde la lista de la galeria', 'TC-1207',
  "  if (_cineNav && _cineNav.tipo === 'galeria') {\n    var n = 0;",
  "  if (false) {\n    var n = 0;"),

 ('03 el triangulo del visor de cineloop reabre por la puerta del estudio', 'TC-1207',
  "  if (_cineNav.tipo === 'galeria') {\n    try {\n      if (typeof _igGalIr === 'function') return !!_igGalIr(lista[n]);\n    } catch (e) {}\n    return false;\n  }",
  "  if (false) {\n    return false;\n  }"),

 ('04 al saltar a un cineloop el visor de imagenes se queda abierto encima', 'TC-1207',
  "    try { if (_igVisor) igImgVisorCerrar(); } catch (e) {}",
  "    try { if (false) igImgVisorCerrar(); } catch (e) {}"),

 ('05 DE MAS: los triangulos del visor de cineloop se dibujan tambien sin lista', 'TC-1207',
  "  var hay = !dos && pos >= 0 && lista.length > 1;",
  "  var hay = !dos;"),

 ('06 el cineloop SIN ESTUDIO abre sin la lista', 'TC-1207',
  "        clnkbVer(bId, 'loop', bK, _pl >= 0 ? { tipo: 'galeria', i: _pl, sinEstudio: true } : null);",
  "        clnkbVer(bId, 'loop', bK);"),

 ('07 el cineloop de un ESTUDIO abre sin la lista', 'TC-1207',
  "      cineAbrirGuardado(cine, _pl2 >= 0 ? { tipo: 'galeria', i: _pl2, sinEstudio: true } : null);",
  "      cineAbrirGuardado(cine);"),

 # ── A2 · elegir ───────────────────────────────────────────────────────────────────────────
 ('08 la clave de lo elegido pierde la rama de «sin estudio»', 'TC-1208',
  "    if (band) {\n      if (e.band === band && String(e.bandClase || 'img') === String(bandClase || 'img') &&\n          (e.bandK | 0) === (bandK | 0)) return i;\n      continue;\n    }",
  "    if (band) { continue; }"),

 ('09 el toque sobre una celda sin estudio vuelve a rechazarla', 'TC-1208',
  "    if (_igElegir) {\n      igSelToggle({ band: bId, bandK: bK, bandClase: bCl, loop: bCl === 'loop',\n                    nombre: 'sin estudio' });\n      return;\n    }",
  "    if (_igElegir) {\n      igSelRes('Las imagenes sin estudio no entran en Elegir.');\n      return;\n    }"),

 ('10 la celda sin estudio deja de mostrar su tilde de elegida', 'TC-1208',
  "         tilde se cuelga del primer `<span>` de ese pie. */\n      igSelAdornar(b, it);",
  "         tilde se cuelga del primer `<span>` de ese pie. */\n      if (false) igSelAdornar(b, it);"),

 ('11 «Todas» vuelve a dejar afuera las celdas sin estudio', 'TC-1208',
  "    if (bd) {\n      const bk = parseInt(th.dataset.igBandK, 10) || 0;",
  "    if (false) {\n      const bk = parseInt(th.dataset.igBandK, 10) || 0;"),

 ('12 la cuenta mezcla lo sin estudio con las imagenes de un estudio', 'TC-1208',
  "    if (e.band) { sinEst++; if (e.bandClase === 'loop') sinEstLoops++; return; }",
  "    if (e.band) { fijas++; return; }"),

 # ── A2 · mover ────────────────────────────────────────────────────────────────────────────
 ('13 pasar al estudio abierto deja de tocar lo sin estudio', 'TC-1209',
  "      r4 = (typeof clnkbAsignar === 'function')\n        ? await clnkbAsignar(_bids[q], null, _bm.get(_bids[q])) : 0;",
  "      r4 = 0;"),

 ('14 DE MAS: asignar una sola borra el envio ENTERO', 'TC-1210',
  "      if (selI || selL) {\n        var _it = [];",
  "      if (false) {\n        var _it = [];"),

 ('15 lo asignado NO sale de «Sin estudio»: se copia en vez de moverse', 'TC-1209',
  "  if (entero) {\n    try {\n      if (selI || selL) {",
  "  if (false) {\n    try {\n      if (selI || selL) {"),

 ('16 eliminar deja de borrar lo sin estudio elegido', 'TC-1209',
  "    try { r3 = await clnkbBorrarVarias(_bids[q], _bm.get(_bids[q]), esp); } catch (e) { r3 = null; }",
  "    try { r3 = null; } catch (e) { r3 = null; }"),

 ('17 la confirmacion de borrado vuelve a decir «0 estudios distintos»', 'TC-1209',
  "  const quien = !orig.length\n    ? '«Sin estudio»'\n    : ((orig.length === 1)",
  "  const quien = false\n    ? '«Sin estudio»'\n    : ((orig.length === 1)"),

 # ── A2 · el alcance ───────────────────────────────────────────────────────────────────────
 ('18 DE MAS: «solo esta imagen» manda el envio entero', 'TC-1210',
  "    [{ txt: '🖼 Sólo esta imagen', fn: function () { clnkbAsignarPreguntar(id, uno); } },",
  "    [{ txt: '🖼 Sólo esta imagen', fn: function () { clnkbAsignarPreguntar(id); } },"),

 ('19 el visor vuelve a no preguntar el alcance', 'TC-1210',
  "    igVisorAsignarAlcance(id, k);",
  "    if (typeof clnkbAsignarPreguntar === 'function') clnkbAsignarPreguntar(id);"),

 # ── A3 ────────────────────────────────────────────────────────────────────────────────────
 ('20 el triangulo del visor de Guardados vuelve a 44 px', 'TC-1210',
  "  .ig-img-nav{ position:absolute; top:50%; transform:translateY(-50%); width:32px; height:32px;\n    min-width:32px; min-height:32px;",
  "  .ig-img-nav{ position:absolute; top:50%; transform:translateY(-50%); width:44px; height:44px;\n    min-width:44px; min-height:44px;"),

 ('21 el triangulo del visor de la biblioteca vuelve a 44 px', 'TC-1210',
  "  #cine-ov .cine-imgb.cine-b-nav {\n    width: 32px; height: 32px; min-width: 32px; min-height: 32px;\n  }",
  "  #cine-ov .cine-imgb.cine-b-nav {\n    width: 44px; height: 44px; min-width: 44px; min-height: 44px;\n  }"),

 ('22 DE MAS: se achican TODOS los botones del visor y no solo los triangulos', 'TC-1210',
  "  #cine-ov .cine-imgb {\n    width: 44px; height: 44px; min-width: 44px; min-height: 44px; padding: 0;",
  "  #cine-ov .cine-imgb {\n    width: 32px; height: 32px; min-width: 32px; min-height: 32px; padding: 0;"),
]

def correr(caso):
    r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                       cwd=RAIZ, capture_output=True, text=True, timeout=900)
    out = r.stdout + r.stderr
    if 'RESULTADO' not in out:
        return 'NO CORRIO', out[-400:]
    m = re.search(r'RESULTADO: (\d+)/(\d+)', out)
    nC = len(re.findall(r'condicion:', out)) + len(re.findall(r'excepcion:', out))
    if m and m.group(1) == '0':
        return 'MUERTA', '%s · %d condicion(es) en rojo' % (caso, nC)
    return 'SOBREVIVIO', out[out.find('RESULTADO'):][:200]

def main():
    solo = None
    args = sys.argv[1:]
    for i, a in enumerate(args):
        if a.startswith('--solo'):
            v = a.split('=', 1)[1] if '=' in a else args[i + 1]
            solo = set(int(x) for x in v.replace(',', ' ').split())
    orig = open(IDX, encoding='utf-8').read()
    m0 = md5(IDX)
    # Las anclas se verifican TODAS antes de correr una sola: una que no empareja con el arbol
    # final es una mutacion escrita contra un codigo que ya no existe, y eso se tiene que saber
    # antes y no al llegar a ella.
    malas = [(i, n) for i, (n, c, v, nv) in enumerate(MUT, 1) if orig.count(v) != 1]
    if malas:
        for i, n in malas:
            print('  %02d  ANCLA NO UNICA  %s (apariciones %d)' % (i, n, orig.count(MUT[i-1][2])))
        return 2
    print('  las %d anclas emparejan exactamente una vez cada una' % len(MUT))
    res = []
    try:
        for i, (nom, caso, viejo, nuevo) in enumerate(MUT, 1):
            if solo and i not in solo:
                continue
            open(IDX, 'w', encoding='utf-8').write(orig.replace(viejo, nuevo, 1))
            try:
                v, det = correr(caso)
            except Exception as e:
                v, det = 'NO CORRIO', str(e)
            open(IDX, 'w', encoding='utf-8').write(orig)
            assert md5(IDX) == m0, 'EL ARCHIVO VIVO NO VOLVIO A SU md5'
            res.append((i, nom, v, det))
            print('  %02d  %-11s %s  —  %s' % (i, v, nom, det), flush=True)
    finally:
        open(IDX, 'w', encoding='utf-8').write(orig)
        assert md5(IDX) == m0, 'EL ARCHIVO VIVO NO VOLVIO A SU md5'
    muertas = sum(1 for x in res if x[2] == 'MUERTA')
    print('')
    print('  RESULTADO DEL BARRIDO: %d/%d muertas' % (muertas, len(res)))
    for i, nom, v, det in res:
        if v != 'MUERTA':
            print('    ⚠️ %02d %s — %s · %s' % (i, v, nom, det))
    return 0 if muertas == len(res) else 1

if __name__ == '__main__':
    sys.exit(main())
