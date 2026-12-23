#!/usr/bin/env python3
"""Barrido de mutaciones del lote 49, PARTE A -- «Imprimir» abre el dialogo de impresion.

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
 ('M01 REVIERTE EL LOTE: «Imprimir» vuelve a bajar el PDF',
  "function docImprimir() {\n  if (!_docAbierto) return;",
  "function docImprimir() {\n  if (!_docAbierto) return;\n  if (1) { docPdfBajar(function (d) { return 'documento_' + d.clave + '.pdf'; }, 'Documento generado'); return; }",
  'TC-1240', '(A4/A5): vuelve a bajar un archivo en vez de imprimir'),

 ('M02 saca la llamada a la impresion del iframe',
  "      w.focus();\n      w.print();",
  "      w.focus();",
  'TC-1240', '(A4b): el estado dice «Se abrio» y no se imprimio nada'),

 ('M03 una impresion que NO salio cuenta como entregada',
  "  if (!url) { docEstado(''); docImpCartel(false); return; }",
  "  if (!url) { docEstado(''); docImpCartel(false); st.entregado = true; return; }",
  'TC-1241', '(B5): la hoja se da por entregada sin haber salido'),

 ('M04 la falla de armado se queda MUDA: sin cartel de salida',
  "  if (!url) { docEstado(''); docImpCartel(false); return; }",
  "  if (!url) { docEstado(''); return; }",
  'TC-1241', '(B2/B3): el boton no hace nada y no lo dice'),

 ('M05 el cartel lo dice pero NO ofrece bajar el PDF',
  "  n.appendChild(t); n.appendChild(b);",
  "  n.appendChild(t);",
  'TC-1241', '(B3): queda sin forma de obtener el documento'),

 ('M06 el boton del cartel no baja nada',
  "  b.onclick = function () { docDescargar(); };",
  "  b.onclick = function () {};",
  'TC-1241', '(B6): el boton de la salida no hace nada'),

 ('M07 el confirmador deja de preguntar por el motor y afirma siempre',
  "function docImprimirConfirma() {\n  return !/^Apple/.test(String((navigator && navigator.vendor) || ''));\n}",
  "function docImprimirConfirma() {\n  return true;\n}",
  'TC-1241', '(C3): en Safari la app afirmaria que imprimio sin poder saberlo'),

 ('M08 DE MAS: agrega la accion de apertura del PDF -- dos dialogos para un documento',
  "  const doc = docOpsAPdf(def, maq);\n  try { doc.setProperties(",
  "  const doc = docOpsAPdf(def, maq);\n  try { doc.autoPrint(); } catch (e) {}\n  try { doc.setProperties(",
  'TC-1240', '(C2): la segunda via abriria un dialogo de mas'),

 ('M09 FUGA: el titulo del PDF se lleva el nombre del paciente',
  "  try { doc.setProperties({ title: docNombreArchivo(def).replace(/\\.pdf$/, '') }); } catch (e) {}",
  "  try { doc.setProperties({ title: String((D && D.pac) || '') + ' ' + def.tit }); } catch (e) {}",
  'TC-1240', '(A7): el dialogo sugeriria guardar con el nombre del paciente'),

 ('M10 saca el reloj: un iframe que no carga deja el boton en «Abriendo...» para siempre',
  "  const reloj = setTimeout(function () {\n    if (resuelto) return;\n    resuelto = true; docEstado(''); docImpCartel(false);\n  }, 8000);",
  "  const reloj = 0;",
  'TC-1240', '(C3): sin red de contencion'),

 ('M11 cerrar la hoja deja el PDF cargado colgado',
  "function docCerrar() {\n  /* Cerrar la hoja suelta el PDF que quedo cargado para imprimir (lote 49). */\n  try { docImprimirLimpiar(); } catch (e) {}",
  "function docCerrar() {",
  'TC-1240', '(A10): el iframe y su blob quedan vivos despues de cerrar'),

 ('M12 el cartel de la salida no se va con el estado nuevo',
  "  try { docImpCartelCerrar(); } catch (e) {}\n  const e = document.getElementById('doc-estado');",
  "  const e = document.getElementById('doc-estado');",
  'TC-1241', '(B7): quedan dos renglones hablando del mismo gesto'),

 ('M13 el iframe del PDF queda VISIBLE en la pantalla',
  "  ifr.style.cssText = 'position:fixed;left:-10000px;top:0;width:1px;height:1px;border:0;visibility:hidden;';",
  "  ifr.style.cssText = 'position:fixed;left:0;top:0;width:600px;height:600px;border:0;';",
  'TC-1240', '(A3): el visor de PDF se dibujaria encima de la hoja'),

 ('M14 DE MAS: «Descargar» tambien pasa por el dialogo y deja de bajar',
  "function docDescargar() { docPdfBajar(docNombreArchivo, 'Documento descargado'); }",
  "function docDescargar() { docImprimir(); }",
  'TC-1240', '(A9): se pierde la unica via que baja el archivo'),

 ('M15 el confirmador se invierte: en Chrome la app ya no afirma que abrio el dialogo',
  "  return !/^Apple/.test(String((navigator && navigator.vendor) || ''));",
  "  return /^Apple/.test(String((navigator && navigator.vendor) || ''));",
  'TC-1240', '(A4): el estado deja de decir que el dialogo se abrio'),
]


def main():
    vivo = os.path.join(RAIZ, 'index.html')
    antes = md5(vivo)
    wt = tempfile.mkdtemp(prefix='l49amut-')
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
