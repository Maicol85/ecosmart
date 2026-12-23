#!/usr/bin/env python3
"""Barrido de mutaciones del lote 49, PARTE B -- las imagenes sin paciente viven solo en la biblioteca.

Corre SIEMPRE en un worktree aparte y NUNCA sobre el arbol vivo: el md5 del vivo se mide
antes y despues y el barrido aborta si cambio. Cada mutacion revierte una pieza del lote
-- o aplica el arreglo DE MAS-- y tiene que poner en rojo el caso que le toca.
"""
import hashlib, os, shutil, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def md5(p):
    return hashlib.md5(open(p, 'rb').read()).hexdigest()

# (nombre, ancla, reemplazo, caso que tiene que caer, por que)
MUT = [
 ('M01 REVIERTE EL PUNTO 2: las sin paciente vuelven a repartirse por mes',
  "    const kb = IG_GRUPO_SINPAC;",
  "    const kb = 'Envio ' + String(x.id || '');",
  'TC-1243', '(A2/A4): vuelven los grupos por tanda y el grupo unico desaparece'),

 ('M02 el grupo sin paciente deja de ir PRIMERO',
  "    if (grupos.has(IG_GRUPO_SINPAC)) orden.set(IG_GRUPO_SINPAC, grupos.get(IG_GRUPO_SINPAC));\n    ks.forEach(k2 => orden.set(k2, grupos.get(k2)));",
  "    ks.forEach(k2 => orden.set(k2, grupos.get(k2)));\n    if (grupos.has(IG_GRUPO_SINPAC)) orden.set(IG_GRUPO_SINPAC, grupos.get(IG_GRUPO_SINPAC));",
  'TC-1243', '(A2): queda al final, donde el medico no lo ve'),

 ('M03 el grupo ya no nace ABIERTO',
  "    if (!_igSinPacPlegado && grupos.has(IG_GRUPO_SINPAC)) igImgMesesAbiertos.add(IG_GRUPO_SINPAC);",
  "    if (false) igImgMesesAbiertos.add(IG_GRUPO_SINPAC);",
  'TC-1243', '(A3/A4): se esconde lo que hoy esta a la vista'),

 ('M04 la numeracion REEMPIEZA en cada envio',
  "      mostradasBand++;\n      it.n = mostradasBand;",
  "      mostradasBand++;\n      it.n = (it.bandK | 0) + 1;",
  'TC-1243', '(A5): dos imagenes con el mismo numero en el mismo grupo'),

 ('M05 DE MAS: las sin paciente entran al total de los estudios',
  "      mostradasBand++;\n      it.n = mostradasBand;",
  "      mostradasBand++; totalImgs++;\n      it.n = mostradasBand;",
  'TC-1243', '(A6): el pie deja de contarlas aparte y corre el numero de las demas'),

 ('M06 el titulo del visor vuelve a «Imagen sin estudio»',
  "  if (tit) tit.textContent = 'Imagen sin paciente asignado';",
  "  if (tit) tit.textContent = 'Imagen sin estudio';",
  'TC-1244', '(A2): el punto 5 pide ese titulo exacto'),

 ('M07 «Borrar esta imagen» no se muestra en el visor',
  "    ['ig-imgv-grande', 'ig-imgv-asig', 'ig-imgv-medir', 'ig-imgv-del'].forEach(id => {",
  "    ['ig-imgv-grande', 'ig-imgv-asig', 'ig-imgv-medir'].forEach(id => {",
  'TC-1244', '(A3/B1): queda sin forma de borrar desde el visor'),

 ('M08 DE MAS: tambien se muestra con una imagen CON estudio',
  "  { const _bd = document.getElementById('ig-imgv-del'); if (_bd) _bd.style.display = 'none'; }",
  "  { const _bd = document.getElementById('ig-imgv-del'); if (_bd) _bd.style.display = ''; }",
  'TC-1244', '(C1): la rama del estudio deja de esconderlo'),

 ('M09 el borrado del visor deja de PREGUNTAR',
  "    if (!(await borrConfirmar('\u00bfBorrar la imagen ' + (k + 1) + (total ? ' de ' + total : '') + ' de este env\u00edo?',",
  "    if (false && !(await borrConfirmar('\u00bfBorrar la imagen ' + (k + 1) + (total ? ' de ' + total : '') + ' de este env\u00edo?',",
  'TC-1244', '(B1): borra sin confirmacion, que es lo que el pedido manda conservar'),

 ('M10 el borrado del visor se lleva el ENVIO ENTERO',
  "    const r = await clnkbBorrarUna(id, 'img', k);\n    igImgVisorCerrar();",
  "    const r = await clnkbBorrar(id);\n    igImgVisorCerrar();",
  'TC-1244', '(B2): se van las tres imagenes en vez de una'),

 ('M11 el visor se queda abierto sobre una imagen que ya no existe',
  "    const r = await clnkbBorrarUna(id, 'img', k);\n    igImgVisorCerrar();",
  "    const r = await clnkbBorrarUna(id, 'img', k);",
  'TC-1244', '(B3): pinta un dataURL de algo borrado'),

 ('M12 el repintado unico deja de repintar: la celda borrada se queda',
  "function clnkbRepintarTodo() {\n  try { if (typeof igImgInvalidar === 'function') igImgInvalidar(); } catch (e) {}",
  "function clnkbRepintarTodo() {\n  if (1) return 0;",
  'TC-1244', '(B2): la galeria no se entera y la base y la pantalla divergen'),

 ('M13 el panel deja de ofrecer ASIGNAR lo elegido',
  "    const _sinPac = c.total > 0 && c.sinEst === c.total;",
  "    const _sinPac = false;",
  'TC-1243', '(B7): el boton que bajo de cada fila al panel desaparece'),

 ('M14 REVIERTE EL PUNTO 1: el pintor de la pantalla Imagenes vuelve a tener cuerpo',
  "async function clnkbRender() { return 0; }",
  "async function clnkbRender() { const s = document.getElementById('clnkb-sec'); if (s) s.style.display = ''; return 1; }",
  'TC-1242', '(D2): el bloque de imagenes sin paciente vuelve a la pantalla del estudio'),

 ('M15 REVIERTE EL PUNTO 2: el bloque de ancho completo de Guardados vuelve',
  "async function igBandejaRender() { return 0; }",
  "async function igBandejaRender() { const s = document.getElementById('ig-bandeja'); if (s) s.style.display = ''; return 1; }",
  'TC-1242', '(D2): el bloque que el punto 2 reemplaza vuelve a pintarse'),

 ('M17 AGREGADO: las teclas ← y → vuelven a no hacer nada',
  "    if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') return;",
  "    if (true) return;",
  'TC-1245', '(B2/B3/C1): el medico vuelve a no poder pasar de imagen con la flecha'),

 ('M18 DE MAS: la flecha se la roba al campo de texto de la nota',
  "    const a = document.activeElement;\n    if (a && (a.tagName === 'TEXTAREA' || a.tagName === 'INPUT' || a.tagName === 'SELECT' ||\n              a.isContentEditable)) return;",
  "    const a = document.activeElement;",
  'TC-1245', '(C2): escribir una nota saltaria de imagen'),

 ('M19 las dos teclas quedan invertidas',
  "    try { igVisorIr(ev.key === 'ArrowLeft' ? -1 : 1); } catch (e) {}",
  "    try { igVisorIr(ev.key === 'ArrowLeft' ? 1 : -1); } catch (e) {}",
  'TC-1245', '(B2/B3): → va para atras y ← para adelante'),

 ('M20 la tecla DA LA VUELTA en los extremos en vez de no hacer nada',
  "    try { igVisorIr(ev.key === 'ArrowLeft' ? -1 : 1); } catch (e) {}",
  "    try { if (!igVisorIr(ev.key === 'ArrowLeft' ? -1 : 1)) { const _L = (typeof _igGalLargo === 'function') ? _igGalLargo() : 0; if (_L > 1 && typeof _igGalIr === 'function') _igGalIr(ev.key === 'ArrowLeft' ? _L - 1 : 0); } } catch (e) {}",
  'TC-1245', '(B1): en el final del grupo salta a la primera sin decirlo'),

 ('M16 el visor de la galeria deja de abrirse para una fija sin paciente',
  "  if (typeof igImgVisorAbrirBandeja === 'function') return !!igImgVisorAbrirBandeja(idEnvio, k);",
  "  if (false) return !!igImgVisorAbrirBandeja(idEnvio, k);",
  'TC-1244', '(A1): vuelve el lightbox viejo, con «Medir» apagado'),
]


def main():
    vivo = os.path.join(RAIZ, 'index.html')
    antes = md5(vivo)
    wt = tempfile.mkdtemp(prefix='l49bmut-')
    shutil.rmtree(wt, ignore_errors=True)
    subprocess.run(['git', '-C', RAIZ, 'worktree', 'add', '-f', '--detach', wt],
                   check=True, capture_output=True)
    try:
        shutil.copy(vivo, os.path.join(wt, 'index.html'))
        shutil.copy(os.path.join(RAIZ, 'scripts', 'test_clinico.mjs'),
                    os.path.join(wt, 'scripts', 'test_clinico.mjs'))
        orig = open(os.path.join(wt, 'index.html'), encoding='utf-8').read()
        muertas = sobrevivio = 0
        solo = sys.argv[1] if len(sys.argv) > 1 else None
        for nom, anc, rep, caso, por in MUT:
            if solo and not nom.startswith(solo):
                continue
            n = orig.count(anc)
            if n != 1:
                print('  %-72s ANCLA %s (%d)' % (nom, 'AUSENTE' if n == 0 else 'AMBIGUA', n))
                sobrevivio += 1
                continue
            open(os.path.join(wt, 'index.html'), 'w', encoding='utf-8').write(orig.replace(anc, rep, 1))
            r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                               cwd=wt, capture_output=True, text=True)
            sal = r.stdout + r.stderr
            if 'RESULTADO' not in sal:
                print('  %-72s NO CORRIO' % nom)
                sobrevivio += 1
            elif '\u2717' in sal or 'CON FALLAS' in sal:
                print('  %-72s MUERTA   (%s %s)' % (nom, caso, por))
                muertas += 1
            else:
                print('  %-72s SOBREVIVIO (%s quedo verde)' % (nom, caso))
                sobrevivio += 1
        open(os.path.join(wt, 'index.html'), 'w', encoding='utf-8').write(orig)
        print('')
        print('  %d muertas / %d sobrevivieron' % (muertas, sobrevivio))
    finally:
        subprocess.run(['git', '-C', RAIZ, 'worktree', 'remove', '--force', wt],
                       capture_output=True)
        shutil.rmtree(wt, ignore_errors=True)
    despues = md5(vivo)
    print('  md5 del arbol vivo: %s -> %s  %s' % (antes, despues,
          'intacto' if antes == despues else '*** CAMBIO: ABORTAR ***'))
    return 0 if antes == despues else 2

sys.exit(main())
