#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l43.py — barrido de MUTACIONES DIRIGIDAS del lote 43 (2026-12-15).

Cada mutacion revierte UNA de las cosas que este lote cambio —o la aplica DE MAS— sobre el
index.html del directorio donde se lo corra, y exige que SU caso se ponga ROJO. Una mutacion que
sobrevive es cobertura que no existe.

  python3 scripts/_mut_l43.py              # todas
  python3 scripts/_mut_l43.py --solo 1,2   # algunas

/!\ SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO.
/!\ EXIGE LA LINEA RESULTADO EN LA SALIDA: sin ella el veredicto es NO CORRIO.
/!\ CINCO NO REVIERTEN NADA: LA APLICAN DE MAS. La 02 abre chico SIEMPRE —tambien un cineloop de
   un estudio, donde el gesto es medir—, la 05 deja el chico puesto mientras se mide, la 13
   repone un plan de abanico sobre un registro VIEJO que no lo trae, la 18 muestra el aviso de
   cambio de dia SIEMPRE y la 20 lo deja pegado al cerrar el visor. Existen porque las
   condiciones que las matan son CONTROLES NEGATIVOS, y un control negativo que ninguna mutacion
   puede romper no prueba nada.
"""
import hashlib, os, re, sys, subprocess

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

# (nombre, caso, viejo, nuevo) — `viejo` tiene que aparecer EXACTAMENTE una vez.
MUT = [
 # ── B · EL NIVEL CHICO ────────────────────────────────────────────────────────────────────
 ('01 el cineloop de la galeria vuelve a abrir GRANDE', 'TC-1217',
  "  try { return !!(typeof _cineNav !== 'undefined' && _cineNav && _cineNav.tipo === 'galeria'); }\n  catch (e) { return false; }",
  "  return false;"),

 ('02 DE MAS: abre chico SIEMPRE, tambien un cineloop de un estudio', 'TC-1217',
  "  try { return !!(typeof _cineNav !== 'undefined' && _cineNav && _cineNav.tipo === 'galeria'); }\n  catch (e) { return false; }",
  "  return true;"),

 ('03 el ancho del modal en chico vuelve al de siempre', 'TC-1217',
  '  #cine-ov.cine-chico:not(.cine-max):not(.cine-fs) > #cine-modal { max-width: 520px !important; }',
  '  #cine-ov.cine-chico:not(.cine-max):not(.cine-fs) > #cine-modal { max-width: 520px; }'),

 ('04 la columna de medidas vuelve a reservar sus 380 px en chico', 'TC-1217',
  '  #cine-ov.cine-chico:not(.cine-max):not(.cine-fs) [id$="cine-col"] { display: none !important; }',
  '  #cine-ov.cine-chico:not(.cine-max):not(.cine-fs) [id$="cine-colX"] { display: none !important; }'),

 ('05 DE MAS: el chico se queda puesto mientras se mide', 'TC-1217',
  "  const chico = !midiendo && _cineChicoPide();",
  "  const chico = _cineChicoPide();"),

 # /!\ LA 06 YA NO EXISTE, y no porque no se pudiera matar: la LINEA que revertia se retiro del
 #    index.html. Reencajar al cambiar de nivel no hacia nada —el envoltorio se encaja con
 #    formulas y la capa de marcas la repinta medToggle en la unica transicion que hay—, asi que
 #    lo que quedo en su lugar es una lapida y la condicion (C3c) de TC-1217, que mide la capa.

 ('07 el tope de alto del chico se le pega al maximizado', 'TC-1217',
  '  #cine-ov.cine-chico:not(.cine-max):not(.cine-fs) { --cine-imgh: min(70vh, 390px); }',
  '  #cine-ov.cine-chico { --cine-imgh: min(70vh, 390px) !important; }'),

 ('08 maximizar deja de ganarle al chico TAMBIEN en el ancho', 'TC-1217',
  '  #cine-ov.cine-chico:not(.cine-max):not(.cine-fs) > #cine-modal { max-width: 520px !important; }\n',
  '  #cine-ov.cine-chico > #cine-modal { max-width: 520px !important; }\n'),

 # ── A · LA ETIQUETA QUE VIAJA AL DISCO ────────────────────────────────────────────────────
 ('09 el registro vuelve a no llevar la etiqueta', 'TC-1215',
  "    geVista: String(loop.d.geVista || ''),",
  "    geVistaX: String(loop.d.geVista || ''),"),

 ('10 el registro vuelve a no llevar los numeros del abanico', 'TC-1215',
  "    geAba: loop.d.geAba ? { ns: loop.d.geAba.ns, nl: loop.d.geAba.nl,\n                            gradosSector: loop.d.geAba.gradosSector,\n                            profMM: loop.d.geAba.profMM } : null,",
  "    geAba: null,"),

 ('11 el registro guarda el PLAN ENTERO en vez de los cuatro numeros', 'TC-1215',
  "    geAba: loop.d.geAba ? { ns: loop.d.geAba.ns, nl: loop.d.geAba.nl,\n                            gradosSector: loop.d.geAba.gradosSector,\n                            profMM: loop.d.geAba.profMM } : null,",
  "    geAba: loop.d.geAba || null,"),

 ('12 al volver del disco la etiqueta no se repone', 'TC-1215',
  "  if (r.geVista) d.geVista = String(r.geVista);",
  "  if (false) d.geVista = String(r.geVista);"),

 ('13 DE MAS: se le inventa un plan de abanico a un registro viejo', 'TC-1215',
  "  if (r.geAba && typeof r.geAba === 'object') d.geAba = r.geAba;",
  "  d.geAba = (r.geAba && typeof r.geAba === 'object') ? r.geAba : { ns: 548, nl: 192, gradosSector: 70, profMM: 140 };"),

 # ── A · EL GUARDIA DE VERSION ─────────────────────────────────────────────────────────────
 ('14 el rechequeo se va: vuelve a preguntarse una sola vez al cargar', 'TC-1216',
  "function ecoVersionRechequear(){",
  "function ecoVersionRechequearX(){"),

 ('15 el rechequeo pierde su ventana y pide en cada vuelta a la pestaña', 'TC-1216',
  "    if (_ecoVerUltimo && (ahora - _ecoVerUltimo) < ECO_VER_VENTANA_MS) return false;",
  "    if (false) return false;"),

 ('16 la ventana baja a un segundo', 'TC-1216',
  "const ECO_VER_VENTANA_MS = 10 * 60 * 1000;",
  "const ECO_VER_VENTANA_MS = 1000;"),

 ('17 el rechequeo sigue preguntando con el aviso ya puesto', 'TC-1216',
  "    if (b && b.hidden === false) return false;            // ya se esta avisando",
  "    if (false) return false;"),

 # ── C · EL CAMBIO DE DIA ──────────────────────────────────────────────────────────────────
 ('18 DE MAS: el aviso de cambio de dia sale siempre', 'TC-1218',
  "  const hubo = !!(f && _igVisorDia && f !== _igVisorDia);",
  "  const hubo = !!f;"),

 ('19 el aviso de cambio de dia no sale nunca', 'TC-1218',
  "  const hubo = !!(f && _igVisorDia && f !== _igVisorDia);",
  "  const hubo = false;"),

 ('20 DE MAS: la fecha anterior se queda pegada al cerrar el visor', 'TC-1218',
  "  _igVisorDia = '';\n  try { const _d = document.getElementById('ig-imgv-dia');",
  "  try { const _d = document.getElementById('ig-imgv-dia');"),

 ('21 el visor de imagenes deja de avisar el cambio de dia', 'TC-1218',
  "  try { _igVisorDiaSync(inf ? inf.fecha_estudio : ''); } catch (e) {}",
  "  try { if (false) _igVisorDiaSync(inf ? inf.fecha_estudio : ''); } catch (e) {}"),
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
