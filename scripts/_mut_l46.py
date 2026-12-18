#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l46.py — barrido de MUTACIONES DIRIGIDAS del lote 46 (2026-12-18).

Cada mutacion revierte UNA de las dos cosas que este lote cambio —o la aplica DE MAS— sobre el
index.html del directorio donde se lo corra, y exige que el caso que le toca se ponga ROJO. Una
mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l46.py              # todas
  python3 scripts/_mut_l46.py --solo 1,2   # un grupo

⚠️ SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. El arnes restaura el original y comprueba
   su md5, pero con el arbol vivo cualquier corte a mitad de camino deja una mutacion aplicada y
   la medicion siguiente se hace sobre un archivo envenenado.
⚠️ EXIGE LA LINEA RESULTADO EN LA SALIDA. Si el suite no arranca, stdout queda vacio, no hay
   ningun signo de falla y TODAS las mutaciones saldrian «sobrevivio» — indistinguible de «no hay
   cobertura». Sin esa linea el veredicto es NO CORRIO.
⚠️ CUATRO DE LAS ONCE NO REVIERTEN NADA: LA APLICAN DE MAS. La 03 hace que la guarda PISE siempre
   —que es volver a tener dos escribientes—, la 06 que el pintor de «Datos» no pinte nunca, la 08
   que se retire el de la BARRA en vez del de «Datos» —la otra opcion, la que rompe la adyacencia
   con «Exportar»— y la 11 que el boton salga con `disabled`. Existen porque las condiciones que
   las matan son CONTROLES NEGATIVOS, y un control negativo que ninguna mutacion puede romper no
   esta probando nada.
⚠️ DOS MUTACIONES SOBREVIVIERON EN LA PRIMERA PASADA Y LAS DOS ERAN HUECOS DE LAS CONDICIONES.
   · La 04 -quitarle el cableado al DUEÑO- pasaba porque la GUARDA lo repone en el primer
     repintado, y el caso leia el onclick DESPUES de encender la medicion: un arbol sin dueño se
     veia igual que uno sano. Hoy TC-1230 (A2) lo lee ANTES del primer repintado.
   · La 05 -cablear la guarda a medBorrarUna- pasaba por una trampa de la instrumentacion del
     propio caso: su espia definia una propiedad propia `onclick` sobre el nodo, que SOMBREA el
     accessor del prototipo pero NO desregistra el manejador ya puesto, asi que el clic seguia
     ejecutando el del dueño y lo que la guarda asignaba no llegaba nunca al evento. Los bloques
     (C) y (D) median el manejador VIEJO. Hoy el espia se desarma antes de medir conducta.
"""
import hashlib, os, re, shutil, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

GUARDA = '  if (bb && !bb.onclick) bb.onclick = _vBind(_V0, medBorrarTodo);'
DATOS  = "  if (!cont.querySelector('.anahi-btn')) _anahiBoton(cont);"

# (nombre, caso, viejo, nuevo) — `viejo` tiene que aparecer EXACTAMENTE una vez.
MUT = [
 # ── PARTE 1 · el cableado unico de «Borrar» ───────────────────────────────────
 ('01 se repone el SEGUNDO cableado: vuelve a pisar en cada repintado', 'TC-1230',
  GUARDA, '  _on(bb, medBorrarTodo);'),

 ('02 la guarda se va del todo: un nodo sin cablear se queda mudo', 'TC-1230',
  GUARDA, '  /* mut */'),

 ('03 DE MAS: la guarda PISA siempre -- se le saca el !bb.onclick', 'TC-1230',
  GUARDA, '  if (bb) bb.onclick = _vBind(_V0, medBorrarTodo);'),

 ('04 el DUEÑO deja de cablear: lo tapa la guarda, y (A2) lo caza antes del repintado', 'TC-1230',
  "  on('cine-med-borrar', medBorrarTodo);", '  /* mut */'),

 ('05 la guarda cablea a medBorrarUna: el boton repuesto borra de a UNA', 'TC-1230',
  GUARDA, '  if (bb && !bb.onclick) bb.onclick = _vBind(_V0, medBorrarUna);'),

 # ── PARTE 2 · un solo boton «Para <nombre>» ───────────────────────────────────
 ('06 DE MAS: el pintor de «Datos» no pinta el boton NUNCA', 'TC-1231',
  DATOS, '  /* mut */'),

 ('07 se revierte la condicion: «Datos» vuelve a pintarlo siempre', 'TC-1231',
  DATOS, '  _anahiBoton(cont);'),

 ('08 DE MAS: se retira el de la BARRA en vez del de «Datos»', 'TC-1231',
  '    _anahiBoton(barra);', '    /* mut */'),

 ('09 la condicion se invierte: pinta justo cuando ya hay uno', 'TC-1231',
  DATOS, "  if (cont.querySelector('.anahi-btn')) _anahiBoton(cont);"),

 ('10 la condicion busca una clase que no existe: no condiciona nada', 'TC-1231',
  DATOS, "  if (!cont.querySelector('.anahi-btn-que-no-existe')) _anahiBoton(cont);"),

 ('11 DE MAS: el boton sale con disabled y deja de poder explicarse', 'TC-1231',
  "  if (!act) { b.setAttribute('aria-disabled', 'true'); b.style.opacity = '.62'; }",
  "  if (!act) { b.setAttribute('aria-disabled', 'true'); b.disabled = true; b.style.opacity = '.62'; }"),
]


def correr(caso):
    r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                       cwd=RAIZ, capture_output=True, text=True, timeout=900)
    out = r.stdout + r.stderr
    if 'RESULTADO' not in out:
        return 'NO CORRIO', out[-400:]
    rojo = re.search(r'RESULTADO: (\d+)/(\d+)', out)
    nC = len(re.findall(r'condicion:', out))
    cond = re.findall(r'condicion: \u00ab\(([^)]*)\)', out)
    if rojo and rojo.group(1) == '0':
        return 'MUERTA', '%s condicion(es) en rojo: %s' % (nC, ','.join(cond[:6]))
    return 'SOBREVIVIO', out[out.find('RESULTADO'):][:160]


def main():
    solo = None
    for a in sys.argv[1:]:
        if a.startswith('--solo'):
            v = a.split('=', 1)[1] if '=' in a else sys.argv[sys.argv.index(a) + 1]
            solo = set(int(x) for x in v.replace(',', ' ').split())
    orig = open(IDX, encoding='utf-8').read()
    m0 = md5(IDX)
    bak = tempfile.mktemp(suffix='.html')
    shutil.copy2(IDX, bak)
    res = []
    try:
        for i, ent in enumerate(MUT, 1):
            if solo and i not in solo:
                continue
            nom, caso, viejo, nuevo = ent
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
            print('  %02d  %-11s [%s] %s  —  %s' % (i, v, caso, nom, det), flush=True)
    finally:
        open(IDX, 'w', encoding='utf-8').write(orig)
        assert md5(IDX) == m0, 'EL ARCHIVO VIVO NO VOLVIO A SU md5'
        try: os.unlink(bak)
        except OSError: pass
    muertas = sum(1 for x in res if x[2] == 'MUERTA')
    print('')
    print('  RESULTADO DEL BARRIDO: %d/%d muertas' % (muertas, len(res)))
    for i, nom, v, det in res:
        if v != 'MUERTA':
            print('    ⚠️ %02d %s — %s · %s' % (i, v, nom, det))
    return 0 if muertas == len(res) else 1


if __name__ == '__main__':
    sys.exit(main())
