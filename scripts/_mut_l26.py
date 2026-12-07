#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
_mut_l26.py - barrido de MUTACIONES DIRIGIDAS del LOTE 26 (2026-12-07).

Seis tareas con codigo, y las mutaciones atacan las seis:
  TAREA 1 - el circulo del area de la AI carga al informe: UN dueno del valor.
  TAREA 2 - una tabla a la vez por grupo.
  TAREA 3 - el area de la AI en la columna de SU vista.
  TAREA 4 - el colapso de la VCI del visor escribe en el informe.
  TAREA 5 - «en la app: X» en la fila del Simpson, con el dueno del formato.
  TAREA 8 - en modo M la distancia mide SOLO la separacion vertical.

Cada mutacion revierte una pieza -o la aplica DE MAS- y exige que SU caso se ponga ROJO.
Una mutacion que sobrevive es cobertura que no existe.

  python3 scripts/_mut_l26.py              # todas
  python3 scripts/_mut_l26.py --solo 1,2   # algunas
  python3 scripts/_mut_l26.py --anclas     # SOLO verifica que las anclas emparejen

SE CORRE EN UN WORKTREE, NUNCA SOBRE EL ARBOL VIVO. EXIGE LA LINEA RESULTADO EN LA SALIDA.
LAS ANCLAS SE VERIFICAN ANTES DE CORRER. MATA EL CHROME HUERFANO DESPUES DE CADA CORRIDA.
"""
import hashlib, os, re, shutil, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(RAIZ, 'index.html')

# La distincion no necesita git: en el arbol PRINCIPAL `.git` es un DIRECTORIO y en un worktree
# es un ARCHIVO con una linea `gitdir:`. Falla CERRADO.
def _es_worktree(raiz):
    return os.path.isfile(os.path.join(raiz, '.git'))

if not _es_worktree(RAIZ) and '--anclas' not in sys.argv:
    sys.stderr.write(
        '\n  ABORTA: esto muta index.html y RAIZ es el ARBOL PRINCIPAL, no un worktree.\n'
        '  ' + RAIZ + '\n\n'
        '  Correlo asi:\n'
        '    git worktree add --detach /ruta/al/worktree <commit>\n'
        '    cd /ruta/al/worktree && python3 scripts/_mut_l26.py\n\n')
    sys.exit(2)

TOPE = int(os.environ.get('TOPE', '420'))

def md5(p):
    with open(p, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()

def aplicar(viejo, nuevo):
    with open(IDX, encoding='utf-8') as f:
        s = f.read()
    n = s.count(viejo)
    if n != 1:
        return None, n
    return s.replace(viejo, nuevo), 1

MUT = [
 # == TAREA 1 - UN solo dueno del valor del area por estructura ===============================
 ('01 el circulo vuelve a buscar el area solo en _medAreas: el aporte queda fuera de su alcance', 'TC-1142',
  """    try { return (typeof _medAreaDeEst === 'function') ? _medAreaDeEst(String(campo).slice(5)) : null; }
    catch (e) { return null; }""",
  """    try { const k = String(campo).slice(5); let v = null;
      (_medAreas || []).forEach(a2 => { if (a2 && a2.est === k && a2.cm2 != null) v = a2.cm2; });
      return v; } catch (e) { return null; }"""),
 ('02 el dueno deja de aportar el area del trazo de la A4C: la fila vuelve a quedar vacia', 'TC-1142',
  """  if (est !== _MED_EST_AI) return null;""",
  """  if (est !== _MED_EST_AI) return null;
  return null;"""),
 ('03 el aporte PISA el area trazada a mano -la aplica DE MAS: el control negativo lo mata', 'TC-1142',
  """  try { (_medAreas || []).forEach(function (a) {
    if (a && a.est === est && a.cm2 != null) v = a.cm2; }); } catch (e) {}
  if (v != null) return v;""",
  """  try { (_medAreas || []).forEach(function (a) {
    if (a && a.est === est && a.cm2 != null) v = a.cm2; }); } catch (e) {}"""),
 ('04 el area se escribe SOLA en el campo del informe -la aplica DE MAS: el voto de la IM lo mata', 'TC-1142',
  """      const q = _medAreaDeEst(S0.m, _pfxV);
      if (q != null) porEst[S0.m] = q;""",
  """      const q = _medAreaDeEst(S0.m, _pfxV);
      if (q != null) { porEst[S0.m] = q;
        if (S0.m === 'ai') { try { const e0 = document.getElementById('ai_area');
          if (e0 && !e0.value) { e0.value = q.toFixed(2);
            e0.dispatchEvent(new Event('input', { bubbles: true })); } } catch (e) {} } }"""),

 # == TAREA 2 - una tabla a la vez por grupo =================================================
 ('05 la compuerta por vista contesta SIEMPRE que si: las filas vuelven a verse con cualquier herramienta', 'TC-1143',
  """function _medResHerrDeVista(suf, V) {
  const h = _MED_RES_HERR[suf];
  if (!h) return true;""",
  """function _medResHerrDeVista(suf, V) {
  const h = _MED_RES_HERR[suf];
  if (h) return true;
  if (!h) return true;"""),
 ('06 la compuerta mira si ALGUNA vista tiene la herramienta, no SU vista', 'TC-1143',
  """    if (!V) return false;
    if (V.medHerr === h) return true;""",
  """    if (!V) return false;
    if (_vTodas().some(function (W) { return W && W.medHerr === h; })) return true;"""),
 ('07 el pendiente deja de contar como Simpson: la tabla se esconde a mitad del gesto', 'TC-1143',
  """    if (h === 'simpson' && V.simp && V.simp.pendiente) return true;
    return false;""",
  """    return false;"""),
 ('08 el registro pierde la fila del volumen de la AI: vuelve a verse con cualquier herramienta', 'TC-1143',
  """const _MED_RES_HERR = Object.assign(Object.create(null), {
  'cine-simp-fila': 'simpson',
  'cine-aiv-fila': 'aivol'
});""",
  """const _MED_RES_HERR = Object.assign(Object.create(null), {
  'cine-simp-fila': 'simpson'
});"""),
 ('09 el biplano pierde su compuerta y vuelve a verse con las cuatro herramientas', 'TC-1143',
  """  if (typeof _simpUniHerrActiva === 'function' && !_simpUniHerrActiva()) {
    c.style.display = 'none'; c.innerHTML = ''; return;
  }""",
  """  if (false) { c.style.display = 'none'; c.innerHTML = ''; return; }"""),
 ('10 esconder pasa a LIMPIAR el estado: los datos no vuelven al reelegir la herramienta', 'TC-1143',
  """    try { if (!unica && hOK) html = _simpTablaHTML(pfx); } catch (e) { html = ''; }""",
  """    try { if (!hOK && _vistaA && _vistaA.simp) { _vistaA.simp.pares = {}; _vistaA.simp.res = null; }
          if (!unica && hOK) html = _simpTablaHTML(pfx); } catch (e) { html = ''; }"""),

 # == TAREA 3 - el area de la AI en la columna de SU vista ===================================
 ('11 el dueno ignora el prefijo: el aporte vuelve a salir en las DOS columnas', 'TC-1144',
  """    if (pfxSoloAporte != null) {
      const p = (u.V && u.V.pfx != null) ? u.V.pfx : '';
      if (p !== pfxSoloAporte) return null;
    }""",
  """    if (false) { return null; }"""),
 ('12 el pintor deja de pasarle su prefijo: vuelve al estado del lote 25', 'TC-1144',
  """      const q = _medAreaDeEst(S0.m, _pfxV);""",
  """      const q = _medAreaDeEst(S0.m);"""),
 ('13 el prefijo se acota DE MAS y tambien al circulo: el circulo no encuentra el valor', 'TC-1144',
  """    try { return (typeof _medAreaDeEst === 'function') ? _medAreaDeEst(String(campo).slice(5)) : null; }""",
  """    try { return (typeof _medAreaDeEst === 'function') ? _medAreaDeEst(String(campo).slice(5), 'z-') : null; }"""),
 ('14 el texto del aporte sale aunque haya un area trazada a mano -la aplica DE MAS', 'TC-1144',
  """      return (aMano != null) ? null : ap;""",
  """      return ap;"""),

 # == TAREA 4 - el colapso de la VCI escribe en el informe ===================================
 ('15 el selector vuelve a escribir una copia propia del visor y no el campo de la app', 'TC-1145',
  """      const r = (typeof _dopVciColPoner === 'function') ? _dopVciColPoner(nuevo) : { ok: false, motivo: 'error' };""",
  """      const r = (function () { try { const E2 = _dopEstado();
        E2.tri.vciCol = nuevo; return { ok: true }; } catch (e) { return { ok: false }; } })();"""),
 ('16 el escritor no dispara el `change`: el campo cambia y nada se recalcula', 'TC-1145',
  """    e.dispatchEvent(new Event('change', { bubbles: true }));
    return { ok: true, val: (val == null) ? null : String(val) };""",
  """    return { ok: true, val: (val == null) ? null : String(val) };"""),
 ('17 el selector se pinta de una copia propia: no muestra lo que tiene el informe', 'TC-1145',
  """        '<button type="button" class="btn ' + (_dopVciCol() === o[0] ? 'btn-primary' : 'btn-ghost') +""",
  """        '<button type="button" class="btn ' + (E.tri.vciCol === o[0] ? 'btn-primary' : 'btn-ghost') +"""),
 ('18 el lector del colapso de los derivados vuelve a la copia del visor: la PSAP se desincroniza', 'TC-1145',
  """      const e = pmadEstimar(T.vciDiam, (typeof _dopVciCol === 'function') ? _dopVciCol() : null);""",
  """      const e = pmadEstimar(T.vciDiam, T.vciCol);"""),
 ('19 tocar el mismo valor otra vez ya NO lo quita: no hay forma de volver a sin dato', 'TC-1145',
  """      const nuevo = (act === vcc) ? null : vcc;""",
  """      const nuevo = vcc;"""),
 ('20 el gesto escribe aunque la casilla -no se visualiza VCI- este marcada -DE MAS', 'TC-1145',
  """    if (e.disabled) return { ok: false, motivo: 'novisualiza' };""",
  """    if (false) return { ok: false, motivo: 'novisualiza' };"""),
 ('21 el gesto ya no avisa: un dato que viaja al informe firmado cambia en silencio', 'TC-1145',
  """        else toast('Colapso de la VCI: ' + (nuevo === '>50' ? '> 50 %' : '< 50 %') + '. También en el informe.');""",
  """        else toast('Colapso de la VCI cambiado.');"""),

 # == TAREA 5 - «en la app: X» con un solo dueno del formato =================================
 ('22 la fila del Simpson deja de decir que hay en la app', 'TC-1146',
  """        (f.guardada ? '' : ((typeof _simpCircNota === 'function') ? _simpCircNota(f.m) : '')) + '</td>' +""",
  """        '' + '</td>' +"""),
 ('23 la nota del Simpson sale aunque los campos coincidan -la aplica DE MAS', 'TC-1146',
  """    if (!e || e.ok || !e.difieren || !e.difieren.length) return '';""",
  """    if (!e) return '';
    if (!e.difieren || !e.difieren.length) return _medCircNotaHTML('sin diferencias');"""),
 ('24 el dueno del formato pierde el rotulo -en la app:-: la linea deja de decir de donde sale', 'TC-1146',
  """  return '<div style="font-size:9px;color:var(--text2);font-weight:400;white-space:nowrap;">' +
    'en la app: ' + escHtml(txt) + '</div>';""",
  """  return '<div style="font-size:9px;color:var(--text2);font-weight:400;white-space:nowrap;">' +
    escHtml(txt) + '</div>';"""),
 ('25 el dueno del formato emite la linea con texto vacio -la aplica DE MAS', 'TC-1146',
  """function _medCircNotaHTML(txt) {
  if (!txt) return '';""",
  """function _medCircNotaHTML(txt) {
  if (false) return '';"""),

 # == TAREA 8 - en modo M la distancia mide SOLO la vertical =================================
 ('26 el modo M vuelve a quedar bloqueado entero: el TAPSE no se puede medir', 'TC-1147',
  """    if (_dcmImgRegionModoM(r) && r.dy !== 0) {""",
  """    if (false) {"""),
 ('27 el predicado acepta un Spectral DECLARADO: una velocidad se mide como profundidad', 'TC-1147',
  """  if (r.fmt === DCMIMG_FMT_SPECTRAL) return false;""",
  """  if (false) return false;"""),
 ('28 el predicado pasa a mirar el TIPO y no las unidades: las tiras reales se pierden', 'TC-1147',
  """  return r.ux === DCMIMG_UNI_SEG && r.uy === DCMIMG_UNI_CM &&
         r.dy != null && isFinite(r.dy) && r.dy !== 0;""",
  """  return r.fmt === DCMIMG_FMT_MODOM;"""),
 ('29 la distancia vuelve a medir la OBLICUA completa: una tangente aumenta el resultado', 'TC-1147',
  """    const mmV = Math.abs(p.y - a.y) * ea.mmPorPxY;""",
  """    const mmV = Math.sqrt(Math.pow((p.x - a.x) * ea.mmPorPxY, 2) +
                          Math.pow((p.y - a.y) * ea.mmPorPxY, 2));"""),
 ('30 la escala del modo M devuelve tambien una horizontal: el area deja de estar bloqueada', 'TC-1147',
  """      return { ok:true, soloVertical:true, mmPorPx:null, mmPorPxY: Math.abs(r.dy) * 10,
               region: r, fuente:'del archivo (modo M)' };""",
  """      return { ok:true, soloVertical:false, mmPorPx: Math.abs(r.dy) * 10,
               mmPorPxY: Math.abs(r.dy) * 10, region: r, fuente:'del archivo (modo M)' };"""),
 ('31 el area deja de rechazar un contorno sobre modo M -DE MAS', 'TC-1147',
  """  if (e0.soloVertical) return { ok:false, motivo:'Acá el eje horizontal es TIEMPO: es un modo M. Un contorno sobre esta zona no encierra un área en cm², así que no se puede medir. En modo M se miden distancias verticales.' };""",
  """  if (false) return { ok:false, motivo:'nada' };"""),
 ('32 la distancia acepta un extremo en el 2D y el otro en el modo M', 'TC-1147',
  """    if (!(ea.soloVertical && eb.soloVertical) || ea.region !== eb.region) {""",
  """    if (false) {"""),
 ('33 el texto del panel vuelve a la frase que quedo falsa', 'TC-1147',
  """            ? ' <b>En modo M, la distancia cuenta sólo la separación vertical (anteroposterior):</b> ' +
              eM.join(' y ') + ' mm por píxel en el eje vertical.'
            : '') +""",
  """            ? ' Las zonas de Doppler no se pueden medir: ahí el eje horizontal es tiempo.'
            : '') +"""),
 ('34 el signo de la escala vertical deja de tomarse en valor absoluto', 'TC-1147',
  """      return { ok:true, soloVertical:true, mmPorPx:null, mmPorPxY: Math.abs(r.dy) * 10,""",
  """      return { ok:true, soloVertical:true, mmPorPx:null, mmPorPxY: r.dy * 10,"""),
 ('35 el modo M deja de leer (0018,6012): el Spectral mentiroso vuelve a pasar', 'TC-1147',
  """        if (e === 0x6012) r.fmt = num();
        else if (e === 0x6014) r.tipo = num();""",
  """        if (e === 0x6014) r.tipo = num();"""),
]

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

    orig = os.path.join(RAIZ, '.mut_l26_orig.html')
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
            # /!\ TOPE POR MUTACION, la leccion que la tanda EQ pago con hora y media clavada en
            # su lote 18: un `await` sobre una promesa que solo un clic resuelve NO pone el caso
            # en rojo, CUELGA la corrida -- y un `node` que no imprime nada es indistinguible de
            # uno lento. Sin tope, una sola mutacion deja el barrido parado para siempre.
            try:
                r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                                   cwd=RAIZ, capture_output=True, text=True, timeout=TOPE)
                sal = (r.stdout or '') + (r.stderr or '')
            except subprocess.TimeoutExpired as to:
                sal = ((to.stdout or b'').decode('utf-8', 'replace') if isinstance(to.stdout, bytes) else (to.stdout or '')) \
                    + '\n  /!\\ CORTADA POR TIEMPO a los %ds\n' % TOPE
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
