#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l19.py - barrido de MUTACIONES DIRIGIDAS del LOTE 19 (2026-11-30).

Cuatro grupos de cambio con codigo, y las mutaciones atacan los cuatro:
  TAREA 1 - el resultado compartido se espeja en el panel de CADA vista visible.
  TAREA 2 - las rayas de los discos se recortan al interior del contorno.
  TAREA 3 - el color del circulo se refresca, y tocar un rojo nunca borra.
  TAREA 4 - la regla del eje de la AURICULA queda declarada como criterio de la aplicacion.
  TAREA 5 - un valor de TEXTO toma las dos celdas de la derecha y no se corta.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l19.py              # todas
  python3 scripts/_mut_l19.py --solo 1,2   # algunas
  python3 scripts/_mut_l19.py --anclas     # SOLO verifica que las anclas emparejen

SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. EXIGE LA LINEA RESULTADO EN LA SALIDA.
LAS ANCLAS SE VERIFICAN ANTES DE CORRER. MATA EL CHROME HUERFANO DESPUES DE CADA CORRIDA
-- la trampa que esta casa documenta y que esta tanda volvio a pagar: una corrida con Chrome
huerfanos tarda minutos y se lee igual que un cuelgue.
"""
import hashlib, os, re, shutil, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

# == LA GUARDA QUE IMPIDE CORRERLO SOBRE EL ARBOL VIVO ========================================
# El encabezado DECIA «se corre en un worktree, nunca sobre el arbol vivo» y nada lo IMPEDIA:
# muta el arbol desde el que se lo invoca, porque RAIZ sale de la ruta del propio script. Esta
# tanda lo pago -- se corrio desde el vivo, se lo interrumpio a mitad y el vivo quedo con una
# mutacion aplicada; lo delato un `git status` que mostraba index.html modificado y un
# `.mut_l19_orig.html` suelto, no la lectura. Un comentario no es una guarda.
# La distincion es exacta y no necesita git: en el arbol PRINCIPAL `.git` es un DIRECTORIO y en
# un worktree es un ARCHIVO con una linea `gitdir:`. Falla CERRADO: ante cualquier duda, aborta.
def _es_worktree(raiz):
    g = os.path.join(raiz, '.git')
    return os.path.isfile(g)

if not _es_worktree(RAIZ) and '--anclas' not in sys.argv:
    sys.stderr.write(
        '\n  ABORTA: esto muta index.html y RAIZ es el ARBOL PRINCIPAL, no un worktree.\n'
        '  ' + RAIZ + '\n\n'
        '  Correlo asi:\n'
        '    git worktree add --detach /ruta/al/worktree <commit>\n'
        '    cd /ruta/al/worktree && python3 scripts/_mut_l19.py\n\n'
        '  (`--anclas` si esta permitido aca: solo LEE, no escribe nada.)\n')
    sys.exit(2)

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

MUT = [
 # ══ TAREA 1 — el resultado se espeja en el panel de cada vista visible ══════════════════════
 ('01 el espejo no se dibuja: el resultado vuelve a existir SOLO en una columna', 'TC-1102',
  "      if (!vivo || !slot || !rinde || slot === host) { quitar(eid); return; }\n      _medResEspejoPoner(n, id, slot, eid, null, true);",
  "      if (!vivo || !slot || !rinde || slot === host) { quitar(eid); return; }\n      quitar(eid);"),
 ('02 el espejo se dibuja SOLO en la vista A, que es el reparto de antes de esta tanda', 'TC-1102',
  "      const rinde = colRinde(pfx);\n      if (rinde) nCol++;",
  "      const rinde = colRinde(pfx) && pfx === '';\n      if (rinde) nCol++;"),
 ('03 el espejo conserva los ids del canonico: los duplica en el documento', 'TC-1102',
  "    Array.prototype.forEach.call(cl.querySelectorAll('[id]'), x => x.removeAttribute('id'));",
  "    void cl.querySelectorAll('[id]').length;"),
 ('04 los botones pierden su marca delegada: en el espejo quedan mudos', 'TC-1102',
  "    '\" data-simpu=\"' + escHtml(id) + '\"' +\n    ' style=\"padding:3px 10px;font-size:11px;\"'",
  "    '\"' +\n    ' style=\"padding:3px 10px;font-size:11px;\"'"),
 ('05 sin ninguna columna a la vista el resultado vuelve a quedar invisible', 'TC-1102',
  "    if (vivo && nCol === 0 && hostEnCol && modal && pie && pie.parentElement === modal) {\n      _medResEspejoPoner(n, id, modal, eidM, pie, false);\n    } else quitar(eidM);",
  "    quitar(eidM);"),
 ('06 el texto del panel de la AI vuelve a mandar a «la columna»', 'TC-1102',
  "    ? 'La ' + W.rot + ' ya está medida. El resultado está más abajo, en este mismo panel; ' +\n      'para cambiarla, tocá «Rehacer».'",
  "    ? 'La ' + W.rot + ' ya está medida. El resultado está en la columna; para cambiarla, tocá «Rehacer».'"),
 ('07 y el del Simpson vuelve a mandar al «panel de medidas» de la otra columna', 'TC-1102',
  "    ? 'Par completo en esta vista. El resultado está más abajo, en este mismo panel, junto a la tabla.'",
  "    ? 'Par completo en esta vista. El resultado está junto a la tabla, en el panel de medidas.'"),
 # ══ TAREA 2 — las rayas, recortadas al contorno ═════════════════════════════════════════════
 ('08 el recorte se va: la raya vuelve a dibujarse CENTRADA en el eje', 'TC-1103',
  "      cx.moveTo(bx + px * t.lo, by + py * t.lo);\n      cx.lineTo(bx + px * t.hi, by + py * t.hi);",
  "      cx.moveTo(bx - px * t.d / 2, by - py * t.d / 2);\n      cx.lineTo(bx + px * t.d / 2, by + py * t.d / 2);"),
 ('09 la raya se dibuja de -lo a +hi: simetrica pero con el largo mal', 'TC-1103',
  "      const bx = tr.eje.M.x + tr.eje.ux * t.u, by = tr.eje.M.y + tr.eje.uy * t.u;\n      cx.beginPath();",
  "      const bx = tr.eje.M.x + tr.eje.ux * t.u, by = tr.eje.M.y + tr.eje.uy * t.u;\n      t = { u:t.u, lo:-Math.abs(t.hi), hi:Math.abs(t.hi), d:t.d };\n      cx.beginPath();"),
 ('10 `_simpDiametros` deja de delegar: la cuenta de cruces queda escrita dos veces', 'TC-1103',
  "function _simpDiametros(pts, eje, n) {\n  return _simpDiamTramos(pts, eje, n).map(t => t.d);\n}",
  "function _simpDiametros(pts, eje, n) {\n  const P = pts.map(p => { const dx = p.x - eje.M.x, dy = p.y - eje.M.y;\n    return { u: dx*eje.ux + dy*eje.uy, v: -dx*eje.uy + dy*eje.ux }; });\n  const cerr = P.concat([P[0]]);\n  const out = [];\n  for (let i = 0; i < n; i++) {\n    const u = eje.L * (i + 0.5) / n;\n    let lo = Infinity, hi = -Infinity;\n    for (let k = 0; k + 1 < cerr.length; k++) {\n      const p1 = cerr[k], p2 = cerr[k + 1];\n      if (p1.u === p2.u) continue;\n      if ((p1.u - u) * (p2.u - u) > 0) continue;\n      const v = p1.v + (u - p1.u) / (p2.u - p1.u) * (p2.v - p1.v);\n      if (v < lo) lo = v;\n      if (v > hi) hi = v;\n    }\n    out.push(hi > lo ? (hi - lo) : 0);\n  }\n  return out;\n}"),
 ('11 el volumen de la AI vuelve a su propio bucle de rayas: dos dibujantes otra vez', 'TC-1103',
  "      /* LOTE 19 - TAREA 2: mismo dueño que el Simpson, por lo mismo. */\n      cx.globalAlpha = 0.5; cx.lineWidth = 1 * esc;\n      _simpRayas(cx, ta, esc);",
  "      cx.globalAlpha = 0.5; cx.lineWidth = 1 * esc;\n      for (let i = 0; i < SIMP_N; i++) {\n        const d = ta.diam[i]; if (!d) continue;\n        const uu = ta.eje.L * (i + 0.5) / SIMP_N;\n        const cxp = ta.eje.M.x + ta.eje.ux * uu, cyp = ta.eje.M.y + ta.eje.uy * uu;\n        const px = -ta.eje.uy, py = ta.eje.ux;\n        cx.beginPath();\n        cx.moveTo(cxp - px * d / 2, cyp - py * d / 2);\n        cx.lineTo(cxp + px * d / 2, cyp + py * d / 2);\n        cx.stroke();\n      }"),
 # ══ TAREA 3 — el color se refresca y tocar un rojo nunca borra ══════════════════════════════
 ('12 el refrescador deja de repintar la tabla del volumen de la AI: el defecto exacto', 'TC-1104',
  "  try { if (typeof _aivUniPintar === 'function') _aivUniPintar(); } catch (e) {}\n}\nwindow._medCircRefrescar = _medCircRefrescar;",
  "}\nwindow._medCircRefrescar = _medCircRefrescar;"),
 ('13 tocar un circulo PINTADO en rojo vuelve a leerse como borrar', 'TC-1104',
  "  if (e.ok && pintado === false) {\n    _medCircRefrescar();",
  "  if (false && pintado === false) {\n    _medCircRefrescar();"),
 ('14 el oyente deja de pasar el estado pintado: la guarda no se puede disparar', 'TC-1104',
  "    const ap = b.getAttribute('aria-pressed');\n    medCircTocar(b.getAttribute('data-med-circ'), ap === 'true' ? true : (ap === 'false' ? false : null));",
  "    medCircTocar(b.getAttribute('data-med-circ'));"),
 ('15 editar el campo en la app deja de refrescar el color', 'TC-1104',
  "      if (!t || !t.id || !_medCircCampoApp(t.id)) return;",
  "      if (!t || !t.id || !_medCircCampoApp(t.id)) return;\n      if (1) return;"),
 ('16 el visor deja de repintar los circulos al abrir (control NEGATIVO, aplicada DE MAS)', 'TC-1104',
  "  try { if (typeof _medCircRefrescar === 'function') _medCircRefrescar(); } catch (e) {}",
  "  try { void 0; } catch (e) {}"),
 # ══ TAREA 4 — la regla del eje de la AURICULA, declarada como criterio propio ════════════════
 ('17 la regla del eje de la AI vuelve a quedar atribuida a la guia', 'TC-1105',
  "  'Criterio de la aplicación: con las dos ventanas, el eje largo que se usa es el más largo de ' +\n  'los dos.'",
  "  'Con las dos ventanas, el eje largo que se usa es el más largo de los dos.'"),
 ('18 el globo nombra la otra regla, que la casa prohibe (control NEGATIVO, aplicada DE MAS)', 'TC-1105',
  "  'Criterio de la aplicación: con las dos ventanas, el eje largo que se usa es el más largo de ' +\n  'los dos.',",
  "  'Criterio de la aplicación: con las dos ventanas, el eje largo que se usa es el más largo de ' +\n  'los dos. La guía usa la más corta y esta aplicación no coincide.',",),
 ('19 el calculo del VENTRICULO pasa al eje mas corto (control NEGATIVO, aplicada DE MAS)', 'TC-1105',
  "    const Lcm = bi ? Math.max(c1.Lcm, c2.Lcm) : c1.Lcm;",
  "    const Lcm = bi ? Math.min(c1.Lcm, c2.Lcm) : c1.Lcm;"),
 # ══ TAREA 5 — un valor de TEXTO entra completo ══════════════════════════════════════════════
 ('20 el valor de texto vuelve a su celda angosta con nowrap: se corta otra vez', 'TC-1106',
  "        if (!_esNum) {\n          return '<td colspan=\"2\"",
  "        if (false) {\n          return '<td colspan=\"2\""),
 ('21 el detector de numero da SIEMPRE verdadero: ningun texto se trata como texto', 'TC-1106',
  "      const t = (f[1] == null) ? '' : String(f[1]).trim();\n      if (!t) return true;",
  "      const t = (f[1] == null) ? '' : String(f[1]).trim();\n      if (t) return true;"),
 ('22 la etiqueta de la celda de acciones se pierde en la celda unida', 'TC-1106',
  "              (acc ? '<span class=\"med-fbots\" style=\"display:inline-flex;flex-wrap:wrap;' +\n                'column-gap:3px;align-items:center;\">' + acc + '</span>' : '') +",
  "              '' +"),
]

def aplicar(viejo, nuevo):
    with open(IDX, encoding='utf-8') as f:
        s = f.read()
    n = s.count(viejo)
    if n != 1:
        return None, n
    return s.replace(viejo, nuevo, 1), 1

def main():
    args = sys.argv[1:]
    solo = None
    if '--solo' in args:
        solo = set(int(x) for x in args[args.index('--solo') + 1].split(','))
    base = md5(IDX)
    if '--anclas' in args:
        malas = 0
        for i, (nombre, caso, viejo, nuevo) in enumerate(MUT, 1):
            with open(IDX, encoding='utf-8') as f:
                s = f.read()
            n = s.count(viejo)
            if n != 1:
                malas += 1
                print('  x%d  %02d %s' % (n, i, nombre))
            else:
                print('  ok  %02d %s  [%s]' % (i, nombre, caso))
        print('\n  anclas que NO emparejan exactamente una vez: %d de %d' % (malas, len(MUT)))
        sys.exit(1 if malas else 0)

    orig = os.path.join(RAIZ, '.mut_l19_orig.html')
    shutil.copy2(IDX, orig)
    muertas, vivas, nocorrio = [], [], []
    try:
        for i, (nombre, caso, viejo, nuevo) in enumerate(MUT, 1):
            if solo and i not in solo:
                continue
            s2, n = aplicar(viejo, nuevo)
            if s2 is None:
                nocorrio.append((i, nombre, 'el ancla aparece %d veces' % n))
                print('  %02d  NO CORRIO (ancla x%d)  %s' % (i, n, nombre))
                continue
            with open(IDX, 'w', encoding='utf-8') as f:
                f.write(s2)
            r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                               cwd=RAIZ, capture_output=True, text=True)
            sal = (r.stdout or '') + (r.stderr or '')
            shutil.copy2(orig, IDX)
            subprocess.run(['pkill', '-f', 'remote-debugging-port'], capture_output=True)
            if 'RESULTADO' not in sal:
                nocorrio.append((i, nombre, 'sin linea RESULTADO'))
                print('  %02d  NO CORRIO  %s' % (i, nombre))
                continue
            m = re.search(r'RESULTADO: (\d+)/(\d+)', sal)
            ok, tot = (int(m.group(1)), int(m.group(2))) if m else (1, 1)
            if ok < tot:
                muertas.append((i, nombre, caso))
                print('  %02d  MUERTA     %s  [%s]' % (i, nombre, caso))
            else:
                vivas.append((i, nombre, caso))
                print('  %02d  SOBREVIVIO %s  [%s]' % (i, nombre, caso))
    finally:
        shutil.copy2(orig, IDX)
        os.remove(orig)
        subprocess.run(['pkill', '-f', 'remote-debugging-port'], capture_output=True)

    fin = md5(IDX)
    print('\n  md5 antes %s / despues %s  ->  %s'
          % (base[:8], fin[:8], 'IGUAL' if base == fin else 'DISTINTO (!!)'))
    print('  muertas %d  ·  sobrevivieron %d  ·  no corrieron %d'
          % (len(muertas), len(vivas), len(nocorrio)))
    for i, nombre, caso in vivas:
        print('    SOBREVIVIO  %02d %s  [%s]' % (i, nombre, caso))
    for i, nombre, motivo in nocorrio:
        print('    NO CORRIO   %02d %s  (%s)' % (i, nombre, motivo))
    sys.exit(1 if (vivas or nocorrio or base != fin) else 0)

main()
