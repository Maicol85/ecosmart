#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Barrido de mutaciones del lote 37.

QUE HACE. Por cada mutacion: la aplica sobre una COPIA del arbol en un worktree aparte
--nunca sobre el archivo vivo--, corre los casos que le tocan y espera que alguno se
ponga ROJO. Una mutacion que sobrevive es un hueco de cobertura.

EL MOTOR ES EL DEL LOTE 34, con sus tres guardas, y las tres hacen falta:
  1 · se escribe con flush + fsync y se RELEE el archivo comparando su md5 contra el del
      mutante que se quiso escribir. Sin esto, un archivo de 14,7 MB puede quedar a medio
      volcar y la bateria mide el arbol SANO: el lote 34 publico tres «sobrevivio» falsos
      por exactamente eso, y un «sobrevivio» falso se lee igual que «no hay cobertura».
  2 · se verifica que el ANCLA ya no este en lo que se releyo. Un ancla que no empareja
      deja la mutacion sin aplicar, y entonces sobrevive SIEMPRE.
  3 · las anclas se verifican UNICAS antes de correr una sola mutacion.
Si algo de eso falla, el veredicto es NO CORRIO y no «sobrevivio».

TRES DE LAS MUTACIONES NO REVIERTEN NADA: aplican el arreglo DE MAS --abrir nunca en vez
de abrir siempre, el title del boton de la imagen tambien renombrado, el apagado puesto
sin condicion--. Esa es la mitad que un barrido de solo reversiones no mide.

    python3 scripts/_mut_l37.py            # todas
    python3 scripts/_mut_l37.py M3 M7      # solo algunas
"""
import hashlib
import io
import os
import re
import subprocess
import sys

REPO = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart'
VIVO = os.path.join(REPO, 'index.html')
WT = os.environ.get('L37_WT', '')
SAL = os.environ.get('L37_SAL', '/tmp')


def md5(b):
    return hashlib.md5(b).hexdigest()


# (id, titulo, [(ancla, reemplazo), ...], [casos])
MUT = [
    ('M1', 'A1: se quita la compuerta -- el visor se abre tambien desde CeiboLink (REVIERTE)',
     [("if (origen !== 'ceibolink') _cineAbrir(loops);", "_cineAbrir(loops);")],
     ['TC-1190']),

    ('M2', 'A1 DE MAS: no se abre NUNCA, ni por la puerta explicita (NO revierte)',
     [("if (origen !== 'ceibolink') _cineAbrir(loops);", "if (false) _cineAbrir(loops);"),
      ("  if (puerta === 'bib') {", "  if (puerta === 'bib' && false) {")],
     ['TC-1190']),

    ('M3', 'A5: vuelven los rotulos viejos del encabezado (REVIERTE)',
     [("      const rotFs = on ? 'Reducir visor' : 'Ampliar visor';",
       "      const rotFs = on ? 'Salir de pantalla completa' : 'Pantalla completa';")],
     ['TC-1110']),

    ('M4', 'A5 DE MAS: el title nuevo se escribe tambien en el boton de la IMAGEN (NO revierte)',
     [("    b.setAttribute('title', on ? 'Salir de pantalla completa' : 'Pantalla completa');",
       "    b.setAttribute('title', on ? 'Reducir visor' : 'Ampliar visor');")],
     ['TC-1110']),

    ('M5', 'A2: la X de arriba vuelve a MINIMIZAR, como antes del lote 37 (REVIERTE)',
     [("    ov.querySelector('#cine-cerrar-todo').onclick = cineDescartar;",
       "    ov.querySelector('#cine-cerrar-todo').onclick = cineCerrar;")],
     ['TC-1107']),

    ('M6', 'A2: el «--» cierra en vez de minimizar -- los dos botones hacen lo mismo (NO revierte)',
     [("    ov.querySelector('#cine-minimizar').onclick = cineOcultar;",
       "    ov.querySelector('#cine-minimizar').onclick = cineDescartar;")],
     ['TC-1107']),

    ('M7', 'A3: cineDescartar vuelve a limpiar los dos cajones (REVIERTE)',
     [("  try { if (typeof _dopRender === 'function') _dopRender(); } catch (e) {}\n"
       "  try { if (typeof _d2Render === 'function') _d2Render(); } catch (e) {}\n"
       "  /* Y el desplazamiento de la pagina, por lo mismo que en `cineOcultar`. */",
       "  try { if (typeof _dopLimpiar === 'function') _dopLimpiar(); } catch (e) {}\n"
       "  try { if (typeof _d2Limpiar === 'function') _d2Limpiar(); } catch (e) {}\n"
       "  try { if (typeof _dopRender === 'function') _dopRender(); } catch (e) {}\n"
       "  try { if (typeof _d2Render === 'function') _d2Render(); } catch (e) {}\n"
       "  /* Y el desplazamiento de la pagina, por lo mismo que en `cineOcultar`. */")],
     ['TC-1191']),

    ('M8', 'A3: cineDescartar vuelve a soltar las cuatro sesiones de medicion (REVIERTE)',
     [("  _vTodas().forEach(V => _vCon(V, () => {\n"
       "    try { medCerrarVisor(); } catch (e) { console.error('descartar/medCerrarVisor ' + V.pfx, e); }\n"
       "  }));",
       "  _vTodas().forEach(V => _vCon(V, () => {\n"
       "    try { medCerrarVisor(); } catch (e) { console.error('descartar/medCerrarVisor ' + V.pfx, e); }\n"
       "    try { _medSoltarSesiones(); } catch (e) {}\n"
       "    try { _V.aiv = null; } catch (e) {}\n"
       "  }));")],
     ['TC-1191', 'TC-270']),   # TC-1191 (D3) es la condicion nueva que el barrido pidio

    ('M9', 'A3: borrar un area deja de borrar su valor -- borrar no borra (REVIERTE)',
     [("  _medAreaValBorrar(m);", "  if (false) _medAreaValBorrar(m);")],
     ['TC-1191']),

    ('M10', 'A3 DE MAS: el valor guardado le gana al contorno de la imagen actual (NO revierte)',
     [("  try { (_medAreas || []).forEach(function (a) {\n"
       "    if (a && a.est === est && a.cm2 != null) v = a.cm2; }); } catch (e) {}\n"
       "  if (v != null) return v;",
       "  try { const gg = _medAreaVal[String(est)];\n"
       "        if (gg != null && isFinite(gg)) return Number(gg); } catch (e) {}\n"
       "  try { (_medAreas || []).forEach(function (a) {\n"
       "    if (a && a.est === est && a.cm2 != null) v = a.cm2; }); } catch (e) {}\n"
       "  if (v != null) return v;")],
     ['TC-1191']),

    # LAS DOS PUERTAS, Y CADA ANCLA CON SU CONTEXTO PROPIO: limpiarCampos y cerrarSesionReal
    # tienen la MISMA linea, asi que un ancla pelada empareja dos veces y el guardia de unicidad
    # la rechaza -- como debe. Se distinguen por la linea que las sigue.
    ('M11', 'A3: las DOS puertas del estudio nuevo vuelven a cineDescartar (REVIERTE)',
     [("  if (typeof cineSoltarTodo === 'function') { try { cineSoltarTodo(); } catch (e) {} }\n"
       "  /* Y la sesi\u00f3n de asociaciones libres",
       "  if (typeof cineDescartar === 'function') { try { cineDescartar(); } catch (e) {} }\n"
       "  /* Y la sesi\u00f3n de asociaciones libres"),
      ("  if (typeof cineSoltarTodo === 'function') { try { cineSoltarTodo(); } catch (e) {} }\n"
       "  /* \u26a0\ufe0f Y LA COLA DE CINELOOPS PENDIENTES",
       "  if (typeof cineDescartar === 'function') { try { cineDescartar(); } catch (e) {} }\n"
       "  /* \u26a0\ufe0f Y LA COLA DE CINELOOPS PENDIENTES")],
     ['TC-1191']),

    ('M12', 'A6: el «--» de la capa de solo imagen no se crea (REVIERTE)',
     [("  capa.appendChild(bmin);", "  if (false) capa.appendChild(bmin);")],
     ['TC-1192']),

    ('M13', 'A6: la X de solo imagen vuelve a salir solo del modo (REVIERTE)',
     [("  bsal.onclick = function () { cineDescartar(); };",
       "  bsal.onclick = function () { cineSoloSalir(); };")],
     ['TC-1192']),

    ('M14', 'A6: el foco inicial vuelve a la X, que ahora cierra el visor (REVIERTE)',
     [("  try { bmin.focus(); } catch (e) {}", "  try { bsal.focus(); } catch (e) {}")],
     ['TC-1192']),

    ('M15', 'B3: al reponer, el aspecto apagado no vuelve (REVIERTE el defecto del medico)',
     [("    if (d.off) _clnkAvBotonApagar(b, d.motivo);\n"
       "    else { _clnkAvBotonEncender(b); b.disabled = d.dis; }",
       "    b.disabled = d.dis;")],
     ['TC-1193']),

    ('M16', 'B3: lo que se guarda vuelve a no traer el estado apagado (REVIERTE)',
     [("                       off: _clnkAvBotonApagado(b),\n"
       "                       motivo: b ? (b.getAttribute('title') || '') : '' });",
       "                       off: false, motivo: '' });")],
     ['TC-1193']),

    ('M17', 'B3 DE MAS: al reponer se apaga SIEMPRE, con off o sin off (NO revierte)',
     [("    if (d.off) _clnkAvBotonApagar(b, d.motivo);\n"
       "    else { _clnkAvBotonEncender(b); b.disabled = d.dis; }",
       "    _clnkAvBotonApagar(b, d.motivo);")],
     ['TC-1193']),
]


def anclas_unicas(src):
    """Las anclas se verifican UNICAS antes de correr una sola mutacion."""
    mal = []
    for mid, tit, pares, casos in MUT:
        for anc, _ in pares:
            n = src.count(anc)
            if n != 1:
                mal.append((mid, n, anc.strip().split('\n')[0][:70]))
    return mal


def main():
    pedidas = [a for a in sys.argv[1:] if re.match(r'^M\d+$', a)]
    src = io.open(VIVO, encoding='utf-8').read()
    md5_vivo = md5(src.encode('utf-8'))
    print('arbol vivo: md5 %s, %d lineas' % (md5_vivo, src.count('\n') + 1))

    mal = anclas_unicas(src)
    if mal:
        print('\nABORTA: anclas que no emparejan EXACTAMENTE una vez:')
        for mid, n, frag in mal:
            print('   %s: %d apariciones -> %s' % (mid, n, frag))
        return 2
    print('las %d anclas emparejan exactamente una vez cada una.\n' % sum(len(p) for _, _, p, _ in MUT))

    if not WT or not os.path.isdir(WT):
        print('ABORTA: falta L37_WT (worktree de trabajo)')
        return 2
    destino = os.path.join(WT, 'index.html')

    res = []
    for mid, tit, pares, casos in MUT:
        if pedidas and mid not in pedidas:
            continue
        mut = src
        for anc, rep in pares:
            mut = mut.replace(anc, rep, 1)
        if mut == src:
            res.append((mid, 'NO CORRIO', 'la mutacion no cambio nada'))
            print('%-5s NO CORRIO  (sin cambio)  %s' % (mid, tit))
            continue
        esperado = md5(mut.encode('utf-8'))
        with io.open(destino, 'w', encoding='utf-8') as f:
            f.write(mut)
            f.flush()
            os.fsync(f.fileno())
        leido = io.open(destino, 'rb').read()
        if md5(leido) != esperado:
            res.append((mid, 'NO CORRIO', 'el mutante no quedo escrito'))
            print('%-5s NO CORRIO  (md5 del mutante no coincide)' % mid)
            continue
        txt = leido.decode('utf-8')
        # LA GUARDA EXISTE PARA CAZAR "la mutacion no se aplico", y tiene DOS formas segun el
        # tipo de mutacion. Una REVERSION hace desaparecer su ancla, asi que ahi se puede exigir
        # su ausencia. Una mutacion que INSERTA conserva el texto original dentro de su propio
        # reemplazo --es legitimo-- y exigir la ausencia del ancla la declaraba NO CORRIO sin que
        # nada estuviera mal: le paso a M7 y a M10 en la primera pasada. Para esas se exige que
        # el REEMPLAZO COMPLETO este presente, que es la misma garantia por el otro lado.
        falla = ''
        for anc, rep in pares:
            if rep not in txt:
                falla = 'el reemplazo no quedo en lo que se midio'
                break
            if anc not in rep and anc in txt:
                falla = 'el ancla sigue en lo que se midio'
                break
        if falla:
            res.append((mid, 'NO CORRIO', falla))
            print('%-5s NO CORRIO  (%s)' % (mid, falla))
            continue

        rojos, salidas = [], []
        for tc in casos:
            p = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', tc],
                               cwd=WT, capture_output=True, text=True, timeout=900)
            out = p.stdout + p.stderr
            salidas.append(out)
            if 'RESULTADO' not in out:
                rojos.append((tc, 'NO CORRIO'))
            elif ' CON FALLAS' in out:
                rojos.append((tc, 'ROJO'))
            else:
                rojos.append((tc, 'verde'))
        with io.open(os.path.join(SAL, '_sal_l37_%s.txt' % mid), 'w', encoding='utf-8') as f:
            f.write('\n\n'.join(salidas))
        if any(e == 'NO CORRIO' for _, e in rojos):
            v = 'NO CORRIO'
        elif any(e == 'ROJO' for _, e in rojos):
            v = 'MUERTA'
        else:
            v = 'SOBREVIVIO'
        res.append((mid, v, ' '.join('%s=%s' % x for x in rojos)))
        print('%-5s %-11s %s   [%s]' % (mid, v, tit, ' '.join('%s=%s' % x for x in rojos)))

    # el archivo vivo no se toco: se verifica
    final = md5(io.open(VIVO, 'rb').read())
    print('\narbol vivo al terminar: md5 %s  (%s)' %
          (final, 'INTACTO' if final == md5_vivo else 'CAMBIO -- revisar'))
    muertas = sum(1 for _, v, _ in res if v == 'MUERTA')
    print('%d/%d muertas' % (muertas, len(res)))
    for mid, v, d in res:
        if v != 'MUERTA':
            print('   %s %s: %s' % (mid, v, d))
    return 0 if muertas == len(res) else 1


if __name__ == '__main__':
    sys.exit(main())
