#!/usr/bin/env python3
"""Barrido de mutaciones del lote 47 -- los documentos del Informe.

Corre SIEMPRE en un worktree aparte y NUNCA sobre el arbol vivo: el md5 del vivo se mide
antes y despues y el barrido aborta si cambio. Cada mutacion revierte una pieza del lote
-- o aplica el arreglo DE MAS-- y tiene que poner en rojo el caso que le toca.
"""
import hashlib, os, re, shutil, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CASOS = ['TC-1232', 'TC-1233', 'TC-1234']

def md5(p):
    return hashlib.md5(open(p, 'rb').read()).hexdigest()

# (nombre, ancla, reemplazo, caso que tiene que caer, por que)
MUT = [
 ('M01 revierte las rayas del dia/mes/anio de la frase de firma',
  "    if (sinPac && Object.prototype.hasOwnProperty.call(DOC_RAYA_DMA, k)) return DOC_RAYA_DMA[k];\n",
  "", 'TC-1232', '(A3): la frase vuelve a decir el dia de hoy'),

 ('M02 revierte la fecha del pacid en el PAPEL',
  "                   s: docSan((D.ciudad || '____') + ', ' + docFechaTxt(D)) });",
  "                   s: docSan((D.ciudad || '____') + ', ' + D.fecha) });",
  'TC-1232', '(A1): vuelve la fecha de hoy al papel'),

 ('M03 revierte las dos fechas de la tabla de firmas en el PAPEL',
  "      ['Fecha', docSan(docFechaTxt(D)), '', 7.6]",
  "      ['Fecha', docSan(D.fecha), '', 7.6]",
  'TC-1232', '(A1): vuelven dos fechas de hoy al papel'),

 ('M04 revierte la fecha del pacid en la PANTALLA',
  "'</span></span><span class=\"doc-dato\">' + escHtml((D.ciudad || '____') + ', ' + docFechaTxt(D)) + '</span></div>';",
  "'</span></span><span class=\"doc-dato\">' + escHtml((D.ciudad || '____') + ', ' + D.fecha) + '</span></div>';",
  'TC-1232', '(A2): la hoja de pantalla vuelve a mostrar hoy'),

 ('M05 revierte las dos fechas de la tabla de firmas en la PANTALLA',
  "'<tr><th class=\"doc-tf-r\">Fecha</th><td class=\"doc-dato\">' + escHtml(docFechaTxt(D)) + '</td><td class=\"doc-dato\">' + escHtml(docFechaTxt(D)) + '</td></tr>' +",
  "'<tr><th class=\"doc-tf-r\">Fecha</th><td class=\"doc-dato\">' + escHtml(D.fecha) + '</td><td class=\"doc-dato\">' + escHtml(D.fecha) + '</td></tr>' +",
  'TC-1232', '(A2): la pantalla vuelve a mostrar hoy'),

 ('M06 revierte las rayas LARGAS del nombre y del documento',
  "  return v || (docSinPaciente(D) ? DOC_RAYA_PAC : '____');",
  "  return v || '____';",
  'TC-1232', '(A4): la linea del paciente vuelve a las cuatro rayitas'),

 ('M07 SEGUNDA REGLA: «sin paciente» pasa a pedir nombre Y documento',
  "  return !(String(d.pac == null ? '' : d.pac).trim() ||\n           String(d.docn == null ? '' : d.docn).trim());",
  "  return !(String(d.pac == null ? '' : d.pac).trim() &&\n           String(d.docn == null ? '' : d.docn).trim());",
  'TC-1232', '(A6): deja de ser la regla del guardado'),

 ('M08 DE MAS: la regla se aplica tambien CON paciente',
  "function docSinPaciente(D) {\n  const d = D || {};",
  "function docSinPaciente(D) {\n  const d = D || {}; if (d) return true;",
  'TC-1232', '(B1/B2): con paciente saldrian rayas'),

 ('M09 DE MAS: la constancia tambien pierde su fecha',
  "                   s: docSan(((D.ciudad || '____') + ', ' + D.fecha)) });",
  "                   s: docSan(((D.ciudad || '____') + ', ' + docFechaTxt(D))) });",
  'TC-1232', '(A5): la constancia dejaria de fechar'),

 ('M10 revierte el clic en la zona oscura de al lado',
  'onclick="if(event.target===this||docFondoHoja(event.target))docCerrarPreguntando();"',
  'onclick="if(event.target===this)docCerrarPreguntando();"',
  'TC-1233', '(A2): la hoja vuelve a no cerrar'),

 ('M11 DE MAS: cualquier clic cuenta como fondo',
  "  return !!(t && t.classList && t.classList.contains('doc-hoja-wrap'));",
  "  return !!t;",
  'TC-1233', '(C1): el clic SOBRE la hoja cerraria'),

 ('M12 el fondo cierra sin preguntar',
  'onclick="if(event.target===this||docFondoHoja(event.target))docCerrarPreguntando();"',
  'onclick="if(event.target===this||docFondoHoja(event.target))docCerrar();"',
  'TC-1233', '(B1): perderia las correcciones a mano'),

 ('M13 saca el boton «Descargar»',
  '      <button type="button" class="btn btn-primary" id="doc-descargar" onclick="docDescargar()">\u2b07\ufe0f Descargar</button>\n',
  "", 'TC-1234', '(A1): no hay boton'),

 ('M14 el nombre del archivo deja de salir del titulo',
  "  if (!t) t = 'Documento';\n  return t + '.pdf';",
  "  return 'documento.pdf';",
  'TC-1234', '(B1): un solo nombre para los cuatro'),

 ('M15 FUGA: el nombre del archivo se lleva el nombre del paciente',
  "  if (!t) t = 'Documento';\n  return t + '.pdf';",
  "  if (!t) t = 'Documento';\n  return t + ' ' + String((docDatos() || {}).pac || '') + '.pdf';",
  'TC-1234', '(B2): el paciente viajaria en el nombre del archivo'),

 ('M16 DE MAS: tambien abre la ventana de impresion',
  "  doc.save(nombrar(def));",
  "  doc.save(nombrar(def)); try { window.print(); } catch (e) {}",
  'TC-1234', '(B4): abriria la ventana que la orden descarta'),

 ('M17 «Descargar» no marca la hoja como entregada',
  "function docDescargar() { docPdfBajar(docNombreArchivo, 'Documento descargado'); }",
  "function docDescargar() {\n  const def = docDefActual(), D = docDatosHoja();\n  const maq = docMaquetar(def, D, docBloquesHoja(_docAbierto, D));\n  if (maq) docOpsAPdf(def, maq).save(docNombreArchivo(def));\n}",
  'TC-1234', '(B5/C2): segundo emisor y la hoja preguntaria por un trabajo entregado'),
]

def main():
    vivo = os.path.join(RAIZ, 'index.html')
    antes = md5(vivo)
    wt = tempfile.mkdtemp(prefix='l47mut-')
    shutil.rmtree(wt, ignore_errors=True)
    subprocess.run(['git', '-C', RAIZ, 'worktree', 'add', '-f', '--detach', wt],
                   check=True, capture_output=True)
    try:
        # el arbol vivo (con el lote puesto) entra al worktree
        shutil.copy(vivo, os.path.join(wt, 'index.html'))
        shutil.copy(os.path.join(RAIZ, 'scripts', 'test_clinico.mjs'),
                    os.path.join(wt, 'scripts', 'test_clinico.mjs'))
        orig = open(os.path.join(wt, 'index.html'), encoding='utf-8').read()
        muertas = sobrevivio = 0
        for nom, anc, rep, caso, por in MUT:
            n = orig.count(anc)
            if n != 1:
                print('  %-62s ANCLA %s (%d)' % (nom, 'AUSENTE' if n == 0 else 'AMBIGUA', n))
                sobrevivio += 1
                continue
            open(os.path.join(wt, 'index.html'), 'w', encoding='utf-8').write(orig.replace(anc, rep, 1))
            r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                               cwd=wt, capture_output=True, text=True)
            sal = r.stdout + r.stderr
            if 'RESULTADO' not in sal:
                print('  %-62s NO CORRIO' % nom)
                sobrevivio += 1
            elif '\u2717' in sal or 'CON FALLAS' in sal:
                print('  %-62s MUERTA   (%s %s)' % (nom, caso, por))
                muertas += 1
            else:
                print('  %-62s SOBREVIVIO (%s quedo verde)' % (nom, caso))
                sobrevivio += 1
        open(os.path.join(wt, 'index.html'), 'w', encoding='utf-8').write(orig)
        print('')
        print('  %d muertas / %d sobrevivieron, de %d' % (muertas, sobrevivio, len(MUT)))
    finally:
        subprocess.run(['git', '-C', RAIZ, 'worktree', 'remove', '--force', wt],
                       capture_output=True)
        shutil.rmtree(wt, ignore_errors=True)
    despues = md5(vivo)
    print('  md5 del arbol vivo: %s -> %s  %s' % (antes, despues,
          'intacto' if antes == despues else '*** CAMBIO: ABORTAR ***'))
    return 0 if antes == despues else 2

sys.exit(main())
