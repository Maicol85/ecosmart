#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l45.py — barrido de MUTACIONES DIRIGIDAS del lote 45 (2026-12-17).

Cada mutacion revierte UNA de las cosas que las dos partes del lote cambiaron —o la aplica DE
MAS— sobre el index.html del directorio donde se lo corra, y exige que el caso que le toca se
ponga ROJO. Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l45.py              # todas
  python3 scripts/_mut_l45.py --solo 1,2   # un grupo

⚠️ SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. El arnes restaura el original y comprueba
   su md5, pero con el arbol vivo cualquier corte a mitad de camino deja una mutacion aplicada y
   la medicion siguiente se hace sobre un archivo envenenado.
⚠️ EXIGE LA LINEA RESULTADO EN LA SALIDA. Si el suite no arranca, stdout queda vacio, no hay
   ningun signo de falla y TODAS las mutaciones saldrian «sobrevivio» — indistinguible de «no hay
   cobertura». Sin esa linea el veredicto es NO CORRIO.
⚠️ SEIS DE LAS VEINTIUNA NO REVIERTEN NADA: LA APLICAN DE MAS. La 08 hace que la ✕ se lleve
   TODAS las lineas y no solo la suya, la 09 que el vinculador le robe la linea a una medicion
   anterior, la 14 que «Borrar» diga que hizo algo sobre una imagen limpia, la 17 que el renglon
   tocable se pinte sin valor en la app, la 21 que el modal arranque con la opcion que lleva
   datos y la 26 que el limpiador se lleve tambien la tabla de cuantificacion. Existen porque las
   condiciones que las matan son CONTROLES NEGATIVOS, y un control negativo que ninguna mutacion
   puede romper no esta probando nada.
⚠️ EL VINCULO TIENE DOS BORDES Y HAY QUE MUTAR LOS DOS. `_d2Capturar` y `_dopCapturar` atan por
   su cuenta: una mutacion que rompa uno solo sobrevive si el caso mide nada mas que el otro. Es
   la leccion que el D-11 dejo escrita, y por eso TC-1225 lleva su bloque (F).
"""
import hashlib, os, re, shutil, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

# (nombre, caso, viejo, nuevo) — `viejo` tiene que aparecer EXACTAMENTE una vez.
MUT = [
 # ── PARTE 1 · el vinculo linea <-> fila ────────────────────────────────────────
 ('01 el vinculador no estampa el campo: la linea vuelve a ser anonima', 'TC-1225',
  '    mejor.campo = campo;',
  '    void campo;'),

 ('02 re-medir deja de retirar la linea anterior (punto 5)', 'TC-1225',
  '        if (o && o !== mejor && o.campo === campo) a.splice(i, 1);\n'
  '      }\n'
  '    });\n'
  '    mejor.campo = campo;',
  '        void o;\n'
  '      }\n'
  '    });\n'
  '    mejor.campo = campo;'),

 ('03 el borde del cajon 2D deja de atar', 'TC-1225',
  "  try { if (typeof _medVincular === 'function') _medVincular(dest); } catch (e) {}",
  '  /* mut */'),

 ('04 el borde del cajon Doppler deja de atar', 'TC-1225',
  "  try { if (atado && typeof _medVincular === 'function') _medVincular(atado); } catch (e) {}",
  '  /* mut */'),

 ('05 la rama de velocidad ARMADA del Doppler no anota su fila', 'TC-1225',
  "               _dopMarcarOrigen('gen.vel'); _dopMarcarOrigen('gen.grad'); atado = 'gen.vel'; }\n"
  '    else atado = dest;',
  "               _dopMarcarOrigen('gen.vel'); _dopMarcarOrigen('gen.grad'); atado = 'gen.vel'; }"),

 ('06 la X del cajon 2D deja de llevarse su linea (punto 2)', 'TC-1225',
  "  /* LOTE 45 · PARTE 1 (punto 2): y se va su línea, sólo la suya. Mismo dueño que `dopBorrar`. */\n"
  "  try { if (typeof _medQuitarLineasDe === 'function') _medQuitarLineasDe(campo); } catch (e) {}",
  '  /* mut */'),

 ('07 la X del cajon Doppler deja de llevarse su linea (punto 2)', 'TC-1225',
  "     por posición. Con una medición vieja —sin vínculo— devuelve 0 y la ✕ hace lo de siempre. */\n"
  "  try { if (typeof _medQuitarLineasDe === 'function') _medQuitarLineasDe(campo); } catch (e) {}",
  "     por posición. Con una medición vieja —sin vínculo— devuelve 0 y la ✕ hace lo de siempre. */"),

 ('08 DE MAS: la X se lleva TODAS las lineas y no solo la de su fila', 'TC-1225',
  "        if (o && !o.calibracion && o.campo === campo) { a.splice(i, 1); n++; }",
  "        if (o && !o.calibracion) { a.splice(i, 1); n++; }"),

 ('09 DE MAS: el vinculador ata aunque la medicion ya tenga campo', 'TC-1225',
  '    if (!mejor || mejor.campo !== undefined) return false;',
  '    if (!mejor) return false;'),

 ('10 el vinculador toma la medicion MAS VIEJA en vez de la ultima', 'TC-1225',
  '        if (n >= bn) { bn = n; mejor = o; }',
  '        if (mejor === null) { bn = n; mejor = o; }'),

 # ── PARTE 1 · «Borrar» borra todo (punto 3) ────────────────────────────────────
 # ⚠️ EL BOTON TIENE **DOS** CABLEADOS Y EL SEGUNDO PISA AL PRIMERO, y lo encontro ESTE barrido:
 # la 11 anclaba en el primero -- el de `_vBarraCablear`, que se cablea una sola vez -- y
 # SOBREVIVIO, porque el de `_medFijosCablear` corre en cada repintado de la barra y lo pisa. Asi
 # salio que mi propia PARTE 1 habia cambiado uno solo de los dos y el boton seguia borrando de a
 # una. Hoy la 11 ancla en el que MANDA. Sobre el primero no hay mutacion a proposito: una que lo
 # revierta sola no se puede matar, porque el segundo la tapa -- es cobertura que no se puede
 # tener, no cobertura que falta. Declarado en PENDIENTES como L45-j.
 ('11 «Borrar» vuelve a borrar de a UNA en el cableado QUE MANDA (revierte el punto 3)', 'TC-1226',
  '  _on(bb, medBorrarTodo);',
  '  _on(bb, medBorrarUna);'),

 ('12 «Borrar» ya no devuelve las filas al valor de la app', 'TC-1226',
  '  campos.forEach(c => { try { _medFilaBorrar(c); } catch (e) {} });',
  '  /* mut */'),

 ('13 el title del boton vuelve a prometer «una por clic»', 'TC-1226',
  'Borra todas las l\u00edneas de esta imagen y devuelve cada fila al valor de la app.',
  'Borra UNA medici\u00f3n por clic, empezando por la \u00faltima.'),

 ('14 DE MAS: «Borrar» dice que hizo algo sobre una imagen ya limpia', 'TC-1226',
  'function medBorrarTodo() {\n'
  '  let algo = false;',
  'function medBorrarTodo() {\n'
  '  let algo = true;'),

 # ── PARTE 1 · el renglon «en la app: X» tocable (punto 4) ───────────────────────
 ('15 el renglon vuelve a ser un div y deja de ser tocable', 'TC-1226',
  "  try { puede = !!(campo && typeof _medAppAFilaPosible === 'function' && _medAppAFilaPosible(campo)); }",
  '  try { puede = false; }'),

 ('16 la delegacion del cajon 2D deja de atender el renglon tocable', 'TC-1226',
  "[data-d2-borrar],[data-d2-acc],[data-med-appfila]",
  "[data-d2-borrar],[data-d2-acc]"),

 ('17 DE MAS: el renglon tocable se pinta aunque la app no tenga ese valor', 'TC-1226',
  '  if (!puede)\n'
  "    return '<div style=\"font-size:9px;color:var(--text2);font-weight:400;white-space:nowrap;\">' +",
  '  if (false)\n'
  "    return '<div style=\"font-size:9px;color:var(--text2);font-weight:400;white-space:nowrap;\">' +"),

 # ── PARTE 2a · el menu de Exportar ─────────────────────────────────────────────
 ('18 el item del nivel completo vuelve a abrir el panel que pregunta', 'TC-1227',
  "igIOCerrar();exportarInformesJSON('completo')",
  'igIOCerrar();exportarInformesJSON()'),

 ('19 el detalle tecnico del cartel nace ABIERTO en vez de plegado', 'TC-1227',
  "    const det = document.createElement('details');",
  "    const det = document.createElement('details'); det.open = true;"),

 # ── PARTE 2b · la ficha anonima y la lista blanca ──────────────────────────────
 ('20 la ficha anonima deja pasar las claves del paciente', 'TC-1228',
  "  const out = { id: (inf && typeof inf.id === 'number') ? inf.id : Date.now() + n,\n"
  "                nombre: 'Estudio ' + n, ci: '', campos: campos };",
  "  const out = Object.assign({}, inf, { campos: campos });",),

 ('21 DE MAS: el modal arranca con la opcion que lleva los datos del paciente', 'TC-1228',
  "        rd.checked = (clave === 'sin');",
  "        rd.checked = (clave === 'con');"),

 ('22 el «Exportar» duplicado vuelve a la seccion «Datos»', 'TC-1228',
  "  const ay3 = document.createElement('div');\n"
  "  ay3.id = 'ig-datos-ayuda-exp';",
  "  const dup = document.createElement('button');\n"
  "  dup.textContent = '\U0001F4E4 Exportar las elegidas';\n"
  '  cont.appendChild(dup);\n'
  "  const ay3 = document.createElement('div');\n"
  "  ay3.id = 'ig-datos-ayuda-exp';"),

 ('23 la lista blanca de campos deja de derivarse y se queda vacia', 'TC-1228',
  '    return _MED_CIRC_IDS ? Object.keys(_MED_CIRC_IDS) : [];',
  '    return [];'),

 # ── PARTE 2b · el limpiador de metadatos ───────────────────────────────────────
 ('24 el APP14 de Adobe deja de conservarse', 'TC-1229',
  "          if (t === 'Adobe') conservar = true;",
  '          void t;'),

 ('25 el limpiador deja pasar el comentario COM, que es donde estaba la fuga', 'TC-1229',
  '        const esApp = (m >= 0xE0 && m <= 0xEF), esCom = (m === 0xFE);',
  '        const esApp = (m >= 0xE0 && m <= 0xEF), esCom = false;'),

 ('26 DE MAS: el limpiador se lleva tambien la tabla de cuantificacion', 'TC-1229',
  '        let conservar = !(esApp || esCom);',
  '        let conservar = !(esApp || esCom || m === 0xDB);'),

 ('27 los offsets del cine no se rehacen: quedan los del archivo sucio', 'TC-1229',
  '    limpios.forEach(x => { nuevos.push(q); datos.set(x, q); q += x.length; });',
  '    let z = 0;\n'
  '    limpios.forEach(x => { nuevos.push(O[z] || 0); datos.set(x, q); q += x.length; z++; });'),
]


def correr(caso):
    r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                       cwd=RAIZ, capture_output=True, text=True, timeout=900)
    out = r.stdout + r.stderr
    if 'RESULTADO' not in out:
        return 'NO CORRIO', out[-400:]
    rojo = re.search(r'RESULTADO: (\d+)/(\d+)', out)
    nC = len(re.findall(r'condicion:', out))
    if rojo and rojo.group(1) == '0':
        return 'MUERTA', '%s condicion(es) en rojo' % nC
    return 'SOBREVIVIO', out[out.find('RESULTADO'):][:200]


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
