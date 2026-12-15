#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l41.py — barrido de MUTACIONES DIRIGIDAS del lote 41 (2026-12-14).

Cada mutacion revierte UNA de las cosas que este lote cambio —o la aplica DE MAS— sobre el
index.html del directorio donde se lo corra, y exige que SU caso se ponga ROJO. Una mutacion que
sobrevive es cobertura que no existe.

  python3 scripts/_mut_l41.py              # todas
  python3 scripts/_mut_l41.py --solo 1,2   # un grupo

/!\\ SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. El arnes restaura el original y comprueba
   su md5, pero con el arbol vivo cualquier corte a mitad de camino deja una mutacion aplicada y
   la medicion siguiente se hace sobre un archivo envenenado.
/!\\ EXIGE LA LINEA RESULTADO EN LA SALIDA. Si el suite no arranca, stdout queda vacio, no hay
   ningun signo de falla y TODAS las mutaciones saldrian «sobrevivio» — indistinguible de «no hay
   cobertura». Sin esa linea el veredicto es NO CORRIO.
/!\\ CUATRO DE LAS CATORCE NO REVIERTEN NADA: LA APLICAN DE MAS. La 09 hace que los triangulos den
   la vuelta en los extremos, la 10 que se dibujen tambien sin lista, la 12 que la captura vaya a
   «sin estudio» SIEMPRE y la 13 que el modo sin estudio esconda tambien «Medir». Existen porque
   las condiciones que las matan son CONTROLES NEGATIVOS, y un control negativo que ninguna
   mutacion puede romper no esta probando nada.
"""
import hashlib, os, re, shutil, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

# (nombre, caso, viejo, nuevo) — `viejo` tiene que aparecer EXACTAMENTE una vez.
MUT = [
 ('01 las imagenes sin estudio no entran a la galeria', 'TC-1202',
  "    const its = _igBandItems(x);\n    if (!its.length) return;",
  "    const its = [];\n    if (!its.length) return;"),

 ('02 la celda de la bandeja se pinta como la de un estudio', 'TC-1202',
  "    if (it.band) {\n      b.dataset.igBand = String(it.band);",
  "    if (false) {\n      b.dataset.igBand = String(it.band);"),

 ('03 el visor vuelve a ofrecer «Ir al estudio» sobre una imagen sin estudio', 'TC-1202',
  "    ['ig-imgv-ir', 'ig-imgv-adj', 'ig-imgv-star', 'ig-imgv-nota-box'].forEach(id => {\n      const e = document.getElementById(id);\n      if (e) e.style.display = 'none';\n    });",
  "    ['ig-imgv-star', 'ig-imgv-nota-box'].forEach(id => {\n      const e = document.getElementById(id);\n      if (e) e.style.display = 'none';\n    });\n    { const _bi = document.getElementById('ig-imgv-ir'); if (_bi) _bi.style.display = ''; }"),

 ('04 «Ir al estudio» vuelve a no decir nada sobre una imagen sin estudio', 'TC-1202',
  "    if (_igVisor && _igVisor.band) {\n      const az = document.getElementById('ig-imgv-az');",
  "    if (false) {\n      const az = document.getElementById('ig-imgv-az');"),

 ('05 «Medir» vuelve a saltear al estudio', 'TC-1203',
  "  igImgVisorCerrar();\n  if (typeof _cineAbrir !== 'function') return false;\n  _cineAbrir([fija], 'bib', { tipo: 'guardados', sinEstudio: true,",
  "  igImgVisorCerrar();\n  if (typeof verDetalleInforme === 'function' && _igVisor && _igVisor.id != null) verDetalleInforme(_igVisor.id);\n  if (true) return false;\n  _cineAbrir([fija], 'bib', { tipo: 'guardados', sinEstudio: true,"),

 ('06 el visor de Guardados ya no vuelve al tamaño normal al cerrarse', 'TC-1203',
  "  igImgVisorGrande(false);\n  /* LOTE 41 · PUNTO 1 — y el cartel azul",
  "  /* LOTE 41 · PUNTO 1 — y el cartel azul"),

 ('07 el circulo deja de apagarse midiendo desde Guardados', 'TC-1203',
  "  if (typeof _medAjeno === 'function' && _medAjeno()) return _medCircAjenoHTML(campo, rot);",
  "  if (false) return _medCircAjenoHTML(campo, rot);"),

 ('08 la guarda dura de medCircTocar se retira: el circulo vuelve a escribir', 'TC-1203',
  "  if (typeof _medAjeno === 'function' && _medAjeno()) {\n    const _m = (typeof _medAjenoMotivo === 'function') ? _medAjenoMotivo() : '';",
  "  if (false) {\n    const _m = (typeof _medAjenoMotivo === 'function') ? _medAjenoMotivo() : '';"),

 ('09 DE MAS: los triangulos dan la vuelta en los extremos', 'TC-1205',
  "  var n = pos + (d < 0 ? -1 : 1);\n  if (n < 0 || n >= lista.length) return false;\n  try {\n    if (typeof medFijaAbrirIdx === 'function') return !!medFijaAbrirIdx(lista[n]);",
  "  var n = (pos + (d < 0 ? -1 : 1) + lista.length) % lista.length;\n  try {\n    if (typeof medFijaAbrirIdx === 'function') return !!medFijaAbrirIdx(lista[n]);"),

 ('10 DE MAS: los triangulos se dibujan tambien sin lista', 'TC-1205',
  "  var hay = !dos && pos >= 0 && lista.length > 1;\n  ov.querySelectorAll('[id$=\"cine-imgml\"], [id$=\"cine-imgmr\"]').forEach(function (r) {",
  "  var hay = !dos;\n  ov.querySelectorAll('[id$=\"cine-imgml\"], [id$=\"cine-imgmr\"]').forEach(function (r) {"),

 ('11 la lista de los triangulos deja afuera lo que no va al PDF', 'TC-1205',
  "      if (sl && sl.dataURL && !sl.videoId) out.push(i);",
  "      if (sl && sl.dataURL && !sl.videoId && !sl.noPdf) out.push(i);"),

 ('12 DE MAS: la captura va a «sin estudio» SIEMPRE, tambien dentro de un estudio', 'TC-1204',
  "  if (typeof _medAjeno === 'function' && _medAjeno()) {\n    const okse = await _capturaASinEstudio(bytes, nombre);",
  "  if (true) {\n    const okse = await _capturaASinEstudio(bytes, nombre);"),

 # /!\ LA 13 TIENE QUE ESCONDERLO DE VERDAD Y NO SOLO DEJAR DE MOSTRARLO. La primera version
 # sacaba 'ig-imgv-medir' de la lista que le pone display:'' y SOBREVIVIO, con razon: el boton ya
 # venia visible del estado anterior, asi que dejar de forzarlo no lo esconde. Una mutacion que no
 # cambia la conducta no prueba nada de la cobertura.
 ('13 DE MAS: el modo sin estudio esconde tambien «Medir»', 'TC-1202',
  "    ['ig-imgv-grande', 'ig-imgv-asig', 'ig-imgv-medir'].forEach(id => {\n      const e = document.getElementById(id);\n      if (e) e.style.display = '';\n    });",
  "    ['ig-imgv-grande', 'ig-imgv-asig'].forEach(id => {\n      const e = document.getElementById(id);\n      if (e) e.style.display = '';\n    });\n    { const _bm0 = document.getElementById('ig-imgv-medir'); if (_bm0) _bm0.style.display = 'none'; }"),

 ('14 el boton PDF del visor deja de leer el estado de la miniatura', 'TC-1205',
  "  try { enPdf = puedePdf && typeof _imgEnPdf === 'function' && _imgEnPdf(slot); } catch (e) { enPdf = false; }",
  "  enPdf = false;"),

 ('15 «Datos» vuelve a no pintarse con «Elegir imagenes» apagado', 'TC-1206',
  "    /* LOTE 41 · PUNTO 4 — «Datos» también con el modo elegir apagado. */\n    _igDatosSidePintar(cont);\n    return;",
  "    return;"),

 ('17 el rotulo del triangulo NO vuelve al salir del extremo', 'TC-1205',
  "      b.title = off ? 'No hay más imágenes de este lado' : rot;",
  "      b.title = off ? 'No hay más imágenes de este lado' : b.title;"),

 # /!\ Y LA 16 TIENE QUE SACAR LA ASIGNACION, NO PONERLE UN `if (false) {}` DELANTE. La primera
 # version insertaba eso ANTES del comentario, o sea que `_cineNav = null` seguia corriendo:
 # sobrevivio porque no revertia nada.
 ('16 cineDescartar vuelve a dejar pegada la marca de «sin estudio»', 'TC-1204',
  "     una tercera puerta lea `_medAjeno` sin preguntar por el visor, el defecto es mudo. */\n  _cineNav = null;",
  "     una tercera puerta lea `_medAjeno` sin preguntar por el visor, el defecto es mudo. */"),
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
    res = []
    try:
        for i, (nom, caso, viejo, nuevo) in enumerate(MUT, 1):
            if solo and i not in solo:
                continue
            c = orig.count(viejo)
            if c != 1:
                res.append((i, nom, 'NO APLICA', 'apariciones: %d' % c))
                print('  %02d  NO APLICA  %s (apariciones %d)' % (i, nom, c), flush=True)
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
